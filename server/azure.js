/* Voces de Azure (opcional): la clave se queda en el servidor, la página solo pide audio */
import { AZ_KEY, AZ_REGION, AZ_LOCALES, AZ_FORMAT, AZ_VOICE_RE } from './config.js';

const base = () => `https://${AZ_REGION}.tts.speech.microsoft.com/cognitiveservices`;
let all = null;

/* voces del idioma de la página ('es' o 'en'); la lista completa de Azure se pide una sola vez */
export async function voices(lang) {
  if (!all) {
    const r = await fetch(`${base()}/voices/list`, { headers: { 'Ocp-Apim-Subscription-Key': AZ_KEY } });
    if (!r.ok) throw Object.assign(new Error(`Azure voces: ${r.status}`), { status: 502 });
    all = await r.json();
  }
  const locale = AZ_LOCALES[lang] || AZ_LOCALES.es;
  return all.filter(v => v.Locale === locale && AZ_VOICE_RE.test(v.ShortName) && !/Multilingual/.test(v.ShortName))
    .map(v => ({ name: v.ShortName, label: v.LocalName || v.DisplayName, gender: v.Gender === 'Female' ? 'chica' : 'chico' }));
}

const xml = s => String(s).replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]);

/* devuelve el mp3 de un texto dicho con una voz (el idioma sale del nombre: es-ES-…, en-US-…) */
export async function speak(text, voice) {
  const ssml = `<speak version="1.0" xml:lang="${voice.slice(0, 5)}"><voice name="${xml(voice)}">${xml(text)}</voice></speak>`;
  const r = await fetch(`${base()}/v1`, {
    method: 'POST', body: ssml,
    headers: { 'Ocp-Apim-Subscription-Key': AZ_KEY, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': AZ_FORMAT, 'User-Agent': 'la-arena' },
  });
  if (!r.ok) throw Object.assign(new Error(`Azure voz: ${r.status}`), { status: 502 });
  return Buffer.from(await r.arrayBuffer());
}
