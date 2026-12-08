/* Los 12 distritos (en español y en inglés): oficio y lo que eso significa en la arena. Los profesionales son el 1, el 2 y el 4. */
const DISTRICTS_ES = {
  1: ['Lujo', 'profesional: entrenado desde pequeño con espadas y cuchillos, arrogante, atrae a muchos patrocinadores'],
  2: ['Cantería', 'profesional: el más fuerte, lanzas y espadas, brutal cuerpo a cuerpo, se cree invencible'],
  3: ['Tecnología', 'ingenioso con trampas, cables y explosivos; flojo cuerpo a cuerpo'],
  4: ['Pesca', 'profesional: tridentes y redes, nada como nadie, sabe hacer anzuelos'],
  5: ['Energía', 'astuto y sigiloso, evita las peleas, roba sin ser visto, entiende de venenos'],
  6: ['Transporte', 'rápido y resistente corriendo, se orienta bien; torpe con las armas'],
  7: ['Madera', 'maneja el hacha y trepa árboles; fuerte y paciente'],
  8: ['Textil', 'camuflaje, redes y refugios; sabe coser heridas'],
  9: ['Grano', 'usa la hoz, aguanta el hambre, sabe recolectar'],
  10: ['Ganadería', 'se entiende con los animales, cuchillos de carnicero, mucho aguante'],
  11: ['Agricultura', 'conoce las plantas comestibles y las venenosas, trepa y se mueve sin ser visto'],
  12: ['Minería', 'pobre y subestimado; caza con arco, resiste el hambre y el frío']
};
const DISTRICTS_EN = {
  1: ['Luxury', 'career: trained since childhood with swords and knives, arrogant, attracts lots of sponsors'],
  2: ['Masonry', 'career: the strongest, spears and swords, brutal in close combat, believes they are invincible'],
  3: ['Technology', 'clever with traps, wires and explosives; weak in close combat'],
  4: ['Fishing', 'career: tridents and nets, swims like nobody else, can make fishhooks'],
  5: ['Power', 'cunning and stealthy, avoids fights, steals unseen, knows about poisons'],
  6: ['Transportation', 'fast and tireless runner, good sense of direction; clumsy with weapons'],
  7: ['Lumber', 'handles an axe and climbs trees; strong and patient'],
  8: ['Textiles', 'camouflage, nets and shelters; can stitch wounds'],
  9: ['Grain', 'uses a sickle, endures hunger, knows how to forage'],
  10: ['Livestock', 'good with animals, butcher knives, lots of stamina'],
  11: ['Agriculture', 'knows edible and poisonous plants, climbs and moves unseen'],
  12: ['Mining', 'poor and underestimated; hunts with a bow, endures hunger and cold']
};
export const DISTRICTS = { es: DISTRICTS_ES, en: DISTRICTS_EN };
export const CAREER = new Set([1, 2, 4]);
