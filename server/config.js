/* Configuración: lee .env (Node 18 no lo carga solo) y expone las constantes del servidor */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PUBLIC_DIR = path.join(ROOT, 'public');

try {
  for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m && !line.trim().startsWith('#') && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch {}

export const PORT = +process.env.PORT || 8080;

/* Claude */
export const MODEL = process.env.ARENA_MODEL || 'claude-opus-5-5';
export const EFFORT = process.env.ARENA_EFFORT || 'medium';
export const MAX_TOKENS = 16000;
export const HAS_KEY = !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);

/* Azure Speech (opcional) */
export const AZ_KEY = process.env.AZURE_SPEECH_KEY;
export const AZ_REGION = process.env.AZURE_SPEECH_REGION;
export const AZURE = !!(AZ_KEY && AZ_REGION);
/* idioma de la página -> voces de Azure de ese idioma */
export const AZ_LOCALES = { es: 'es-ES', en: 'en-US' };
export const AZ_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';
/* solo las neuronales normales de esos idiomas: nombre corto, sin variantes HD ni multilingües */
export const AZ_VOICE_RE = /^(es-ES|en-US)-[A-Za-z]+Neural$/;
export const TTS_MAX_CHARS = 3000;

export const MAX_BODY = 200_000;

/* Límites contra el abuso (ver limits.js). Se pueden cambiar con variables de entorno, sin tocar código */
const num = (name, def) => { const v = Number(process.env[name]); return Number.isFinite(v) && v >= 0 ? v : def; };
/* por visitante (IP), por hora: una partida normal hace ~100 líneas de voz y ~11 llamadas a la IA */
export const RATE_TTS_PER_HOUR = num('RATE_TTS_PER_HOUR', 300);
export const RATE_SAMPLE_PER_HOUR = num('RATE_SAMPLE_PER_HOUR', 40);
/* total del día entre todos los visitantes (el día cambia a medianoche de Madrid) */
export const DAILY_TTS_CHARS = num('DAILY_TTS_CHARS', 300_000);
export const DAILY_SAMPLE_CALLS = num('DAILY_SAMPLE_CALLS', 200);
/* orígenes extra desde los que se aceptan llamadas a la API, separados por comas
   (el propio dominio desde el que se sirve la página siempre vale) */
export const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);
