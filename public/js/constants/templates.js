/* Plantillas para cuando no hay IA, en español y en inglés. {A} y {B} se sustituyen por tributos. */
const T_LIVE_ES = ['{A} encuentra una mochila con agua y galletas.', '{A} y {B} sellan una alianza con un apretón de manos muy serio.', '{A} intenta pescar con las manos durante una hora. Sin éxito.', '{A} se esconde en lo alto de un árbol y el sueño le vence.', '{A} le roba las provisiones a {B} mientras duerme.', '{A} construye un refugio sorprendentemente cómodo.', '{A} y {B} discuten sobre quién vigila primero. Nadie vigila.', '{A} recibe un paquete de un patrocinador: un bocadillo de tortilla.'];
const T_KILL_ES = ['{B} llevaba desde el amanecer al acecho junto al río; cuando {A} se agacha a beber, le sorprende en una emboscada sin escapatoria.', '{A} pisa una trampa que había preparado {B}: una red le eleva entre los árboles y, cuando por fin consigue cortarla, ya es tarde.', '{A} se adentra en la niebla siguiendo una voz que suena igual que la de su familia. Es un truco del Capitolio, y no vuelve.', '{B} y {A} se enfrentan en un duelo al amanecer; {A} lleva ventaja hasta que resbala en el barro en el peor momento.', '{A} trepa por un barranco para coger fruta, la roca cede bajo sus manos y no hay nada a lo que agarrarse.'];
/* habilidad (vivos) y arma (cuando caen ante alguien) de cada distrito, para las plantillas sin IA */
const D_LIVE_ES = {
  1: '{A}, del Distrito 1, presume de su cuchillo nuevo delante de todos.', 2: '{A}, del Distrito 2, practica lanzando lanzas contra un árbol. Acierta todas.',
  3: '{A}, del Distrito 3, monta una trampa con cables sacados de la Cornucopia.', 4: '{A}, del Distrito 4, pesca la cena con un anzuelo improvisado en diez minutos.',
  5: '{A}, del Distrito 5, roba un botiquín sin que nadie se entere.', 6: '{A}, del Distrito 6, recorre media arena corriendo para explorarla.',
  7: '{A}, del Distrito 7, tala un árbol con su hacha y se hace un refugio.', 8: '{A}, del Distrito 8, se camufla con hojas y desaparece entre la maleza.',
  9: '{A}, del Distrito 9, encuentra trigo salvaje y se da un festín.', 10: '{A}, del Distrito 10, intenta hacerse amigo de un ciervo. El ciervo no quiere.',
  11: '{A}, del Distrito 11, reconoce unas bayas venenosas justo antes de comérselas.', 12: '{A}, del Distrito 12, caza un conejo con un arco improvisado.'
};
const D_WEAPON_ES = { 1: 'con su cuchillo', 2: 'con su lanza', 3: 'con una trampa eléctrica', 4: 'con su tridente', 5: 'con un veneno', 6: 'tras una persecución agotadora',
  7: 'con su hacha', 8: 'atrapándole en una red', 9: 'con su hoz', 10: 'con un cuchillo de carnicero', 11: 'con unas bayas venenosas', 12: 'con una flecha certera' };
/* conversaciones para el modo sin IA: el primero lo dice {A}, el segundo {B} */
const T_TALK_ES = ['{A} y {B} comparten la hoguera en silencio… hasta que alguien habla.', '{A} y {B} se cruzan junto al río y bajan las armas un momento.', '{A} y {B} hacen guardia juntos durante la noche.'];
const CHARLAS_ES = [
  ['¿Crees que saldremos de aquí?', 'Uno de los dos, seguro. El otro… ya veremos.'],
  ['Si ganas, cuida de mi familia.', 'Si gano, no hará falta que me lo pidas.'],
  ['¿Eso que suena es un cañonazo?', 'No. Es tu estómago.'],
  ['Te cubro la espalda.', 'Eso es justo lo que me preocupa.'],
  ['Mañana cada uno por su lado.', 'Lo sé. Que la suerte esté siempre de tu parte.'],
  ['En mi distrito esto se arregla con una siesta.', 'En el mío también, pero aquí no despiertas.']
];

const T_LIVE_EN = ['{A} finds a backpack with water and crackers.', '{A} and {B} seal an alliance with a very serious handshake.', '{A} tries to catch fish with their bare hands for an hour. No luck.', '{A} hides at the top of a tree and falls asleep.', "{A} steals {B}'s supplies while they sleep.", '{A} builds a surprisingly comfortable shelter.', '{A} and {B} argue about who keeps watch first. Nobody keeps watch.', '{A} gets a sponsor package: a peanut butter sandwich.'];
const T_KILL_EN = ['{B} had been lurking by the river since dawn; when {A} bends down to drink, {B} springs an ambush with no way out.', '{A} steps into a trap set by {B}: a net yanks them up into the trees and, by the time they cut themselves free, it is too late.', '{A} walks into the fog following a voice that sounds just like their family. It is a Capitol trick, and they never come back.', '{B} and {A} face off in a duel at dawn; {A} has the upper hand until they slip in the mud at the worst possible moment.', '{A} climbs a ravine to pick fruit, the rock gives way under their hands and there is nothing to hold on to.'];
const D_LIVE_EN = {
  1: '{A}, from District 1, shows off their new knife in front of everyone.', 2: '{A}, from District 2, practices throwing spears at a tree. Every single one hits.',
  3: '{A}, from District 3, rigs a trap with wires taken from the Cornucopia.', 4: '{A}, from District 4, catches dinner with an improvised fishhook in ten minutes.',
  5: '{A}, from District 5, steals a first-aid kit without anyone noticing.', 6: '{A}, from District 6, runs across half the arena to scout it.',
  7: '{A}, from District 7, fells a tree with their axe and builds a shelter.', 8: '{A}, from District 8, camouflages themselves with leaves and disappears into the undergrowth.',
  9: '{A}, from District 9, finds wild wheat and has a feast.', 10: '{A}, from District 10, tries to make friends with a deer. The deer is not interested.',
  11: '{A}, from District 11, recognizes some poisonous berries just before eating them.', 12: '{A}, from District 12, hunts a rabbit with an improvised bow.'
};
const D_WEAPON_EN = { 1: 'with a knife', 2: 'with a spear', 3: 'with an electric trap', 4: 'with a trident', 5: 'with poison', 6: 'after an exhausting chase',
  7: 'with an axe', 8: 'by trapping them in a net', 9: 'with a sickle', 10: "with a butcher's knife", 11: 'with poisonous berries', 12: 'with a perfect arrow shot' };
const T_TALK_EN = ['{A} and {B} share the campfire in silence… until someone speaks.', '{A} and {B} cross paths by the river and lower their weapons for a moment.', '{A} and {B} keep watch together through the night.'];
const CHARLAS_EN = [
  ["Do you think we'll get out of here?", "One of us will, for sure. The other… we'll see."],
  ['If you win, take care of my family.', "If I win, you won't even need to ask."],
  ['Was that a cannon?', 'No. That was your stomach.'],
  ["I've got your back.", "That's exactly what worries me."],
  ['Tomorrow we go our separate ways.', 'I know. May the odds be ever in your favor.'],
  ['Back in my district, a nap fixes this.', "Mine too, but here you don't wake up."]
];

/* frases sueltas del modo sin IA (game/generate.js) */
const LOCAL_ES = {
  introTitulo: 'Que la suerte esté siempre de vuestra parte',
  intro: (g, n) => `Han pasado ${g.edicion} años desde la rebelión de los distritos, y el Capitolio sigue cobrándose el precio cada verano. ` +
    `Este año, ${n} tributos entrarán en ${g.arena}.` + (g.vasallaje ? ` Además, es un Vasallaje de los Veinticinco: ${g.vasallaje}.` : '') +
    (g.linaje ? ` Y todo Panem habla de ${g.linaje.nombre}, porque ${g.linaje.rel}.` : '') + ' Solo uno saldrá con vida.',
  perdido: v => `${v} se separa del grupo para buscar agua y se encuentra de frente con algo que el Capitolio había soltado en esa zona. Al poco, suena un cañonazo.`,
  traicion: (b, v) => `${b} traiciona a ${v} mientras duerme: la alianza de los profesionales se rompe.`,
  promesa: (b, v, d) => `${b} y ${v}, los dos del Distrito ${d}, juraron protegerse. ${b} rompe la promesa.`,
  arma: (b, db, v, arma) => `${b}, del Distrito ${db}, acaba con ${v} ${arma}.`,
  ultimo: (w, d) => `Solo queda ${w} en pie. ¡Victoria para el Distrito ${d}!`,
  tituloCaidos: 'La arena se cobra su precio', tituloCalma: 'Un día de calma tensa',
  nadie: 'la arena', dia: i => `Día ${i}: `,
};
const LOCAL_EN = {
  introTitulo: 'May the odds be ever in your favor',
  intro: (g, n) => `It has been ${g.edicion} years since the rebellion of the districts, and the Capitol still collects its price every summer. ` +
    `This year, ${n} tributes will enter ${g.arena}.` + (g.vasallaje ? ` And it is a Quarter Quell: ${g.vasallaje}.` : '') +
    (g.linaje ? ` And all of Panem is talking about ${g.linaje.nombre}, because ${g.linaje.rel}.` : '') + ' Only one will come out alive.',
  perdido: v => `${v} wanders off from the group to look for water and runs straight into something the Capitol had released in that area. Moments later, a cannon booms.`,
  traicion: (b, v) => `${b} betrays ${v} in their sleep: the Career alliance falls apart.`,
  promesa: (b, v, d) => `${b} and ${v}, both from District ${d}, swore to protect each other. ${b} breaks the promise.`,
  arma: (b, db, v, arma) => `${b}, from District ${db}, takes out ${v} ${arma}.`,
  ultimo: (w, d) => `Only ${w} is left standing. Victory for District ${d}!`,
  tituloCaidos: 'The arena takes its toll', tituloCalma: 'A day of tense calm',
  nadie: 'the arena', dia: i => `Day ${i}: `,
};

export const T_LIVE = { es: T_LIVE_ES, en: T_LIVE_EN };
export const T_KILL = { es: T_KILL_ES, en: T_KILL_EN };
export const D_LIVE = { es: D_LIVE_ES, en: D_LIVE_EN };
export const D_WEAPON = { es: D_WEAPON_ES, en: D_WEAPON_EN };
export const T_TALK = { es: T_TALK_ES, en: T_TALK_EN };
export const CHARLAS = { es: CHARLAS_ES, en: CHARLAS_EN };
export const LOCAL = { es: LOCAL_ES, en: LOCAL_EN };
