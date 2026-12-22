const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzffx6j8NuKDytc3HPjMT_unjSKSN7ILzaWX8OB3fJoq-pSy3AGQz1kmbZwBv6dBizSfQ/exec';

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || DEFAULT_APPS_SCRIPT_URL;

function getCookie(name) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : '';
}

function getQueryParam(key) {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return params.get(key) || '';
}

function generateExternalId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `gia_${crypto.randomUUID()}`;
  }
  return `gia_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function sendLeadToGeracaoIA({
  nome,
  ddi,
  whatsapp,
  email,
  empresa,
  segmento,
  cargo,
  faturamentoAnual,
}) {
  const fbclid = getQueryParam('fbclid');
  const fbcCookie = getCookie('_fbc');
  const fbc = fbcCookie || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : '');
  const fbp = getCookie('_fbp');
  const externalId = generateExternalId();

  const payload = {
    origem: 'geracao_ia',
    aba: 'Geracao IA',
    nome: nome.trim(),
    whatsapp: `${ddi} ${whatsapp}`.trim(),
    email: email.trim().toLowerCase(),
    empresa: empresa.trim(),
    segmento,
    cargo,
    faturamento_anual: faturamentoAnual,
    utm_source: getQueryParam('utm_source'),
    utm_medium: getQueryParam('utm_medium'),
    utm_campaign: getQueryParam('utm_campaign'),
    utm_content: getQueryParam('utm_content'),
    utm_term: getQueryParam('utm_term'),
    fbclid,
    fbc,
    fbp,
    external_id: externalId,
    pagina_origem: typeof window !== 'undefined' ? window.location.href : '',
  };

  // Se a URL do Web App ainda não foi configurada no .env, mantém o fluxo local funcionando
  if (!APPS_SCRIPT_URL) {
    return { ok: true, simulated: true, payload };
  }

  // text/plain evita preflight CORS (OPTIONS) no Google Apps Script, mantendo JSON UTF-8 intacto
  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
    mode: 'no-cors',
  });

  return { ok: true, response, payload };
}
