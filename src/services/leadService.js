const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzdEHXSdlKkU7-TJoUvQDYt6TwwKXawFwtsx_M9qq_wY_8vK9eOu4jLJr9jUg_0forZ8g/exec';

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || DEFAULT_APPS_SCRIPT_URL;
const TRACKING_STORAGE_KEY = 'gia_tracking_params';
const SUBMITTED_LEADS_STORAGE_KEY = 'gia_submitted_leads_v1';
const MAX_STORED_LEADS = 50;

const inFlightChains = new Map();
const inFlightSignatures = new Map();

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

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function normalizePhoneDigits(ddi, whatsapp) {
  return String(`${ddi || ''}${whatsapp || ''}`).replace(/\D/g, '');
}

function canonicalPhoneKey(digits) {
  if (!digits || digits.length < 8) return '';
  return (digits.length === 12 || digits.length === 13) && digits.startsWith('55')
    ? digits.slice(2)
    : digits;
}

function phonesMatch(digitsA, digitsB) {
  const keyA = canonicalPhoneKey(digitsA);
  const keyB = canonicalPhoneKey(digitsB);
  return Boolean(keyA && keyB && keyA === keyB);
}

function readStoredLeads() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SUBMITTED_LEADS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function findStoredLead(externalId, email, phoneDigits) {
  const existing = readStoredLeads();
  if (externalId) {
    const byExtId = existing.find((entry) => entry.externalId === externalId);
    if (byExtId) return byExtId;
  }
  return (
    existing.find(
      (entry) =>
        (email && entry.email && entry.email === email) ||
        phonesMatch(phoneDigits, entry.phone)
    ) || null
  );
}

function upsertStoredLead(record) {
  if (typeof window === 'undefined') return;
  try {
    const existing = readStoredLeads();
    const idx = existing.findIndex(
      (entry) =>
        entry.externalId === record.externalId ||
        (record.email && entry.email && entry.email === record.email) ||
        phonesMatch(record.phone, entry.phone)
    );

    const next = [...existing];
    if (idx !== -1) {
      next[idx] = { ...next[idx], ...record };
    } else {
      next.push(record);
    }

    window.localStorage.setItem(
      SUBMITTED_LEADS_STORAGE_KEY,
      JSON.stringify(next.slice(-MAX_STORED_LEADS))
    );
  } catch {
    // Ignore storage quota / private mode errors
  }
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

export function createLeadSessionId() {
  return generateExternalId();
}

function buildSnapshot(prev, incoming) {
  return {
    nome: incoming.nome || prev.nome || '',
    phone: incoming.phone || prev.phone || '',
    whatsappDisplay: incoming.whatsappDisplay || prev.whatsappDisplay || '',
    email: incoming.email || prev.email || '',
    empresa: incoming.empresa || prev.empresa || '',
    segmento: incoming.segmento || prev.segmento || '',
    cargo: incoming.cargo || prev.cargo || '',
    faturamentoAnual: incoming.faturamentoAnual || prev.faturamentoAnual || '',
  };
}

function snapshotSignature(snap) {
  return JSON.stringify([
    snap.nome,
    canonicalPhoneKey(snap.phone),
    snap.email,
    snap.empresa,
    snap.segmento,
    snap.cargo,
    snap.faturamentoAnual,
  ]);
}

export async function sendLeadToGeracaoIA({
  nome = '',
  ddi = '',
  whatsapp = '',
  email = '',
  empresa = '',
  segmento = '',
  cargo = '',
  faturamentoAnual = '',
  etapa = 1,
  externalId = '',
}) {
  const cleanNome = String(nome || '').trim();
  const normalizedEmail = normalizeEmail(email);
  const normalizedPhone = normalizePhoneDigits(ddi, whatsapp);
  const whatsappDisplay = `${ddi || ''} ${whatsapp || ''}`.trim();
  const cleanEmpresa = String(empresa || '').trim();
  const cleanSegmento = String(segmento || '').trim();
  const cleanCargo = String(cargo || '').trim();
  const cleanFaturamento = String(faturamentoAnual || '').trim();

  const stored = findStoredLead(externalId, normalizedEmail, normalizedPhone);
  const resolvedExternalId = stored?.externalId || externalId || generateExternalId();

  const merged = buildSnapshot(stored?.snapshot || {}, {
    nome: cleanNome,
    phone: normalizedPhone,
    whatsappDisplay,
    email: normalizedEmail,
    empresa: cleanEmpresa,
    segmento: cleanSegmento,
    cargo: cleanCargo,
    faturamentoAnual: cleanFaturamento,
  });

  const signature = snapshotSignature(merged);

  // Evita reenviar payload idêntico (nenhum dado novo ou alterado)
  if (
    stored?.lastSignature === signature ||
    inFlightSignatures.get(resolvedExternalId) === signature
  ) {
    return {
      ok: true,
      deduplicated: true,
      reason: 'no_new_data',
      externalId: resolvedExternalId,
    };
  }

  inFlightSignatures.set(resolvedExternalId, signature);

  const prevChain = inFlightChains.get(resolvedExternalId) || Promise.resolve();

  const runTask = async () => {
    try {
      // Revalida após aguardar fila caso uma requisição anterior já tenha gravado o mesmo estado
      const latestStored = findStoredLead(resolvedExternalId, merged.email, merged.phone);
      const latestMerged = buildSnapshot(latestStored?.snapshot || {}, merged);
      const latestSignature = snapshotSignature(latestMerged);

      if (latestStored?.lastSignature === latestSignature) {
        return {
          ok: true,
          deduplicated: true,
          reason: 'no_new_data',
          externalId: resolvedExternalId,
        };
      }

      const tracking = captureTrackingParams();

      const fbclid = tracking.fbclid || '';
      const fbcCookie = getCookie('_fbc');
      const fbc = fbcCookie || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : '');
      const fbp = getCookie('_fbp');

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
        etapa,
        nome: latestMerged.nome,
        whatsapp: latestMerged.whatsappDisplay,
        email: latestMerged.email,
        empresa: latestMerged.empresa,
        segmento: latestMerged.segmento,
        cargo: latestMerged.cargo,
        faturamento_anual: latestMerged.faturamentoAnual,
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
        external_id: resolvedExternalId,
        pagina_origem: typeof window !== 'undefined' ? window.location.href : '',
      };

      if (!APPS_SCRIPT_URL) {
        upsertStoredLead({
          externalId: resolvedExternalId,
          email: latestMerged.email,
          phone: latestMerged.phone,
          snapshot: latestMerged,
          lastSignature: latestSignature,
          updatedAt: Date.now(),
        });
        return { ok: true, simulated: true, payload, externalId: resolvedExternalId };
      }

      // text/plain evita preflight CORS (OPTIONS) no Google Apps Script, mantendo JSON UTF-8 intacto
      // keepalive garante entrega mesmo se o lead fechar a aba logo após a Etapa 1 ou durante a Etapa 2
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
        mode: 'no-cors',
        keepalive: true,
      });

      upsertStoredLead({
        externalId: resolvedExternalId,
        email: latestMerged.email,
        phone: latestMerged.phone,
        snapshot: latestMerged,
        lastSignature: latestSignature,
        updatedAt: Date.now(),
      });

      return { ok: true, response, payload, externalId: resolvedExternalId };
    } finally {
      if (inFlightSignatures.get(resolvedExternalId) === signature) {
        inFlightSignatures.delete(resolvedExternalId);
      }
    }
  };

  const nextChain = prevChain.catch(() => {}).then(runTask);
  inFlightChains.set(resolvedExternalId, nextChain);

  nextChain.finally(() => {
    if (inFlightChains.get(resolvedExternalId) === nextChain) {
      inFlightChains.delete(resolvedExternalId);
    }
  });

  return nextChain;
}
