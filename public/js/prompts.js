/* Todos los prompts que se envían a la IA, en español y en inglés según el idioma de la partida (g.lang).
   Funciones puras: las usan la página (claude.ai) y el servidor (server/story.js).
   Las claves del JSON de respuesta son las mismas en los dos idiomas; se procesan en game/generate.js */
import { DISTRICTS } from './constants/districts.js';
import { ART } from './constants/illustrations.js';

const L = g => (g.lang === 'en' ? 'en' : 'es');
/* género de cada tributo ('chico', 'chica' o ''), calculado en la página al empezar la partida (g.generos) */
const GEN_EN = { chico: 'male', chica: 'female' };
const gen = (g, n) => {
  const v = (g.generos && g.generos[n]) || '';
  return L(g) === 'en' ? GEN_EN[v] || '' : v;
};
/* 1st, 2nd, 3rd, 4th… 11th, 12th, 13th, 21st */
export const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

/* tono elegido en la preparación (las claves son los valores del <select id="toneSel">) */
export const TONES = {
  es: { humor: 'humorístico y con situaciones absurdas', epico: 'épico y dramático, como un tráiler', caos: 'caótico, surrealista y muy imprevisible' },
  en: { humor: 'humorous, full of absurd situations', epico: 'epic and dramatic, like a movie trailer', caos: 'chaotic, surreal and wildly unpredictable' },
};
/* límite de violencia según el tono: el épico es para adultos y permite escenas duras */
export const crudo = g => g.tone === 'epico';

const VIOLENCIA = {
  es: g => crudo(g)
    ? `- Gore explícito, como una película de terror para adultos: sangre, mutilaciones y muertes brutales descritas con detalle visual y sin suavizar. Ejemplos del nivel que se busca: un tributo arrastra por la arena la cabeza cortada de su rival como trofeo; otro, enloquecido por el hambre, devora el brazo de un caído; un muto despedaza a alguien delante de su aliado. Que haya al menos una escena así cada día que muera alguien, y que lo macabro también se vea en los vivos (trofeos, restos, canibalismo, locura).
- Algún tributo acorralado puede decidir quitarse la vida antes que darle al Capitolio su espectáculo: cuéntalo con peso dramático, sin describir el método paso a paso.`
    : '- Nada de gore ni detalles sangrientos: tono de juego, como una película para todos los públicos.',
  en: g => crudo(g)
    ? `- Explicit gore, like an adult horror movie: blood, mutilation and brutal deaths described in vivid visual detail, without softening. Examples of the level wanted: a tribute drags their rival's severed head across the arena as a trophy; another, driven mad by hunger, devours a fallen tribute's arm; a mutt tears someone apart in front of their ally. Include at least one scene like that every day someone dies, and let the macabre show in the living too (trophies, remains, cannibalism, madness).
- A cornered tribute may decide to take their own life rather than give the Capitol its show: tell it with dramatic weight, without describing the method step by step.`
    : '- No gore or bloody details: keep it playful, like a movie for all audiences.',
};
const ORIGINAL = {
  es: 'Esta edición es original: no menciones ni copies a personajes, vencedores, arenas ni sucesos de los juegos de la saga.',
  en: 'This edition is original: do not mention or copy characters, victors, arenas or events from the Games in the saga.',
};
const LINAJE_IA = {
  es: g => g.linaje ? ` Excepción: ${g.linaje.nombre} es familia de la saga (${g.linaje.rel}).` : '',
  en: g => g.linaje ? ` Exception: ${g.linaje.nombre} is family of the saga (${g.linaje.rel}).` : '',
};
/* "Ana (chica, Distrito 3)" / "Ana (female, District 3)" */
const tag = (g, n) => `${n} (${gen(g, n) ? gen(g, n) + ', ' : ''}${L(g) === 'en' ? 'District' : 'Distrito'} ${g.district[n]})`;
const distritos = (g, p, word) => [...new Set(p.alive.map(n => g.district[n]))].sort((a, b) => a - b)
  .map(d => `- ${word} ${d} (${DISTRICTS[L(g)][d][0]}): ${DISTRICTS[L(g)][d][1]}`).join('\n');

/* introducción del año: devuelve {"titulo","texto","arena"} */
export function promptIntro(g, nTributos) {
  if (L(g) === 'en') return `You are the narrator of the Hunger Games in Panem, in a fiction game played among friends. Write, in English, the introduction that is read before the reaping.
Facts: these are the ${ordinal(g.edicion)} Hunger Games, ${g.edicion} years after the rebellion of the districts. ${nTributos} tributes take part. This year's arena: ${g.arena}.${g.vasallaje ? ` It is a Quarter Quell, with a special rule: ${g.vasallaje}.` : ''}
Tone: ${TONES.en[g.tone]}. ${ORIGINAL.en}${LINAJE_IA.en(g)}
- "texto": 3 or 4 sentences (70 words max) about the year, the mood in Panem and in the Capitol, and an unsettling hint about the arena. ${g.linaje ? `Reveal, as the big news of the year, that ${g.linaje.nombre} is family of the saga: state the exact relationship (son or daughter, nephew or niece, grandson or granddaughter, firstborn son or daughter${gen(g, g.linaje.nombre) ? `: they are ${gen(g, g.linaje.nombre)}` : ', guessing from the name'}). Do not name any other tribute.` : 'Do not name any tribute.'}
- "arena": 4 or 5 sentences (90 words max) describing the inside of the arena: the terrain, where the Cornucopia is, the weather, what resources there are (water, food, shelter) and what looks dangerous. Make it vivid and concrete, because the whole story will happen there.
${crudo(g) ? 'It can be dark and brutal.' : 'No gore.'}
Return ONLY JSON, with no text around it, using exactly these keys (they are in Spanish; the values must be in English): {"titulo":"short, solemn phrase","texto":"...","arena":"..."}`;

  return `Eres el narrador de los Juegos del Hambre en Panem, en un juego de ficción entre amigos. Escribe en español de España la introducción que se lee antes de la cosecha.
Datos: son los ${g.edicion}.º Juegos del Hambre, ${g.edicion} años después de la rebelión de los distritos. Participan ${nTributos} tributos. La arena de este año: ${g.arena}.${g.vasallaje ? ` Es un Vasallaje de los Veinticinco, con una regla especial: ${g.vasallaje}.` : ''}
Tono: ${TONES.es[g.tone]}. ${ORIGINAL.es}${LINAJE_IA.es(g)}
- "texto": 3 o 4 frases (máximo 70 palabras) sobre el año, el ambiente en Panem y en el Capitolio, y una pista inquietante sobre la arena. ${g.linaje ? `Revela, como la gran noticia del año, que ${g.linaje.nombre} es familia de la saga: di el parentesco exacto (hijo o hija, sobrino o sobrina, nieto o nieta, primogénito o primogénita${gen(g, g.linaje.nombre) ? `: es ${gen(g, g.linaje.nombre)}` : ', según parezca por el nombre'}). No nombres a ningún otro tributo.` : 'No nombres a ningún tributo.'}
- "arena": 4 o 5 frases (máximo 90 palabras) que describan la arena por dentro: cómo es el terreno, dónde está la Cornucopia, el clima, qué recursos hay (agua, comida, refugio) y qué parece peligroso. Que sea vívida y concreta, porque toda la historia ocurrirá allí.
${crudo(g) ? 'Puede ser sombría y brutal.' : 'Nada de gore.'}
Devuelve SOLO JSON, sin texto alrededor: {"titulo":"frase corta y solemne","texto":"...","arena":"..."}`;
}

/* un día de la partida: devuelve {"titulo","eventos":[...],"resumen"} */
export function promptDia(g, i) {
  const p = g.plan[i], last = i === g.plan.length - 1;
  if (L(g) === 'en') return `You are the narrator of a fictional survival game played among friends, "arena simulator" style. Write in English, in the present tense.
These are the ${ordinal(g.edicion)} Hunger Games. Day ${p.day} of ${g.plan.length}. Tone: ${TONES.en[g.tone]}. ${ORIGINAL.en}${LINAJE_IA.en(g)}${g.linaje && p.alive.includes(g.linaje.nombre) ? ' That family name weighs heavily in the arena: sponsors, hatred and alliances because of who their family is.' : ''}
This year's arena: ${g.intro ? g.intro.arena : g.arena}${g.vasallaje ? ` It is a Quarter Quell, with a special rule: ${g.vasallaje}.` : ''}
Use the places of the arena in the story.
Alive at the start of the day: ${p.alive.map(n => tag(g, n)).join(', ')}.
They must fall TODAY, exactly: ${p.victims.length ? p.victims.join(', ') : 'NOBODY (nobody dies today)'}. Everyone else survives the day.
${g.summary ? 'What has happened so far: ' + g.summary : 'This is the beginning: open with the arrival in the arena and the race for the supplies at the Cornucopia.'}
${last ? `It is the LAST day: when it ends only ${g.winner} is left. The last event is their victory.` : ''}
Districts present and what their people are good at:
${distritos(g, p, 'District')}
How the district matters (for better or worse):
- Each tribute survives, attacks, falls or makes a fool of themselves using the weapons and skills of their district.
- The Careers (Districts 1, 2 and 4) team up at first and take the Cornucopia, but betray each other when few are left.
- Tributes from the same district tend to protect each other… or star in the most painful betrayal.
- Rich districts get more sponsor gifts; the poor ones (10, 11, 12) fend for themselves and nobody sees them coming.
- Mention the district now and then ("the tribute from 7", "the Career alliance").
${p.capitol ? `TODAY THE CAPITOL INTERVENES: ${p.capitol.nombre}. ${p.capitol.intro}
- Give it 2 or 3 consecutive events marked with "capitolio": true. The first one describes the threat well (what it looks like, how it sounds, how it attacks, how the tributes react); the next ones tell who falls to it and who survives and how, thanks to their wits or the skills of their district.
- Only tributes from the list of those who must fall today can fall to it.
` : `- Today the Capitol has nothing special planned, but the Gamemakers may release a stray mutt or trigger an arena trap if it helps the story.
`}Rules:
- Between ${Math.min(4, p.alive.length)} and ${Math.min(9, p.alive.length + 3)} events. Each one 1-3 sentences, 45 words max, with the exact names.
- Mix alliances, betrayals, traps, mutts, stolen supplies and comic moments. Use most of the living tributes.
- Each fallen tribute falls in their own event, told in detail: what happens, what they try to do and why they fail (another tribute, a mutt, a trap or the arena itself). Never just write that someone "falls" or "dies" without telling how. Same with escapes: if someone barely survives, tell how.
- Nobody appears after falling.
- Respect each tribute's gender (male or female, next to their name) throughout: he or she, him or her, his or her. If it is not given, infer it from the name.
${VIOLENCIA.en(g)}
- Do not invent participants.
- Each event has a "tipo" to illustrate it, one of these ids (write them exactly as they are, in Spanish): ${Object.keys(ART).join(', ')}. Use "arena" if none fits.
- Every so often (in 1 of every 3 or 4 events) add a short "dialogo" between those involved: 2 or 3 lines of 15 words max each, showing their personality and their district (pacts, threats, jokes, goodbyes). Only tributes alive at that moment speak. Leave out "dialogo" in the other events.
Return ONLY JSON, with no text around it, using exactly these keys (they are in Spanish; the values must be in English, and the names in "caidos" and "quien" must be the exact names):
{"titulo":"short phrase that sums up the day","eventos":[{"texto":"...","caidos":["Name"],"tipo":"muto","capitolio":true},{"texto":"...","caidos":[],"tipo":"alianza","dialogo":[{"quien":"Name","dice":"..."},{"quien":"Other","dice":"..."}]}],"resumen":"2-3 sentences with what matters to remember tomorrow"}`;

  return `Eres el narrador de un juego de supervivencia ficticio entre amigos, estilo "simulador de arena". Escribe en español de España, en presente.
Son los ${g.edicion}.º Juegos del Hambre. Día ${p.day} de ${g.plan.length}. Tono: ${TONES.es[g.tone]}. ${ORIGINAL.es}${LINAJE_IA.es(g)}${g.linaje && p.alive.includes(g.linaje.nombre) ? ' Ese apellido pesa en la arena: patrocinadores, odios y alianzas por quién es su familia.' : ''}
La arena de este año: ${g.intro ? g.intro.arena : g.arena}${g.vasallaje ? ` Es un Vasallaje de los Veinticinco, con una regla especial: ${g.vasallaje}.` : ''}
Usa los lugares de la arena en la historia.
Vivos al empezar el día: ${p.alive.map(n => tag(g, n)).join(', ')}.
Deben caer HOY exactamente: ${p.victims.length ? p.victims.join(', ') : 'NADIE (hoy no muere nadie)'}. El resto sobrevive el día.
${g.summary ? 'Lo ocurrido hasta ahora: ' + g.summary : 'Es el comienzo: arranca con la llegada a la arena y la carrera por las provisiones de la Cornucopia.'}
${last ? `Es el ÚLTIMO día: al terminar solo queda ${g.winner}. El último evento es su victoria.` : ''}
Distritos presentes y lo que sabe hacer su gente:
${distritos(g, p, 'Distrito')}
Cómo influye el distrito (para bien o para mal):
- Cada tributo sobrevive, ataca, cae o hace el ridículo usando las armas y habilidades de su distrito.
- Los profesionales (Distritos 1, 2 y 4) se alían al principio y se quedan la Cornucopia, pero se traicionan entre ellos cuando quedan pocos.
- Los del mismo distrito tienden a protegerse… o protagonizan la traición más dolorosa.
- Los distritos ricos reciben más regalos de patrocinadores; los pobres (10, 11, 12) se las apañan solos y nadie los ve venir.
- Menciona el distrito de vez en cuando ("el tributo del 7", "la alianza de los profesionales").
${p.capitol ? `HOY EL CAPITOLIO INTERVIENE: ${p.capitol.nombre}. ${p.capitol.intro}
- Dedícale 2 o 3 eventos seguidos marcados con "capitolio": true. El primero describe bien la amenaza (aspecto, sonido, cómo ataca, cómo reaccionan los tributos); los siguientes cuentan quién cae por ella y quién sobrevive y cómo, gracias a su ingenio o a las habilidades de su distrito.
- Solo pueden caer por esto tributos de la lista de los que deben caer hoy.
` : `- Hoy el Capitolio no prepara nada especial, pero los Vigilantes pueden soltar algún muto suelto o activar una trampa de la arena si viene bien a la historia.
`}Reglas:
- Entre ${Math.min(4, p.alive.length)} y ${Math.min(9, p.alive.length + 3)} eventos. Cada uno 1-3 frases, máximo 45 palabras, con los nombres exactos.
- Mezcla alianzas, traiciones, trampas, mutos, robos de provisiones y momentos cómicos. Usa a la mayoría de los vivos.
- Cada caído cae en un evento propio, contado con detalle: qué ocurre, qué intenta hacer y por qué no lo consigue (otro tributo, un muto, una trampa o la propia arena). Nunca escribas solo que alguien "cae" o "muere" sin contar cómo. Igual con las huidas: si alguien se salva por poco, cuenta cómo.
- Nadie aparece después de caer.
- Respeta el género de cada tributo (chico o chica, junto a su nombre) en toda la concordancia: él o ella, solo o sola, herido o herida. Si no se indica, dedúcelo del nombre.
${VIOLENCIA.es(g)}
- No inventes participantes.
- Cada evento lleva un "tipo" para ilustrarlo, uno de: ${Object.keys(ART).join(', ')}. Usa "arena" si no encaja ninguno.
- De vez en cuando (en 1 de cada 3 o 4 eventos) añade un "dialogo" breve entre los implicados: 2 o 3 intervenciones de máximo 15 palabras cada una, que muestren su personalidad y su distrito (pactos, amenazas, bromas, despedidas). Solo hablan tributos vivos en ese momento. En los demás eventos omite "dialogo".
Devuelve SOLO JSON, sin texto alrededor:
{"titulo":"frase corta que resuma el día","eventos":[{"texto":"...","caidos":["Nombre"],"tipo":"muto","capitolio":true},{"texto":"...","caidos":[],"tipo":"alianza","dialogo":[{"quien":"Nombre","dice":"..."},{"quien":"Otro","dice":"..."}]}],"resumen":"2-3 frases con lo importante para recordar mañana"}`;
}
