import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DATA_FILE = path.join(DATA_DIR, 'registrations.json');

const ALLOWED_TYPES = new Set([
  'Familia',
  'Pareja',
  'Madre / Padre / Cuidador',
  'Joven / Adolescente',
  'Docente / Tutor',
]);

function sanitizeText(value) {
  return String(value || '')
    .replace(/[<>"'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function readRegistrations() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRegistrations(list) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'VinCora Node Server', timestamp: new Date().toISOString() });
});

app.get('/api/registrations/count', (_req, res) => {
  const list = readRegistrations();
  res.json({ total: list.length });
});

app.post('/api/registrations', (req, res) => {
  const nombres = sanitizeText(req.body?.nombres);
  const email = sanitizeText(req.body?.email).toLowerCase();
  const ciudad = sanitizeText(req.body?.ciudad);
  const tipoParticipante = ALLOWED_TYPES.has(req.body?.tipoParticipante) ? req.body.tipoParticipante : '';
  const consentimiento = Boolean(req.body?.consentimiento);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (nombres.length < 2 || !emailRegex.test(email) || ciudad.length < 2 || !tipoParticipante || !consentimiento) {
    return res.status(400).json({ error: 'Datos de inscripción inválidos o incompletos.' });
  }

  const codigo =
    sanitizeText(req.body?.codigo) ||
    `VC-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString().slice(-4)}`;

  const record = {
    codigo,
    nombres,
    email,
    ciudad,
    tipoParticipante,
    consentimiento: true,
    fechaRegistro: new Date().toISOString(),
  };

  const list = readRegistrations();
  list.push(record);
  writeRegistrations(list);

  return res.status(201).json({ ok: true, codigo: record.codigo, total: list.length });
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`VinCora servidor Node escuchando en http://localhost:${PORT}`);
});

