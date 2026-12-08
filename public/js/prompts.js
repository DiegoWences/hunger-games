/* Todos los prompts que se envían a la IA. Funciones puras: las usan la página (claude.ai) y el servidor (server/story.js).
   Las respuestas se procesan en game/generate.js */
import { DISTRICTS } from './constants/districts.js';
import { ART } from './constants/illustrations.js';
/* género de cada tributo ('chico', 'chica' o ''), calculado en la página al empezar la partida (g.generos) */
const gen = (g, n) => (g.generos && g.generos[n]) || '';

/* tono elegido en la preparación (los valores son los del <select id="toneSel">) */
export const TONES = { humor: 'humorístico y con situaciones absurdas', epico: 'épico y dramático, como un tráiler', caos: 'caótico, surrealista y muy imprevisible' };
/* límite de violencia según el tono: el épico es para adultos y permite escenas duras */
export const crudo = g => g.tone === 'epico';
const VIOLENCIA = g => crudo(g)
  ? `- Gore explícito, como una película de terror para adultos: sangre, mutilaciones y muertes brutales descritas con detalle visual y sin suavizar. Ejemplos del nivel que se busca: un tributo arrastra por la arena la cabeza cortada de su rival como trofeo; otro, enloquecido por el hambre, devora el brazo de un caído; un muto despedaza a alguien delante de su aliado. Que haya al menos una escena así cada día que muera alguien, y que lo macabro también se vea en los vivos (trofeos, restos, canibalismo, locura).
- Algún tributo acorralado puede decidir quitarse la vida antes que darle al Capitolio su espectáculo: cuéntalo con peso dramático, sin describir el método paso a paso.`
  : '- Nada de gore ni detalles sangrientos: tono de juego, como una película para todos los públicos.';
const ORIGINAL = 'Esta edición es original: no menciones ni copies a personajes, vencedores, arenas ni sucesos de los juegos de la saga.';
const LINAJE_IA = g => g.linaje ? ` Excepción: ${g.linaje.nombre} es familia de la saga (${g.linaje.rel}).` : '';
/* "Ana (chica, Distrito 3)" */
const tag = (g, n) => `${n} (${gen(g, n) ? gen(g, n) + ', ' : ''}Distrito ${g.district[n]})`;

/* introducción del año: devuelve {"titulo","texto","arena"} */
export function promptIntro(g, nTributos) {
  return `Eres el narrador de los Juegos del Hambre en Panem, en un juego de ficción entre amigos. Escribe en español de España la introducción que se lee antes de la cosecha.
Datos: son los ${g.edicion}.º Juegos del Hambre, ${g.edicion} años después de la rebelión de los distritos. Participan ${nTributos} tributos. La arena de este año: ${g.arena}.${g.vasallaje ? ` Es un Vasallaje de los Veinticinco, con una regla especial: ${g.vasallaje}.` : ''}
Tono: ${TONES[g.tone]}. ${ORIGINAL}${LINAJE_IA(g)}
- "texto": 3 o 4 frases (máximo 70 palabras) sobre el año, el ambiente en Panem y en el Capitolio, y una pista inquietante sobre la arena. ${g.linaje ? `Revela, como la gran noticia del año, que ${g.linaje.nombre} es familia de la saga: di el parentesco exacto (hijo o hija, sobrino o sobrina, nieto o nieta, primogénito o primogénita${gen(g, g.linaje.nombre) ? `: es ${gen(g, g.linaje.nombre)}` : ', según parezca por el nombre'}). No nombres a ningún otro tributo.` : 'No nombres a ningún tributo.'}
- "arena": 4 o 5 frases (máximo 90 palabras) que describan la arena por dentro: cómo es el terreno, dónde está la Cornucopia, el clima, qué recursos hay (agua, comida, refugio) y qué parece peligroso. Que sea vívida y concreta, porque toda la historia ocurrirá allí.
${crudo(g) ? 'Puede ser sombría y brutal.' : 'Nada de gore.'}
Devuelve SOLO JSON, sin texto alrededor: {"titulo":"frase corta y solemne","texto":"...","arena":"..."}`;
}

/* un día de la partida: devuelve {"titulo","eventos":[...],"resumen"} */
export function promptDia(g, i) {
  const p = g.plan[i], last = i === g.plan.length - 1;
  return `Eres el narrador de un juego de supervivencia ficticio entre amigos, estilo "simulador de arena". Escribe en español de España, en presente.
Son los ${g.edicion}.º Juegos del Hambre. Día ${p.day} de ${g.plan.length}. Tono: ${TONES[g.tone]}. ${ORIGINAL}${LINAJE_IA(g)}${g.linaje && p.alive.includes(g.linaje.nombre) ? ' Ese apellido pesa en la arena: patrocinadores, odios y alianzas por quién es su familia.' : ''}
La arena de este año: ${g.intro ? g.intro.arena : g.arena}${g.vasallaje ? ` Es un Vasallaje de los Veinticinco, con una regla especial: ${g.vasallaje}.` : ''}
Usa los lugares de la arena en la historia.
Vivos al empezar el día: ${p.alive.map(n => tag(g, n)).join(', ')}.
Deben caer HOY exactamente: ${p.victims.length ? p.victims.join(', ') : 'NADIE (hoy no muere nadie)'}. El resto sobrevive el día.
${g.summary ? 'Lo ocurrido hasta ahora: ' + g.summary : 'Es el comienzo: arranca con la llegada a la arena y la carrera por las provisiones de la Cornucopia.'}
${last ? `Es el ÚLTIMO día: al terminar solo queda ${g.winner}. El último evento es su victoria.` : ''}
Distritos presentes y lo que sabe hacer su gente:
${[...new Set(p.alive.map(n => g.district[n]))].sort((a, b) => a - b).map(d => `- Distrito ${d} (${DISTRICTS[d][0]}): ${DISTRICTS[d][1]}`).join('\n')}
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
${VIOLENCIA(g)}
- No inventes participantes.
- Cada evento lleva un "tipo" para ilustrarlo, uno de: ${Object.keys(ART).join(', ')}. Usa "arena" si no encaja ninguno.
- De vez en cuando (en 1 de cada 3 o 4 eventos) añade un "dialogo" breve entre los implicados: 2 o 3 intervenciones de máximo 15 palabras cada una, que muestren su personalidad y su distrito (pactos, amenazas, bromas, despedidas). Solo hablan tributos vivos en ese momento. En los demás eventos omite "dialogo".
Devuelve SOLO JSON, sin texto alrededor:
{"titulo":"frase corta que resuma el día","eventos":[{"texto":"...","caidos":["Nombre"],"tipo":"muto","capitolio":true},{"texto":"...","caidos":[],"tipo":"alianza","dialogo":[{"quien":"Nombre","dice":"..."},{"quien":"Otro","dice":"..."}]}],"resumen":"2-3 frases con lo importante para recordar mañana"}`;
}
