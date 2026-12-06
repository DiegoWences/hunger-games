// Mini servidor local de La Arena: sirve la página y hace de puente con la API de Claude.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';

const here = path.dirname(fileURLToPath(import.meta.url));

/* .env sencillo (Node 18 no lo carga solo) */
try {
  for (const line of fs.readFileSync(path.join(here, '.env'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (m && !line.trim().startsWith('#') && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch {}

const PORT = +process.env.PORT || 8080;
const MODEL = process.env.ARENA_MODEL || 'claude-opus-5';
const EFFORT = process.env.ARENA_EFFORT || 'medium';

const hasKey = !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
const client = hasKey ? new Anthropic() : null;

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

async function readBody(req) {
  let data = '';
  for await (const chunk of req) { data += chunk; if (data.length > 200_000) throw new Error('body demasiado grande'); }
  return JSON.parse(data || '{}');
}

async function sample(prompt) {
  const msg = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    thinking: { type: 'adaptive' },
    output_config: { effort: EFFORT },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    messages: [{ role: 'user', content: prompt }],
  });
  if (msg.stop_reason === 'refusal') throw Object.assign(new Error('La IA ha rechazado la petición'), { status: 422 });
  return msg.content.filter(b => b.type === 'text').map(b => b.text).join('');
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/api/status') return send(res, 200, { ai: !!client, model: MODEL });

    if (url.pathname === '/api/sample' && req.method === 'POST') {
      if (!client) return send(res, 503, { error: 'Falta ANTHROPIC_API_KEY en .env' });
      const { prompt } = await readBody(req);
      if (typeof prompt !== 'string' || !prompt) return send(res, 400, { error: 'prompt vacío' });
      const t0 = Date.now();
      const text = await sample(prompt);
      console.log(`  IA: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
      return send(res, 200, { text });
    }

    /* archivos estáticos de esta carpeta (sin salir de ella) */
    const rel = url.pathname === '/' ? 'arena.html' : decodeURIComponent(url.pathname.slice(1));
    const file = path.resolve(here, rel);
    if (!file.startsWith(here + path.sep) || /(^|[\\/])(\.env|node_modules)/.test(rel)) return send(res, 404, 'No encontrado', 'text/plain');
    fs.readFile(file, (err, buf) => err ? send(res, 404, 'No encontrado', 'text/plain')
      : send(res, 200, buf, TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream'));
  } catch (e) {
    console.error('  Error:', e.message);
    send(res, e.status && e.status < 600 ? e.status : 500, { error: e.message });
  }
});

server.listen(PORT, () => {
  console.log(`\n  La Arena -> http://localhost:${PORT}`);
  console.log(client ? `  IA activada (${MODEL}, esfuerzo ${EFFORT})` : '  Sin clave de API: la página usará el modo sin IA. Añade ANTHROPIC_API_KEY a .env');
  console.log('  Ctrl+C para parar\n');
});
