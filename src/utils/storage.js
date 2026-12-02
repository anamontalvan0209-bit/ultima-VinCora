const STORAGE_KEY_INSCRIPCIONES = 'vincora_inscripciones_seguras_v1';

export const ALLOWED_PARTICIPANT_TYPES = [
  'Familia',
  'Pareja',
  'Madre / Padre / Cuidador',
  'Joven / Adolescente',
  'Docente / Tutor',
];

export function sanitizePlainText(str) {
  return String(str || '')
    .replace(/[<>"'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function computeIntegritySignature(payloadStr) {
  let hash = 2166136261;
  const salt = 'VinCora#Iquitos#Loreto#2026';
  const input = `${payloadStr}|${salt}`;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function encodeSecurePayload(obj) {
  const jsonStr = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(jsonStr);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decodeSecurePayload(encodedStr) {
  const binary = atob(encodedStr);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const jsonStr = new TextDecoder().decode(bytes);
  return JSON.parse(jsonStr);
}

export function loadSavedRegistrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INSCRIPCIONES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || typeof parsed.bundle !== 'string' || typeof parsed.sig !== 'string') {
      return [];
    }
    if (computeIntegritySignature(parsed.bundle) !== parsed.sig) {
      return [];
    }
    const list = decodeSecurePayload(parsed.bundle);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveRegistrationsSafely(list) {
  const bundle = encodeSecurePayload(list);
  const sig = computeIntegritySignature(bundle);
  localStorage.setItem(STORAGE_KEY_INSCRIPCIONES, JSON.stringify({ bundle, sig }));
}

export async function fetchServerRegistrationCount() {
  try {
    const res = await fetch('/api/registrations/count');
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.total === 'number' ? data.total : null;
  } catch {
    return null;
  }
}

export async function submitRegistrationToServer(record) {
  try {
    const res = await fetch('/api/registrations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

