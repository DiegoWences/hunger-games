/* Introducción: arenas posibles, reglas de Vasallaje (cada 25 ediciones), ediciones de la saga y parentescos */
export const ARENAS = [
  ['un bosque inmenso con un lago en el centro', 'Un bosque de pinos altísimos rodea un lago de agua oscura. La Cornucopia brilla en una pradera junto a la orilla, a la vista de todos. Hay agua de sobra y caza pequeña, pero los árboles son tan densos que nadie ve a quien se acerca, y de noche hace un frío que corta.'],
  ['un desierto de dunas y ruinas antiguas', 'Dunas rojizas hasta donde alcanza la vista, salpicadas de columnas de piedra de una ciudad olvidada. La Cornucopia descansa en una plaza en ruinas, el único lugar con sombra. No hay agua a la vista: quien la encuentre primero tendrá ventaja. De día abrasa; de noche, hiela.'],
  ['una isla tropical rodeada de un mar que nadie ha cruzado', 'Una isla de playas blancas y selva espesa, rodeada de un mar que se pierde en el horizonte. La Cornucopia está en un banco de arena que la marea cubre y descubre. Hay fruta y pesca, pero el agua dulce escasea y la selva esconde ruidos que no son de ningún animal conocido.'],
  ['una ciudad abandonada y medio inundada', 'Una ciudad fantasma de calles medio inundadas y edificios que crujen con el viento. La Cornucopia está en el centro de una gran plaza. Los tejados ofrecen escondites y buenas vistas, pero el agua de las calles no se puede beber y nadie sabe qué espera en los sótanos.'],
  ['un glaciar lleno de cuevas de hielo', 'Un glaciar azul y blanco, cortado por grietas profundas y cuevas de hielo que brillan por dentro. La Cornucopia se alza sobre una plataforma helada en el centro. Hay agua de sobra, aunque congelada, y casi nada que comer: el frío será un enemigo más, y no descansa nunca.'],
  ['un pantano cubierto de niebla', 'Un pantano de aguas verdes y árboles retorcidos, bajo una niebla que nunca termina de irse. La Cornucopia asoma sobre un islote de barro. El terreno engaña: lo que parece suelo firme puede tragarse a cualquiera, y algo se mueve bajo el agua.'],
  ['unas montañas con desfiladeros y minas abandonadas', 'Montañas escarpadas unidas por puentes de cuerda, con entradas a minas abandonadas por todas partes. La Cornucopia está en un valle estrecho entre dos picos. Las minas dan refugio, pero el eco delata cada paso y las rocas no siempre aguantan el peso de nadie.']
];
export const QUELLS = ['la arena cambia por completo cada noche', 'no hay Cornucopia: cada tributo empieza con un único objeto al azar',
  'los tributos de un mismo distrito deben permanecer juntos el primer día'];
/* ediciones que ya cuenta la saga: nunca salen */
export const CANON = [10, 50, 74, 75];
/* de vez en cuando un tributo es familia de un protagonista de la saga; [desde, hasta] son las ediciones en que
   cuadra por edad. La frase sigue a "porque" y no dice si el tributo es chico o chica */
export const LINAJES = [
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
