/* Voces de Azure, solo con el servidor local y su clave en .env:
   cada línea se pide como mp3 a /api/tts y se reproducen en orden */
import { S } from '../state.js';
import { lang } from '../i18n.js';

let azCur = null;

/* carga la lista de voces del servidor en el idioma de la página; devuelve true si hay alguna.
   Si el idioma cambia mientras llega la respuesta, se descarta (ya habrá otra petición en camino) */
export async function cargarVocesAzure() {
  const l = lang();
  try {
    const r = await fetch('/api/voices?lang=' + l), v = r.ok ? await r.json() : null;
    if (l !== lang()) return false;
    if (v && v.length) { S.az = v; return true; }
  } catch (e) {}
  return false;
}


export function azStop() { const c = azCur; azCur = null; if (c) { c.cancelled = true; try { c.audio && c.audio.pause(); } catch (e) {} c.release && c.release(); } }

/* lines: [{ text, voice }]. true si lo ha dicho todo, false si se ha parado, null si Azure ha fallado */
export async function azSpeak(lines) {
  azStop();
  const cur = azCur = { cancelled: false };
  const clips = lines.map(l => fetch('/api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(l) })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); }));
  clips.forEach(c => c.catch(() => {}));
  try {
    for (const clip of clips) {
      const blob = await clip;
      if (cur.cancelled) return false;
      await new Promise(res => {
        const a = cur.audio = new Audio(URL.createObjectURL(blob)), done = () => { URL.revokeObjectURL(a.src); res(); };
        cur.release = done; a.onended = done; a.onerror = done; a.play().catch(done);
      });
      if (cur.cancelled) return false;
    }
    return true;
  } catch (e) { return cur.cancelled ? false : null; } finally { if (azCur === cur) azCur = null; }
}
