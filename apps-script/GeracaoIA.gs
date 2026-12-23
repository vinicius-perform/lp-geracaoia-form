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

/**
 * Handler isolado para gravar leads da LP Geração IA exclusivamente na aba "Geracao IA".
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

    var row = [
      dataHora,                                       // A: Data/Hora
      GIA_safeText(data.nome),                        // B: Nome Completo
      GIA_safeText(data.whatsapp),                    // C: WhatsApp
      GIA_safeText(String(data.email || "").toLowerCase()), // D: E-mail
      GIA_safeText(data.empresa),                     // E: Nome da Empresa
      GIA_safeText(data.segmento),                    // F: Segmento
      GIA_safeText(data.cargo),                       // G: Cargo
      GIA_safeText(data.faturamento_anual),           // H: Faturamento Anual
      GIA_safeText(data.utm_source),                  // I: UTM Source
      GIA_safeText(data.utm_medium),                  // J: UTM Medium
      GIA_safeText(data.utm_campaign),                // K: UTM Campaign
      GIA_safeText(data.utm_content),                 // L: UTM Content
      GIA_safeText(data.utm_term),                    // M: UTM Term
      GIA_safeText(data.fbc || data.fbclid),          // N: FBC / FBCLID
      GIA_safeText(data.fbp),                         // O: FBP
      GIA_safeText(data.external_id),                 // P: External ID
      GIA_safeText(data.pagina_origem),               // Q: Página de Origem
      GIA_safeText(campanhaId),                       // R: Campanha (ID)
      GIA_safeText(conjuntoId),                       // S: Conjunto (ID)
      GIA_safeText(anuncioId)                         // T: Anúncio (ID)
    ];

    sheet.appendRow(row);
    SpreadsheetApp.flush();

    return ContentService
      .createTextOutput(JSON.stringify({
        result: "success",
        sheet: sheet.getName(),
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
