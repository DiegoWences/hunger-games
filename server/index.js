// Mini servidor local de La Arena: sirve public/ y hace de puente con Claude y con las voces de Azure.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { PORT, MODEL, EFFORT, AZURE, AZ_REGION, AZ_VOICE_RE, TTS_MAX_CHARS, MAX_BODY, PUBLIC_DIR } from './config.js';
import { client, sample } from './claude.js';
import * as azure from './azure.js';
import { checkOrigin, rateLimit, spendDaily } from './limits.js';
import { buildPrompt } from './story.js';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const NO_AZURE = 'Faltan AZURE_SPEECH_KEY y AZURE_SPEECH_REGION en .env';

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

async function readBody(req) {
  let data = '';
  for await (const chunk of req) { data += chunk; if (data.length > MAX_BODY) throw new Error('body demasiado grande'); }
  return JSON.parse(data || '{}');
}

/* archivos de public/ (sin salir de la carpeta) */
function serveStatic(url, res) {
  const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
  const file = path.resolve(PUBLIC_DIR, rel);
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return send(res, 404, 'No encontrado', 'text/plain');
  fs.readFile(file, (err, buf) => err ? send(res, 404, 'No encontrado', 'text/plain')
    : send(res, 200, buf, TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream'));
}

const routes = {
  'GET /api/status': async () => ({ ai: !!client, model: MODEL, azure: AZURE }),

  'GET /api/voices': async (req, res, url) => {
    if (!AZURE) throw Object.assign(new Error(NO_AZURE), { status: 503 });
    return azure.voices(url.searchParams.get('lang'));
  },

  'POST /api/tts': async (req, res) => {
    if (!AZURE) throw Object.assign(new Error(NO_AZURE), { status: 503 });
    checkOrigin(req);
    rateLimit(req, 'tts');
    const { text, voice } = await readBody(req);
    if (typeof text !== 'string' || !text.trim() || text.length > TTS_MAX_CHARS) return send(res, 400, { error: 'texto vacío o demasiado largo' });
    if (typeof voice !== 'string' || !AZ_VOICE_RE.test(voice)) return send(res, 400, { error: 'voz no válida' });
    spendDaily('tts', text.length);
    send(res, 200, await azure.speak(text, voice), 'audio/mpeg');
  },

  'POST /api/sample': async req => {
    if (!client) throw Object.assign(new Error('Falta ANTHROPIC_API_KEY en .env'), { status: 503 });
    checkOrigin(req);
    rateLimit(req, 'sample');
    /* la página manda los datos de la partida, no el prompt: lo monta el servidor (story.js) */
    const prompt = buildPrompt(await readBody(req));
    spendDaily('sample', 1);
    const t0 = Date.now();
    const text = await sample(prompt);
    console.log(`  IA: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    return { text };
  },
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const route = routes[`${req.method} ${url.pathname}`];
    if (!route) return serveStatic(url, res);
    const out = await route(req, res, url);
    if (out !== undefined && !res.headersSent) send(res, 200, out);
  } catch (e) {
    console.error('  Error:', e.message);
    send(res, e.status && e.status < 600 ? e.status : 500, { error: e.message });
  }
});

server.listen(PORT, () => {
  console.log(`\n  La Arena -> http://localhost:${PORT}`);
  console.log(client ? `  IA activada (${MODEL}, esfuerzo ${EFFORT})` : '  Sin clave de API: la página usará el modo sin IA. Añade ANTHROPIC_API_KEY a .env');
  console.log(AZURE ? `  Voces de Azure activadas (${AZ_REGION})` : '  Sin voces de Azure: añade AZURE_SPEECH_KEY y AZURE_SPEECH_REGION a .env');
  console.log('  Ctrl+C para parar\n');
});
