/* Protección de las claves de Azure y Claude cuando la web está en internet:
   1. límite por visitante (IP) y hora, 2. tope diario entre todos, 3. solo llamadas desde la propia web.
   Todo vive en memoria: se reinicia con el servidor, que basta con una sola instancia. */
import { RATE_TTS_PER_HOUR, RATE_SAMPLE_PER_HOUR, DAILY_TTS_CHARS, DAILY_SAMPLE_CALLS, ALLOWED_ORIGINS } from './config.js';

const HOUR = 60 * 60 * 1000;
const fail = (status, message) => Object.assign(new Error(message), { status });

/* ---------- 3. solo desde la propia web ---------- */
/* el navegador manda Origin en todo POST; se acepta el dominio desde el que se sirve la página
   (tras el proxy de Render llega en X-Forwarded-Host) y los de ALLOWED_ORIGINS */
export function checkOrigin(req) {
  const origin = String(req.headers.origin || '').replace(/\/$/, '');
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  let ok = false;
  try { ok = !!origin && (new URL(origin).host === host || ALLOWED_ORIGINS.includes(origin)); } catch {}
  if (!ok) throw fail(403, 'Origen no permitido');
}

/* ---------- 1. límite por visitante ---------- */
/* tras el proxy de Render la IP del visitante es la primera de X-Forwarded-For */
export function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket.remoteAddress || '?';
}

const hits = new Map();   // "ruta|ip" -> { n, reset }
export function rateLimit(req, route) {
  const max = route === 'tts' ? RATE_TTS_PER_HOUR : RATE_SAMPLE_PER_HOUR;
  const key = `${route}|${clientIp(req)}`, now = Date.now();
  let h = hits.get(key);
  if (!h || h.reset <= now) hits.set(key, h = { n: 0, reset: now + HOUR });
  if (h.n >= max) {
    if (h.n++ === max) console.warn(`  Límite por hora alcanzado (${route}) para ${clientIp(req)}`);
    throw fail(429, `Demasiadas peticiones; vuelve a intentarlo en ${Math.ceil((h.reset - now) / 60000)} min`);
  }
  h.n++;
}
/* limpieza de visitantes caducados para que la memoria no crezca */
setInterval(() => { const now = Date.now(); for (const [k, h] of hits) if (h.reset <= now) hits.delete(k); }, 10 * 60 * 1000).unref();

/* ---------- 2. tope diario global ---------- */
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const fresh = () => ({ day: today(), tts: 0, sample: 0, warned: {} });
let daily = fresh();

/* reserva antes de llamar a Azure (caracteres) o a Claude (llamadas); si el tope se superaría, no se llama */
export function spendDaily(route, amount) {
  if (daily.day !== today()) daily = fresh();
  const cap = route === 'tts' ? DAILY_TTS_CHARS : DAILY_SAMPLE_CALLS;
  if (daily[route] + amount > cap) {
    if (!daily.warned[route]) { daily.warned[route] = true; console.warn(`  Tope diario alcanzado (${route}): ${daily[route]} de ${cap}`); }
    throw fail(429, 'Se ha alcanzado el límite de hoy; vuelve mañana');
  }
  daily[route] += amount;
}
