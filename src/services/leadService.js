const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzdEHXSdlKkU7-TJoUvQDYt6TwwKXawFwtsx_M9qq_wY_8vK9eOu4jLJr9jUg_0forZ8g/exec';

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || DEFAULT_APPS_SCRIPT_URL;
const TRACKING_STORAGE_KEY = 'gia_tracking_params';

const TRACKED_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id',
  'campaign_id',
  'adset_id',
  'ad_id',
  'campanha',
  'Campanha',
  'meta_campanha',
  'conjunto',
  'Conjunto',
  'meta_conjunto',
  'anuncio',
  'Anuncio',
  'Anúncio',
  'meta_anuncio',
  'hsa_cam',
  'hsa_grp',
  'hsa_ad',
  'fbclid',
];

function getCookie(name) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : '';
}

function readStoredTracking() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(TRACKING_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function captureTrackingParams() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const stored = readStoredTracking();
  let updated = false;

  for (const key of TRACKED_KEYS) {
    const val = params.get(key);
    if (val) {
      stored[key] = val;
      updated = true;
    }
  }

  if (updated) {
    try {
      window.sessionStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  return stored;
}

function firstParam(tracking, keys) {
  for (const key of keys) {
    if (tracking[key]) return String(tracking[key]).trim();
  }
  return '';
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
  const tracking = captureTrackingParams();

  const fbclid = tracking.fbclid || '';
  const fbcCookie = getCookie('_fbc');
  const fbc = fbcCookie || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : '');
  const fbp = getCookie('_fbp');
  const externalId = generateExternalId();

  const utmSource = tracking.utm_source || '';
  const utmMedium = tracking.utm_medium || '';
  const utmCampaign = tracking.utm_campaign || '';
  const utmContent = tracking.utm_content || '';
  const utmTerm = tracking.utm_term || '';

  // Captura ID de Campanha, Conjunto e Anúncio suportando padrões Meta Ads e UTMs
  const campaignId = firstParam(tracking, [
    'campaign_id',
    'campanha',
    'Campanha',
    'meta_campanha',
    'hsa_cam',
    'utm_id',
    'utm_campaign',
  ]);
  const adsetId = firstParam(tracking, [
    'adset_id',
    'conjunto',
    'Conjunto',
    'meta_conjunto',
    'hsa_grp',
    'utm_medium',
  ]);
  const adId = firstParam(tracking, [
    'ad_id',
    'anuncio',
    'Anuncio',
    'Anúncio',
    'meta_anuncio',
    'hsa_ad',
    'utm_content',
  ]);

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
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    utm_content: utmContent,
    utm_term: utmTerm,
    campaign_id: campaignId,
    adset_id: adsetId,
    ad_id: adId,
    fbc,
    fbclid,
    fbp,
    external_id: externalId,
    pagina_origem: typeof window !== 'undefined' ? window.location.href : '',
  };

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
