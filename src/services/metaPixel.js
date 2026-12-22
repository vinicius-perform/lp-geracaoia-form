export const META_PIXEL_ID = '3492681784273164';

const FIRED_LEADS_STORAGE_KEY = 'gia_meta_lead_fired_v1';
const MAX_STORED_EVENTS = 50;
const firedLeadKeysInMemory = new Set();

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function canonicalPhoneKey(ddi, whatsapp) {
  const digits = String(`${ddi || ''}${whatsapp || ''}`).replace(/\D/g, '');
  if (digits.length < 8) return '';
  return (digits.length === 12 || digits.length === 13) && digits.startsWith('55')
    ? digits.slice(2)
    : digits;
}

function readFiredLeads() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FIRED_LEADS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function rememberFiredLead(entry) {
  if (typeof window === 'undefined') return;
  try {
    const existing = readFiredLeads();
    const updated = [...existing, entry].slice(-MAX_STORED_EVENTS);
    window.localStorage.setItem(FIRED_LEADS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function hasLeadAlreadyFired(eventId, email, phoneKey) {
  const keys = [
    eventId ? `id:${eventId}` : '',
    email ? `email:${email}` : '',
    phoneKey ? `phone:${phoneKey}` : '',
  ].filter(Boolean);

  if (keys.some((k) => firedLeadKeysInMemory.has(k))) {
    return true;
  }

  const stored = readFiredLeads();
  return stored.some(
    (item) =>
      (eventId && item.eventId && item.eventId === eventId) ||
      (email && item.email && item.email === email) ||
      (phoneKey && item.phoneKey && item.phoneKey === phoneKey)
  );
}

/**
 * Dispara o evento padrão `Lead` do Meta Pixel exclusivamente ao finalizar
 * o cadastro completo (chegada à Etapa 3), com deduplicação por External ID,
 * E-mail e WhatsApp compartilhada entre todas as páginas do domínio.
 */
export function trackMetaLead({
  externalId = '',
  email = '',
  ddi = '',
  whatsapp = '',
  segmento = '',
} = {}) {
  if (typeof window === 'undefined') {
    return { fired: false, reason: 'no_window' };
  }

  const normalizedEmail = normalizeEmail(email);
  const phoneKey = canonicalPhoneKey(ddi, whatsapp);
  const eventId = String(externalId || '').trim() || `gia_lead_${Date.now()}`;

  if (hasLeadAlreadyFired(eventId, normalizedEmail, phoneKey)) {
    return { fired: false, deduplicated: true, reason: 'already_fired', eventId };
  }

  if (typeof window.fbq !== 'function') {
    return { fired: false, reason: 'fbq_unavailable', eventId };
  }

  // Marca antes do disparo para impedir qualquer condição de corrida / duplo clique
  if (eventId) firedLeadKeysInMemory.add(`id:${eventId}`);
  if (normalizedEmail) firedLeadKeysInMemory.add(`email:${normalizedEmail}`);
  if (phoneKey) firedLeadKeysInMemory.add(`phone:${phoneKey}`);

  rememberFiredLead({
    eventId,
    email: normalizedEmail,
    phoneKey,
    firedAt: Date.now(),
  });

  window.fbq(
    'track',
    'Lead',
    {
      content_name: 'Diagnóstico Gratuito — Geração de IA',
      content_category: String(segmento || '').trim() || 'Implementação de IA',
    },
    {
      eventID: eventId,
    }
  );

  return { fired: true, eventId };
}
