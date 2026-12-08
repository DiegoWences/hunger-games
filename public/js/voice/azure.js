/* Voces de Azure, solo con el servidor local y su clave en .env:
   cada línea se pide como mp3 a /api/tts y se reproducen en orden */
import { S } from '../state.js';

let azCur = null;

/* carga la lista de voces del servidor; devuelve true si hay alguna */
export async function cargarVocesAzure() {
  try {
    const r = await fetch('/api/voices'), v = r.ok ? await r.json() : null;
    if (v && v.length) { S.az = v; return true; }
  } catch (e) {}
  return false;
}

/* nombre bonito de una voz ("es-ES-AlvaroNeural" → "Álvaro") */
export const azName = v => { const x = S.az && S.az.find(a => a.name === v); return x ? x.label : v.replace(/^es-ES-|Neural$/g, ''); };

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
