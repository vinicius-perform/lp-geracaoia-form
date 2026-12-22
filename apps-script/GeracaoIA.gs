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
      String(data.nome || "").trim(),
      String(data.whatsapp || "").trim(),
      String(data.email || "").trim().toLowerCase(),
      String(data.empresa || "").trim(),
      String(data.segmento || "").trim(),
      String(data.cargo || "").trim(),
      String(data.faturamento_anual || "").trim(),
      String(data.utm_source || "").trim(),
      String(data.utm_medium || "").trim(),
      String(data.utm_campaign || "").trim(),
      String(data.utm_content || "").trim(),
      String(data.utm_term || "").trim(),
      String(data.fbc || data.fbclid || "").trim(),
      String(data.fbp || "").trim(),
      String(data.external_id || "").trim(),
      String(data.pagina_origem || "").trim()
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({
        result: "success",
        sheet: sheet.getName(),
        external_id: row[15]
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
