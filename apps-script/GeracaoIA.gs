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
  "Página de Origem"
];

/**
 * Evita que o Google Sheets interprete "+55...", "@empresa", "=..." ou "-..."
 * como fórmula (o que causava #ERROR! na coluna WhatsApp).
 */
function GIA_safeText(value) {
  var str = String(value || "").trim();
  if (!str) return "";
  if (/^[+=@-]/.test(str)) {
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

  // Garante o cabeçalho na linha 1 apenas se a aba estiver vazia
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(GIA_HEADERS);
    sheet.getRange(1, 1, 1, GIA_HEADERS.length)
      .setFontWeight("bold")
      .setBackground("#161616")
      .setFontColor("#F4D647");
    sheet.setFrozenRows(1);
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

    var row = [
      dataHora,
      GIA_safeText(data.nome),
      GIA_safeText(data.whatsapp),
      GIA_safeText(String(data.email || "").toLowerCase()),
      GIA_safeText(data.empresa),
      GIA_safeText(data.segmento),
      GIA_safeText(data.cargo),
      GIA_safeText(data.faturamento_anual),
      GIA_safeText(data.utm_source),
      GIA_safeText(data.utm_medium),
      GIA_safeText(data.utm_campaign),
      GIA_safeText(data.utm_content),
      GIA_safeText(data.utm_term),
      GIA_safeText(data.fbc || data.fbclid),
      GIA_safeText(data.fbp),
      GIA_safeText(data.external_id),
      GIA_safeText(data.pagina_origem)
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({
        result: "success",
        sheet: sheet.getName(),
        external_id: String(data.external_id || "").trim()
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
 * Teste manual isolado: execute no editor para validar o roteamento do doPost
 * gravando somente na aba "Geracao IA" sem tocar na "Página1".
 */
function GIA_testarEnvio() {
  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        origem: "geracao_ia",
        nome: "Lead Teste Isolado",
        whatsapp: "+55 (11) 99999-9999",
        email: "teste@geracaoia.com.br",
        empresa: "Empresa Teste",
        segmento: "Tecnologia / SaaS",
        cargo: "Sócio / Fundador / CEO",
        faturamento_anual: "R$ 600 mil a R$ 1,8 milhão/ano",
        utm_source: "teste_manual",
        external_id: "gia_teste_" + Date.now(),
        pagina_origem: "teste_apps_script"
      })
    }
  };
  var res = doPost(fakeEvent);
  Logger.log(res.getContent());
}
