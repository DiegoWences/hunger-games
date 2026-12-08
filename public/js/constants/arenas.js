/* Introducción (cada lista en español y en inglés, según el idioma de la partida): arenas posibles, reglas de Vasallaje (cada 25 ediciones), ediciones de la saga y parentescos */
const ARENAS_ES = [
  ['un bosque inmenso con un lago en el centro', 'Un bosque de pinos altísimos rodea un lago de agua oscura. La Cornucopia brilla en una pradera junto a la orilla, a la vista de todos. Hay agua de sobra y caza pequeña, pero los árboles son tan densos que nadie ve a quien se acerca, y de noche hace un frío que corta.'],
  ['un desierto de dunas y ruinas antiguas', 'Dunas rojizas hasta donde alcanza la vista, salpicadas de columnas de piedra de una ciudad olvidada. La Cornucopia descansa en una plaza en ruinas, el único lugar con sombra. No hay agua a la vista: quien la encuentre primero tendrá ventaja. De día abrasa; de noche, hiela.'],
  ['una isla tropical rodeada de un mar que nadie ha cruzado', 'Una isla de playas blancas y selva espesa, rodeada de un mar que se pierde en el horizonte. La Cornucopia está en un banco de arena que la marea cubre y descubre. Hay fruta y pesca, pero el agua dulce escasea y la selva esconde ruidos que no son de ningún animal conocido.'],
  ['una ciudad abandonada y medio inundada', 'Una ciudad fantasma de calles medio inundadas y edificios que crujen con el viento. La Cornucopia está en el centro de una gran plaza. Los tejados ofrecen escondites y buenas vistas, pero el agua de las calles no se puede beber y nadie sabe qué espera en los sótanos.'],
  ['un glaciar lleno de cuevas de hielo', 'Un glaciar azul y blanco, cortado por grietas profundas y cuevas de hielo que brillan por dentro. La Cornucopia se alza sobre una plataforma helada en el centro. Hay agua de sobra, aunque congelada, y casi nada que comer: el frío será un enemigo más, y no descansa nunca.'],
  ['un pantano cubierto de niebla', 'Un pantano de aguas verdes y árboles retorcidos, bajo una niebla que nunca termina de irse. La Cornucopia asoma sobre un islote de barro. El terreno engaña: lo que parece suelo firme puede tragarse a cualquiera, y algo se mueve bajo el agua.'],
  ['unas montañas con desfiladeros y minas abandonadas', 'Montañas escarpadas unidas por puentes de cuerda, con entradas a minas abandonadas por todas partes. La Cornucopia está en un valle estrecho entre dos picos. Las minas dan refugio, pero el eco delata cada paso y las rocas no siempre aguantan el peso de nadie.']
];
const QUELLS_ES = ['la arena cambia por completo cada noche', 'no hay Cornucopia: cada tributo empieza con un único objeto al azar',
  'los tributos de un mismo distrito deben permanecer juntos el primer día'];
/* ediciones que ya cuenta la saga: nunca salen */
export const CANON = [10, 50, 74, 75];
/* de vez en cuando un tributo es familia de un protagonista de la saga; [desde, hasta] son las ediciones en que
   cuadra por edad. La frase sigue a "porque" y no dice si el tributo es chico o chica */
const LINAJES_ES = [
  [20, 40, 'sus padres son Coriolanus Snow y Lucy Gray Baird, y fue su primer bebé'],
  [20, 42, 'sus padres son Coriolanus Snow y Lucy Gray Baird'],
  [45, 72, 'sus abuelos son Coriolanus Snow y Lucy Gray Baird'],
  [15, 40, 'Sejanus Plinth, el chico del Capitolio que quiso ser del Distrito 2, era su tío'],
  [15, 40, 'Lucy Gray Baird, la cantante del Distrito 12 que desapareció tras ganar, es su tía'],
  [35, 70, 'su abuela es Mags, la legendaria vencedora del Distrito 4'],
  [55, 80, 'Haymitch Abernathy, el vencedor del Distrito 12, es su tío'],
  [64, 90, 'su padre es Haymitch Abernathy, el vencedor del Distrito 12, y fue su primer bebé'],
  [60, 99, 'su abuelo es Beetee, el genio del Distrito 3'],
  [80, 99, 'Peeta Mellark, el chico del pan, es su tío'],
  [82, 99, 'Gale Hawthorne es su tío'],
  [88, 99, 'sus padres son Finnick Odair y Annie Cresta, y fue su primer bebé'],
  [90, 99, 'su madre es Johanna Mason, la vencedora del Distrito 7'],
  [93, 99, 'sus padres son Katniss Everdeen y Peeta Mellark, y fue su primer bebé']
];

const ARENAS_EN = [
  ['a huge forest with a lake in the middle', 'A forest of towering pines surrounds a lake of dark water. The Cornucopia shines in a meadow by the shore, in plain sight. There is plenty of water and small game, but the trees are so dense that nobody sees who is coming, and at night the cold cuts like a knife.'],
  ['a desert of dunes and ancient ruins', 'Reddish dunes as far as the eye can see, dotted with stone columns from a forgotten city. The Cornucopia rests in a ruined square, the only place with shade. There is no water in sight: whoever finds it first will have the upper hand. By day it scorches; by night, it freezes.'],
  ['a tropical island surrounded by a sea nobody has ever crossed', 'An island of white beaches and thick jungle, surrounded by a sea that fades into the horizon. The Cornucopia sits on a sandbank that the tide covers and uncovers. There is fruit and fish, but fresh water is scarce and the jungle hides noises that belong to no known animal.'],
  ['an abandoned, half-flooded city', 'A ghost city of half-flooded streets and buildings that creak in the wind. The Cornucopia stands in the middle of a large square. The rooftops offer hiding places and good views, but the water in the streets is undrinkable and nobody knows what waits in the basements.'],
  ['a glacier full of ice caves', 'A blue and white glacier, cut by deep crevasses and ice caves that glow from within. The Cornucopia rises on a frozen platform in the center. There is plenty of water, though frozen, and almost nothing to eat: the cold will be one more enemy, and it never rests.'],
  ['a swamp covered in fog', 'A swamp of green water and twisted trees, under a fog that never quite lifts. The Cornucopia peeks out from a mud islet. The ground is deceptive: what looks like solid earth can swallow anyone, and something moves beneath the water.'],
  ['mountains with gorges and abandoned mines', "Steep mountains joined by rope bridges, with entrances to abandoned mines everywhere. The Cornucopia lies in a narrow valley between two peaks. The mines offer shelter, but the echo gives away every step and the rocks do not always hold anyone's weight."]
];
const QUELLS_EN = ['the arena changes completely every night', 'there is no Cornucopia: each tribute starts with a single random item',
  'tributes from the same district must stay together on the first day'];
/* en inglés la frase sigue a "because" */
const LINAJES_EN = [
  [20, 40, 'their parents are Coriolanus Snow and Lucy Gray Baird, and they were their first baby'],
  [20, 42, 'their parents are Coriolanus Snow and Lucy Gray Baird'],
  [45, 72, 'their grandparents are Coriolanus Snow and Lucy Gray Baird'],
  [15, 40, 'Sejanus Plinth, the Capitol boy who wanted to belong to District 2, was their uncle'],
  [15, 40, 'Lucy Gray Baird, the District 12 singer who vanished after winning, is their aunt'],
  [35, 70, 'their grandmother is Mags, the legendary victor from District 4'],
  [55, 80, 'Haymitch Abernathy, the victor from District 12, is their uncle'],
  [64, 90, 'their father is Haymitch Abernathy, the victor from District 12, and they were his first baby'],
  [60, 99, 'their grandfather is Beetee, the genius from District 3'],
  [80, 99, 'Peeta Mellark, the boy with the bread, is their uncle'],
  [82, 99, 'Gale Hawthorne is their uncle'],
  [88, 99, 'their parents are Finnick Odair and Annie Cresta, and they were their first baby'],
  [90, 99, 'their mother is Johanna Mason, the victor from District 7'],
  [93, 99, 'their parents are Katniss Everdeen and Peeta Mellark, and they were their first baby']
];

export const ARENAS = { es: ARENAS_ES, en: ARENAS_EN };
export const QUELLS = { es: QUELLS_ES, en: QUELLS_EN };
export const LINAJES = { es: LINAJES_ES, en: LINAJES_EN };
