/**
 * ============================================================================
 * MÓDULO ISOLADO — GERAÇÃO IA (Aba: "Geracao IA")
 * ============================================================================
 * Crie este arquivo separado no mesmo projeto do Google Apps Script:
 * Menu lateral "Arquivos" -> "+" -> "Script" -> nomeie como "GeracaoIA"
 *
 * REGRAS DE ISOLAMENTO:
 * - Todas as constantes e funções usam o prefixo GIA_ (zero colisão com Página1).
 * - Grava EXCLUSIVAMENTE na aba "Geracao IA".
 * - Captura progressiva (upsert) sob LockService:
 *   Se o lead preencher apenas a Etapa 1, cria a linha na planilha.
 *   Se continuar preenchendo na Etapa 2 (ou voltar e corrigir), atualiza a MESMA linha
 *   combinando por External ID, E-mail ou WhatsApp (dígitos) — sem jamais duplicar linhas
 *   entre etapas, entre a LP principal (/) e o diretório /form.
 * - NUNCA chama META_PIXEL_ID, META_ACCESS_TOKEN, enviarEventosLeadCapi,
 *   sendMetaCapiEvent, enviarParaSupabase, LAST_SDR ou lógica de Closers da Página1.
 *
 * Colunas (A até T — 20 colunas):
 * A: Data/Hora
 * B: Nome Completo
 * C: WhatsApp
 * D: E-mail
 * E: Nome da Empresa
 * F: Segmento
 * G: Cargo
 * H: Faturamento Anual
 * I: UTM Source
 * J: UTM Medium
 * K: UTM Campaign
 * L: UTM Content
 * M: UTM Term
 * N: FBC / FBCLID
 * O: FBP
 * P: External ID
 * Q: Página de Origem
 * R: Campanha (ID)
 * S: Conjunto (ID)
 * T: Anúncio (ID)
 */

var GIA_SHEET_NAME = "Geracao IA";

// Caso no futuro você queira ligar um Pixel/CAPI PRÓPRIO da Geração IA,
// configure credenciais EXCLUSIVAS da Geração IA aqui (nunca as da Página1).
var GIA_META_PIXEL_ID = "";
var GIA_META_ACCESS_TOKEN = "";

var GIA_HEADERS = [
  "Data/Hora",
  "Nome Completo",
  "WhatsApp",
  "E-mail",
  "Nome da Empresa",
  "Segmento",
  "Cargo",
  "Faturamento Anual",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Content",
  "UTM Term",
  "FBC / FBCLID",
  "FBP",
  "External ID",
  "Página de Origem",
  "Campanha (ID)",
  "Conjunto (ID)",
  "Anúncio (ID)"
];

/**
 * Evita que o Google Sheets interprete "+55...", "@empresa", "=..." ou "-..."
 * como fórmula (o que causava #ERROR! na coluna WhatsApp) e evita que IDs longos
 * da Meta (17-18 dígitos) sejam arredondados em notação científica (1.20E+17).
 */
function GIA_safeText(value) {
  var str = String(value || "").trim();
  if (!str) return "";
  if (str.charAt(0) === "'") return str;
  if (/^[+=@-]/.test(str) || /^\d{12,}$/.test(str)) {
    return "'" + str;
  }
  return str;
}

/**
 * Retorna exclusivamente a aba "Geracao IA".
 * Nunca usa getActiveSheet() e nunca escreve na "Página1".
 */
function GIA_getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(GIA_SHEET_NAME);

  // Fallback seguro caso a aba ainda esteja com acento no Sheets
  if (!sheet) {
    sheet = ss.getSheetByName("Geração IA");
  }

  // Se não existir nenhuma das duas, cria "Geracao IA" em vez de tocar na Página1
  if (!sheet) {
    sheet = ss.insertSheet(GIA_SHEET_NAME);
  }

  // Garante no mínimo 20 colunas (A até T)
  if (sheet.getMaxColumns() < GIA_HEADERS.length) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), GIA_HEADERS.length - sheet.getMaxColumns());
  }

  // Garante o cabeçalho completo na linha 1 (tanto em aba vazia quanto completando R, S, T)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(GIA_HEADERS);
    sheet.getRange(1, 1, 1, GIA_HEADERS.length)
      .setFontWeight("bold")
      .setBackground("#161616")
      .setFontColor("#F4D647");
    sheet.setFrozenRows(1);
  } else {
    var existingHeaders = sheet.getRange(1, 1, 1, GIA_HEADERS.length).getValues()[0];
    for (var i = 0; i < GIA_HEADERS.length; i++) {
      if (!String(existingHeaders[i] || "").trim()) {
        sheet.getRange(1, i + 1)
          .setValue(GIA_HEADERS[i])
          .setFontWeight("bold")
          .setBackground("#161616")
          .setFontColor("#F4D647");
      }
    }
  }

  return sheet;
}

/**
 * Verifica se o payload recebido no doPost(e) pertence exclusivamente à LP Geração IA.
 */
function GIA_isGeracaoIaRequest(data, e) {
  var origem = String(
    (data && (data.origem || data.aba || data.sheet || data.pipeline)) ||
    (e && e.parameter && (e.parameter.origem || e.parameter.aba || e.parameter.sheet)) ||
    ""
  ).trim().toLowerCase();

  return (
    origem === "geracao_ia" ||
    origem === "geracao ia" ||
    origem === "geração ia" ||
    origem === "lp_geracao_ia"
  );
}

function GIA_normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function GIA_normalizePhone(value) {
  return String(value || "").replace(/\D/g, "");
}

function GIA_phonesMatch(digitsA, digitsB) {
  if (!digitsA || !digitsB || digitsA.length < 8 || digitsB.length < 8) {
    return false;
  }
  if (digitsA === digitsB) return true;

  var stripBr = function (d) {
    return (d.length === 12 || d.length === 13) && d.indexOf("55") === 0 ? d.slice(2) : d;
  };
  return stripBr(digitsA) === stripBr(digitsB);
}

/**
 * Procura lead já gravado na aba "Geracao IA":
 * 1a prioridade: External ID (mantém a mesma linha mesmo se o lead voltar e editar e-mail/WhatsApp)
 * 2a prioridade: E-mail ou WhatsApp normalizados (evita duplicidade entre /, /form e outros dispositivos)
 * Retorna o número da linha existente (base 1) ou -1 se não existir.
 */
function GIA_findDuplicateRow(sheet, email, whatsapp, externalId) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;

  var targetEmail = GIA_normalizeEmail(email);
  var targetPhone = GIA_normalizePhone(whatsapp);
  var targetExtId = String(externalId || "").trim();

  var numRows = lastRow - 1;
  var contactValues = sheet.getRange(2, 3, numRows, 2).getDisplayValues(); // C: WhatsApp, D: E-mail
  var extIdValues = sheet.getRange(2, 16, numRows, 1).getDisplayValues();  // P: External ID

  if (targetExtId) {
    for (var i = 0; i < numRows; i++) {
      var rowExtId = String(extIdValues[i][0] || "").trim();
      if (rowExtId && targetExtId === rowExtId) {
        return i + 2;
      }
    }
  }

  for (var j = 0; j < numRows; j++) {
    var rowPhone = GIA_normalizePhone(contactValues[j][0]);
    var rowEmail = GIA_normalizeEmail(contactValues[j][1]);

    if (targetEmail && rowEmail && targetEmail === rowEmail) {
      return j + 2;
    }
    if (GIA_phonesMatch(targetPhone, rowPhone)) {
      return j + 2;
    }
  }

  return -1;
}

/**
 * Atualiza a linha existente do lead sem criar nova linha:
 * - Coluna A (Data/Hora): preserva o timestamp original do primeiro contato.
 * - Colunas B..H (Nome, WhatsApp, E-mail, Empresa, Segmento, Cargo, Faturamento):
 *   completa campos vazios e atualiza caso o lead tenha corrigido dados, NUNCA sobrescreve
 *   um valor já preenchido com vazio (protege contra chegada fora de ordem Etapa 2 antes da Etapa 1).
 * - Colunas I..T (UTMs, FBC, FBP, External ID, Página de Origem, IDs Meta):
 *   preserva a atribuição original (first-touch) e preenche apenas se estiverem vazias.
 */
function GIA_updateExistingRow(sheet, existingRow, incomingPlain, dataHora) {
  var range = sheet.getRange(existingRow, 1, 1, GIA_HEADERS.length);
  var existingRaw = range.getValues()[0];
  var existingDisplay = range.getDisplayValues()[0];

  var mergedRow = new Array(GIA_HEADERS.length);
  var changed = false;

  // Coluna A (Data/Hora)
  var hasExistingDate = existingRaw[0] !== "" && existingRaw[0] !== null && existingRaw[0] !== undefined;
  mergedRow[0] = hasExistingDate ? existingRaw[0] : dataHora;
  if (!hasExistingDate && dataHora) {
    changed = true;
  }

  // Colunas B..H (índices 1..7): dados cadastrais do lead (atualiza com incoming não vazio)
  for (var i = 1; i <= 7; i++) {
    var currentVal = String(existingDisplay[i] || "").trim();
    var incomingVal = String(incomingPlain[i] || "").trim();
    var nextVal = incomingVal ? incomingVal : currentVal;

    if (nextVal !== currentVal) {
      changed = true;
    }
    mergedRow[i] = GIA_safeText(nextVal);
  }

  // Colunas I..T (índices 8..19): rastreamento e atribuição (first-touch; preenche somente se vazio)
  for (var j = 8; j < GIA_HEADERS.length; j++) {
    var currentTrack = String(existingDisplay[j] || "").trim();
    var incomingTrack = String(incomingPlain[j] || "").trim();
    var nextTrack = currentTrack ? currentTrack : incomingTrack;

    if (nextTrack !== currentTrack) {
      changed = true;
    }
    mergedRow[j] = GIA_safeText(nextTrack);
  }

  if (changed) {
    range.setValues([mergedRow]);
    SpreadsheetApp.flush();
  }

  return changed;
}

/**
 * Handler isolado para gravar ou completar leads da LP Geração IA exclusivamente na aba
 * "Geracao IA" (upsert por External ID, E-mail ou WhatsApp, sem criar linhas duplicadas).
 */
function GIA_handlePost(data) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var sheet = GIA_getSheet();
    var dataHora = Utilities.formatDate(new Date(), "America/Sao_Paulo", "dd/MM/yyyy HH:mm:ss");

    var campanhaId = data.campaign_id || data.campanha || data.Campanha || data.meta_campanha || data.utm_campaign || "";
    var conjuntoId = data.adset_id || data.conjunto || data.Conjunto || data.meta_conjunto || data.utm_medium || "";
    var anuncioId = data.ad_id || data.anuncio || data.Anuncio || data["Anúncio"] || data.meta_anuncio || data.utm_content || "";

    var incomingPlain = [
      dataHora,                                       // A: Data/Hora
      String(data.nome || "").trim(),                 // B: Nome Completo
      String(data.whatsapp || "").trim(),             // C: WhatsApp
      GIA_normalizeEmail(data.email),                 // D: E-mail
      String(data.empresa || "").trim(),              // E: Nome da Empresa
      String(data.segmento || "").trim(),             // F: Segmento
      String(data.cargo || "").trim(),                // G: Cargo
      String(data.faturamento_anual || "").trim(),    // H: Faturamento Anual
      String(data.utm_source || "").trim(),           // I: UTM Source
      String(data.utm_medium || "").trim(),           // J: UTM Medium
      String(data.utm_campaign || "").trim(),         // K: UTM Campaign
      String(data.utm_content || "").trim(),          // L: UTM Content
      String(data.utm_term || "").trim(),             // M: UTM Term
      String(data.fbc || data.fbclid || "").trim(),   // N: FBC / FBCLID
      String(data.fbp || "").trim(),                  // O: FBP
      String(data.external_id || "").trim(),          // P: External ID
      String(data.pagina_origem || "").trim(),        // Q: Página de Origem
      String(campanhaId || "").trim(),                // R: Campanha (ID)
      String(conjuntoId || "").trim(),                // S: Conjunto (ID)
      String(anuncioId || "").trim()                  // T: Anúncio (ID)
    ];

    var existingRow = GIA_findDuplicateRow(sheet, data.email, data.whatsapp, data.external_id);
    if (existingRow !== -1) {
      var updated = GIA_updateExistingRow(sheet, existingRow, incomingPlain, dataHora);
      return ContentService
        .createTextOutput(JSON.stringify({
          result: updated ? "updated" : "duplicate",
          updated: updated,
          deduplicated: !updated,
          sheet: sheet.getName(),
          row: existingRow,
          external_id: String(data.external_id || "").trim()
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var row = [dataHora];
    for (var col = 1; col < incomingPlain.length; col++) {
      row.push(GIA_safeText(incomingPlain[col]));
    }

    sheet.appendRow(row);
    SpreadsheetApp.flush();

    return ContentService
      .createTextOutput(JSON.stringify({
        result: "success",
        sheet: sheet.getName(),
        row: sheet.getLastRow(),
        external_id: String(data.external_id || "").trim(),
        campaign_id: String(campanhaId).trim(),
        adset_id: String(conjuntoId).trim(),
        ad_id: String(anuncioId).trim()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        result: "error",
        origin: "geracao_ia",
        error: err.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    try { lock.releaseLock(); } catch (eLock) {}
  }
}

/**
 * Utilitário opcional (executar manualmente no editor do Apps Script):
 * Mescla e remove linhas duplicadas já existentes na aba "Geracao IA",
 * mantendo 1 linha completa por lead (combinando por External ID, E-mail ou WhatsApp).
 */
function GIA_limparDuplicados() {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var sheet = GIA_getSheet();
    var lastRow = sheet.getLastRow();
    if (lastRow <= 2) return;

    var numRows = lastRow - 1;
    var range = sheet.getRange(2, 1, numRows, GIA_HEADERS.length);
    var rawValues = range.getValues();
    var displayValues = range.getDisplayValues();

    var keptRows = [];
    var keptMeta = [];

    for (var i = 0; i < numRows; i++) {
      var raw = rawValues[i];
      var disp = displayValues[i];
      var phone = GIA_normalizePhone(disp[2]);
      var email = GIA_normalizeEmail(disp[3]);
      var extId = String(disp[15] || "").trim();

      var matchIdx = -1;
      for (var k = 0; k < keptMeta.length; k++) {
        var meta = keptMeta[k];
        if (
          (extId && meta.extId && extId === meta.extId) ||
          (email && meta.email && email === meta.email) ||
          GIA_phonesMatch(phone, meta.phone)
        ) {
          matchIdx = k;
          break;
        }
      }

      if (matchIdx === -1) {
        var initialRow = [raw[0]];
        for (var c = 1; c < GIA_HEADERS.length; c++) {
          initialRow.push(GIA_safeText(disp[c]));
        }
        keptRows.push(initialRow);
        keptMeta.push({ extId: extId, email: email, phone: phone, disp: disp.slice() });
      } else {
        var targetDisp = keptMeta[matchIdx].disp;
        var targetRow = keptRows[matchIdx];
        for (var c1 = 1; c1 <= 7; c1++) {
          var incomingVal = String(disp[c1] || "").trim();
          if (incomingVal) {
            targetDisp[c1] = incomingVal;
            targetRow[c1] = GIA_safeText(incomingVal);
          }
        }
        for (var c2 = 8; c2 < GIA_HEADERS.length; c2++) {
          var existingTrack = String(targetDisp[c2] || "").trim();
          var incomingTrack = String(disp[c2] || "").trim();
          if (!existingTrack && incomingTrack) {
            targetDisp[c2] = incomingTrack;
            targetRow[c2] = GIA_safeText(incomingTrack);
          }
        }
        if (!keptMeta[matchIdx].email && email) keptMeta[matchIdx].email = email;
        if (!keptMeta[matchIdx].phone && phone) keptMeta[matchIdx].phone = phone;
        if (!keptMeta[matchIdx].extId && extId) keptMeta[matchIdx].extId = extId;
      }
    }

    if (keptRows.length < numRows) {
      sheet.getRange(2, 1, keptRows.length, GIA_HEADERS.length).setValues(keptRows);
      sheet.deleteRows(2 + keptRows.length, numRows - keptRows.length);
      SpreadsheetApp.flush();
    }
    Logger.log("Linhas antes: " + numRows + " | Linhas após mesclagem: " + keptRows.length);
  } finally {
    try { lock.releaseLock(); } catch (eLock) {}
  }
}

/**
 * Teste manual isolado: execute no editor para validar cabeçalhos R/S/T e envio de IDs.
 */
function GIA_testarEnvio() {
  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        origem: "geracao_ia",
        nome: "Lead Teste IDs Meta",
        whatsapp: "+55 (11) 99999-9999",
        email: "teste@geracaoia.com.br",
        empresa: "Empresa Teste",
        segmento: "Tecnologia / SaaS",
        cargo: "Sócio / Fundador / CEO",
        faturamento_anual: "R$ 600 mil a R$ 1,8 milhão/ano",
        utm_source: "facebook",
        utm_medium: "paid_social",
        utm_campaign: "camp_teste",
        campaign_id: "120214893210450123",
        adset_id: "120214893210450456",
        ad_id: "120214893210450789",
        external_id: "gia_teste_" + Date.now(),
        pagina_origem: "teste_apps_script"
      })
    }
  };
  var res = doPost(fakeEvent);
  Logger.log(res.getContent());
}
