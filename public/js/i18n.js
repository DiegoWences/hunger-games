/* Idioma de la página: español o inglés.
   Por defecto el del navegador (español si empieza por "es"; cualquier otro, también portugués, inglés);
   si se elige a mano en el desplegable de arriba, se recuerda en este navegador.
   t('clave', ...) devuelve el texto de la interfaz; el contenido del juego (arenas, plantillas, prompts…) va por idioma en constants/ y prompts.js */

export const LANGS = { es: 'Español', en: 'English' };

function detectar() {
  try { const s = localStorage.getItem('arena-lang'); if (LANGS[s]) return s; } catch (e) {}
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  return /^es\b/i.test(nav) ? 'es' : 'en';
}
let cur = detectar();
export const lang = () => cur;

const TXT = {
  es: {
    title: 'Simulador de los juegos del hambre',
    h1: 'Simulador de los <span>juegos del hambre</span>',
    langLabel: 'Idioma',
    aiConnecting: 'Conectando con la IA…', aiOn: 'IA conectada', aiOff: 'Modo sin IA',
    tributes: 'Tributos', empty: 'Todavía no hay nadie en la arena. Añade los nombres a la derecha.',
    addLabel: 'Añadir participantes', namePh: 'Pepe, María, Luis…', add: 'Añadir', pasteHint: 'Puedes pegar varios separados por comas o saltos de línea.',
    days: 'Días', tone: 'Tono', toneHumor: 'Humor y situaciones absurdas', toneEpico: 'Épico y dramático (+18)', toneCaos: 'Caos total',
    narrator: 'Voz del narrador', test: 'Probar', start: 'Empezar los juegos', clear: 'Vaciar lista',
    prev: 'Anterior', next: 'Siguiente', quit: 'Volver a empezar', keysHint: 'Flechas o espacio para avanzar', players: 'Participantes',
    optVoice: 'Voz', optBoom: 'Cañón', optAuto: 'Auto', optMusic: 'Música', yes: 'sí', no: 'no',
    needTwo: 'Hacen falta al menos 2 participantes.',
    man: 'Hombre', woman: 'Mujer', manOrWoman: '¿Hombre o mujer?', genderOf: n => `Género de ${n}`, remove: n => `Quitar ${n}`,
    daysDur: (d, m) => `${d} días · unos ${m} min`, auto: s => `Automático (${s})`,
    district: d => `Distrito ${d}`, day: d => `Día ${d}`,
    edition: (ed, quell) => `Los ${ed}.º Juegos del Hambre${quell ? ' · Vasallaje de los Veinticinco' : ''}`,
    preparing: 'El Capitolio prepara los juegos…', thisArena: 'La arena de este año', reaping: 'La cosecha',
    winnerText: (d, n) => `Del Distrito ${d}, gana la arena tras ${n} días. Que la suerte te acompañe en la revancha.`,
    memo: 'En memoria de los caídos',
    cannons: n => n === 1 ? 'Un cañonazo' : `${n} cañonazos`, silence: 'Silencio en la arena', nobodyToday: 'Hoy no ha caído nadie.',
    pressNext: 'Pulsa siguiente para empezar el día.', writing: d => `La IA está escribiendo el día ${d}…`,
    capitolTag: 'El Capitolio interviene', quote: s => `«${s}»`,
    seeArena: 'Ver la arena', seeReaping: 'Ver la cosecha', letBegin: 'Que empiecen los juegos', seeWinner: 'Ver ganador', nextDay: 'Siguiente día',
    /* lo que lee el narrador */
    sayBegin: 'Que empiecen los juegos del hambre.', sayWinner: w => `${w} gana la arena.`,
    sayFallen: (d, list) => `Caídos del día ${d}: ${list}.`, sayDay: (d, titulo, texto) => `Día ${d}. ${titulo}. ${texto}`,
    says: q => `${q} dice:`, andSays: q => `Y ${q} dice:`, saysReplies: (a, b) => `${a} dice y ${b} responde:`,
    speaksThen: (a, b, rest) => `Habla ${a}, le responde ${b} y después ${rest}:`, again: n => `${n} otra vez`, and: 'y',
    womanTag: 'mujer', manTag: 'hombre', systemVoice: 'La voz del sistema',
    langInGame: 'El idioma se cambia antes de empezar la partida',
  },
  en: {
    title: 'Hunger Games Simulator',
    h1: '<span>Hunger Games</span> Simulator',
    langLabel: 'Language',
    aiConnecting: 'Connecting to the AI…', aiOn: 'AI connected', aiOff: 'No-AI mode',
    tributes: 'Tributes', empty: 'Nobody is in the arena yet. Add the names on the right.',
    addLabel: 'Add players', namePh: 'John, Mary, Luke…', add: 'Add', pasteHint: 'You can paste several, separated by commas or line breaks.',
    days: 'Days', tone: 'Tone', toneHumor: 'Humor and absurd situations', toneEpico: 'Epic and dramatic (18+)', toneCaos: 'Total chaos',
    narrator: 'Narrator voice', test: 'Test', start: 'Start the games', clear: 'Clear list',
    prev: 'Back', next: 'Next', quit: 'Start over', keysHint: 'Arrows or space to move on', players: 'Players',
    optVoice: 'Voice', optBoom: 'Cannon', optAuto: 'Auto', optMusic: 'Music', yes: 'on', no: 'off',
    needTwo: 'You need at least 2 players.',
    man: 'Man', woman: 'Woman', manOrWoman: 'Man or woman?', genderOf: n => `Gender of ${n}`, remove: n => `Remove ${n}`,
    daysDur: (d, m) => `${d} days · about ${m} min`, auto: s => `Automatic (${s})`,
    district: d => `District ${d}`, day: d => `Day ${d}`,
    edition: (ed, quell) => `The ${ord(ed)} Hunger Games${quell ? ' · Quarter Quell' : ''}`,
    preparing: 'The Capitol is preparing the games…', thisArena: "This year's arena", reaping: 'The reaping',
    winnerText: (d, n) => `From District ${d}, wins the arena after ${n} days. May the odds be ever in your favor in the rematch.`,
    memo: 'In memory of the fallen',
    cannons: n => n === 1 ? 'One cannon shot' : `${n} cannon shots`, silence: 'Silence in the arena', nobodyToday: 'Nobody fell today.',
    pressNext: 'Press next to start the day.', writing: d => `The AI is writing day ${d}…`,
    capitolTag: 'The Capitol intervenes', quote: s => `“${s}”`,
    seeArena: 'See the arena', seeReaping: 'See the reaping', letBegin: 'Let the games begin', seeWinner: 'See the winner', nextDay: 'Next day',
    sayBegin: 'Let the Hunger Games begin.', sayWinner: w => `${w} wins the arena.`,
    sayFallen: (d, list) => `Fallen on day ${d}: ${list}.`, sayDay: (d, titulo, texto) => `Day ${d}. ${titulo}. ${texto}`,
    says: q => `${q} says:`, andSays: q => `And ${q} says:`, saysReplies: (a, b) => `${a} says and ${b} replies:`,
    speaksThen: (a, b, rest) => `${a} speaks, ${b} replies, and then ${rest}:`, again: n => `${n} again`, and: 'and',
    womanTag: 'woman', manTag: 'man', systemVoice: 'System voice',
    langInGame: 'The language is changed before the game starts',
  },
};
/* 1st, 2nd, 3rd, 11th… (igual que ordinal en prompts.js, sin importarlo para no mezclar módulos) */
const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

export function t(key, ...args) {
  const v = TXT[cur][key] ?? TXT.es[key];
  return typeof v === 'function' ? v(...args) : v;
}

/* "Ana, Luis y Pepe" / "Ana, Luis and Pepe" */
export const lista = xs => xs.length > 1 ? `${xs.slice(0, -1).join(', ')} ${t('and')} ${xs[xs.length - 1]}` : xs[0];

/* textos fijos del HTML: data-i18n (texto), data-i18n-html, data-i18n-ph (placeholder), data-i18n-aria */
export function pintarTextos() {
  document.documentElement.lang = cur;
  document.title = t('title');
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll('[data-i18n-html]')) el.innerHTML = t(el.dataset.i18nHtml);
  for (const el of document.querySelectorAll('[data-i18n-ph]')) el.placeholder = t(el.dataset.i18nPh);
  for (const el of document.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', t(el.dataset.i18nAria));
}

const avisos = [];
/* fn se llama cada vez que cambia el idioma */
export const onLang = fn => avisos.push(fn);
export function setLang(l) {
  if (!LANGS[l] || l === cur) return;
  cur = l;
  try { localStorage.setItem('arena-lang', l); } catch (e) {}
  pintarTextos();
  avisos.forEach(fn => fn(l));
}
