/* Plantillas para cuando no hay IA. {A} y {B} se sustituyen por tributos. */
export const T_LIVE = ['{A} encuentra una mochila con agua y galletas.', '{A} y {B} sellan una alianza con un apretón de manos muy serio.', '{A} intenta pescar con las manos durante una hora. Sin éxito.', '{A} se esconde en lo alto de un árbol y el sueño le vence.', '{A} le roba las provisiones a {B} mientras duerme.', '{A} construye un refugio sorprendentemente cómodo.', '{A} y {B} discuten sobre quién vigila primero. Nadie vigila.', '{A} recibe un paquete de un patrocinador: un bocadillo de tortilla.'];
export const T_KILL = ['{B} llevaba desde el amanecer al acecho junto al río; cuando {A} se agacha a beber, le sorprende en una emboscada sin escapatoria.', '{A} pisa una trampa que había preparado {B}: una red le eleva entre los árboles y, cuando por fin consigue cortarla, ya es tarde.', '{A} se adentra en la niebla siguiendo una voz que suena igual que la de su familia. Es un truco del Capitolio, y no vuelve.', '{B} y {A} se enfrentan en un duelo al amanecer; {A} lleva ventaja hasta que resbala en el barro en el peor momento.', '{A} trepa por un barranco para coger fruta, la roca cede bajo sus manos y no hay nada a lo que agarrarse.'];
/* habilidad (vivos) y arma (cuando caen ante alguien) de cada distrito, para las plantillas sin IA */
export const D_LIVE = {
  1: '{A}, del Distrito 1, presume de su cuchillo nuevo delante de todos.', 2: '{A}, del Distrito 2, practica lanzando lanzas contra un árbol. Acierta todas.',
  3: '{A}, del Distrito 3, monta una trampa con cables sacados de la Cornucopia.', 4: '{A}, del Distrito 4, pesca la cena con un anzuelo improvisado en diez minutos.',
  5: '{A}, del Distrito 5, roba un botiquín sin que nadie se entere.', 6: '{A}, del Distrito 6, recorre media arena corriendo para explorarla.',
  7: '{A}, del Distrito 7, tala un árbol con su hacha y se hace un refugio.', 8: '{A}, del Distrito 8, se camufla con hojas y desaparece entre la maleza.',
  9: '{A}, del Distrito 9, encuentra trigo salvaje y se da un festín.', 10: '{A}, del Distrito 10, intenta hacerse amigo de un ciervo. El ciervo no quiere.',
  11: '{A}, del Distrito 11, reconoce unas bayas venenosas justo antes de comérselas.', 12: '{A}, del Distrito 12, caza un conejo con un arco improvisado.'
};
export const D_WEAPON = { 1: 'con su cuchillo', 2: 'con su lanza', 3: 'con una trampa eléctrica', 4: 'con su tridente', 5: 'con un veneno', 6: 'tras una persecución agotadora',
  7: 'con su hacha', 8: 'atrapándole en una red', 9: 'con su hoz', 10: 'con un cuchillo de carnicero', 11: 'con unas bayas venenosas', 12: 'con una flecha certera' };
/* conversaciones para el modo sin IA: el primero lo dice {A}, el segundo {B} */
export const T_TALK = ['{A} y {B} comparten la hoguera en silencio… hasta que alguien habla.', '{A} y {B} se cruzan junto al río y bajan las armas un momento.', '{A} y {B} hacen guardia juntos durante la noche.'];
export const CHARLAS = [
  ['¿Crees que saldremos de aquí?', 'Uno de los dos, seguro. El otro… ya veremos.'],
  ['Si ganas, cuida de mi familia.', 'Si gano, no hará falta que me lo pidas.'],
  ['¿Eso que suena es un cañonazo?', 'No. Es tu estómago.'],
  ['Te cubro la espalda.', 'Eso es justo lo que me preocupa.'],
  ['Mañana cada uno por su lado.', 'Lo sé. Que la suerte esté siempre de tu parte.'],
  ['En mi distrito esto se arregla con una siesta.', 'En el mío también, pero aquí no despiertas.']
];
