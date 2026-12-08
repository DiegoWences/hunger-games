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
export const MODEL = process.env.ARENA_MODEL || 'claude-opus-5';
export const EFFORT = process.env.ARENA_EFFORT || 'medium';
export const MAX_TOKENS = 16000;
export const HAS_KEY = !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);

/* Azure Speech (opcional) */
export const AZ_KEY = process.env.AZURE_SPEECH_KEY;
export const AZ_REGION = process.env.AZURE_SPEECH_REGION;
export const AZURE = !!(AZ_KEY && AZ_REGION);
export const AZ_LOCALE = 'es-ES';
export const AZ_FORMAT = 'audio-24khz-48kbitrate-mono-mp3';
/* solo las neuronales normales de España: nombre corto, sin variantes HD ni multilingües */
export const AZ_VOICE_RE = /^es-ES-[A-Za-z]+Neural$/;
export const TTS_MAX_CHARS = 3000;

export const MAX_BODY = 200_000;
