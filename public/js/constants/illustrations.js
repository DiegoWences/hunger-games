/* ilustraciones por tipo de evento (viewBox 120×120). Clases: a = trazo fuego, f = relleno fuego, d = atenuado */
export const ART = {
  provisiones: '<path d="M38 44c0-12 10-20 22-20s22 8 22 20v52a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z"/><path d="M50 24v-6h20v6"/><path d="M38 54h44"/><rect x="48" y="68" width="24" height="18" rx="3"/><path d="M38 62h-8v22h8M82 62h8v22h-8"/><path class="a" d="M60 54v9"/>',
  alianza: '<circle cx="38" cy="34" r="10"/><circle cx="82" cy="34" r="10"/><path d="M38 46v32M82 46v32M38 78l-8 22M38 78l8 22M82 78l-8 22M82 78l8 22M38 56l22 12 22-12M38 56l-12 16M82 56l12 16"/><path class="a" d="M60 14l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
  trampa: '<ellipse cx="60" cy="92" rx="42" ry="8"/><path d="M22 88C18 66 28 50 46 44M98 88c4-22-6-38-24-44"/><circle cx="60" cy="86" r="8"/><path class="a" d="M26 74l9 1M29 61l8 4M38 51l6 6M94 74l-9 1M91 61l-8 4M82 51l-6 6"/><path d="M102 92h10"/>',
  emboscada: '<path d="M10 102h100"/><path d="M20 100c-10-14 0-32 14-30 0-16 18-24 28-14 8-12 30-8 32 8 14 0 22 20 10 36z"/><ellipse cx="50" cy="76" rx="7" ry="5"/><ellipse cx="72" cy="76" rx="7" ry="5"/><circle class="f" cx="52" cy="76" r="2.6"/><circle class="f" cx="74" cy="76" r="2.6"/>',
  duelo: '<path d="M26 26l56 56M72 90l18-18M86 86l9 9M94 26L38 82M48 90L30 72M34 86l-9 9"/><circle cx="98" cy="98" r="4"/><circle cx="22" cy="98" r="4"/><path class="a" d="M60 44V32M48 48l-7-7M72 48l7-7"/>',
  niebla: '<path class="d" d="M28 30L12 74h32zM28 74v20M92 22L72 74h40zM92 74v20"/><path d="M8 56c10-6 20 6 30 0s20 6 30 0 20 6 30 0 10-3 14-2"/><path d="M14 76c10-6 20 6 30 0s20 6 30 0 20 6 30 0"/><path d="M6 96c10-6 20 6 30 0s20 6 30 0 20 6 30 0 10-3 18-2"/>',
  agua: '<path d="M6 82c12-8 22 8 34 0s22 8 34 0 22 8 40 0"/><path d="M6 100c12-8 22 8 34 0s22 8 34 0 22 8 40 0"/><path d="M42 52c10-14 32-14 40 0-8 14-30 14-40 0z"/><path d="M42 52L30 42v20z"/><circle class="f" cx="72" cy="49" r="2.6"/><path class="a" d="M88 38l6-6M92 50h8M86 64l6 5"/>',
  caida: '<path d="M4 34h46l4 12-6 12 8 14-6 14 4 24"/><path d="M80 44l8-4 6 6-4 8h-8z"/><path d="M94 74l6-2 4 5-3 6-6-1z"/><path class="a" d="M74 26v8M102 58v8M88 62v8"/><path d="M64 110h52"/>',
  refugio: '<path d="M60 28L14 98h92z"/><path d="M48 98l12-34 12 34"/><path d="M4 98h112"/><path class="a" d="M60 28V12l13 5-13 5"/>',
  patrocinador: '<path d="M20 50a40 32 0 0 1 80 0"/><path d="M20 50c7-6 13-6 20 0 7-6 13-6 20 0 7-6 13-6 20 0 7-6 13-6 20 0"/><path d="M20 50l30 36M100 50L70 86M60 50v36"/><rect x="46" y="86" width="28" height="22" rx="2"/><path class="a" d="M60 86v22M46 97h28"/>',
  robo: '<path d="M34 100c-10-20 4-38 14-44l-6-12h32l-6 12c10 6 24 24 14 44z"/><path d="M48 56h24"/><ellipse class="a" cx="100" cy="86" rx="4" ry="6"/><ellipse class="a" cx="108" cy="66" rx="4" ry="6"/><ellipse class="a" cx="98" cy="46" rx="4" ry="6"/>',
  descanso: '<path class="a" d="M92 14a17 17 0 1 0 14 28 15 15 0 0 1-14-28z"/><path d="M40 102V68"/><circle cx="40" cy="48" r="22"/><path d="M66 70h11l-11 11h11M80 52h8l-8 8h8"/><path d="M8 102h104"/>',
  fuego: '<path d="M26 102l68-18M26 84l68 18"/><path class="a" d="M60 86c-16-6-18-24-6-38 0 10 6 12 8 6 4-10 0-20-6-28 18 6 26 28 18 46-2 8-8 12-14 14z"/><path class="a" d="M60 80c-6-4-6-12 0-18 4 6 6 12 0 18z"/><path class="a" d="M84 30v5M38 38v5"/>',
  victoria: '<path d="M54 102C30 94 20 68 28 40M66 102c24-8 34-34 26-62"/><ellipse cx="22" cy="48" rx="5" ry="11" transform="rotate(-20 22 48)"/><ellipse cx="18" cy="68" rx="5" ry="11" transform="rotate(-55 18 68)"/><ellipse cx="28" cy="86" rx="5" ry="11" transform="rotate(-75 28 86)"/><ellipse cx="98" cy="48" rx="5" ry="11" transform="rotate(20 98 48)"/><ellipse cx="102" cy="68" rx="5" ry="11" transform="rotate(55 102 68)"/><ellipse cx="92" cy="86" rx="5" ry="11" transform="rotate(75 92 86)"/><path class="a" d="M60 38l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z"/>',
  muto: '<path d="M26 22l20 26h28l20-26 4 40c0 24-18 44-38 44S22 86 22 62z"/><path class="a" d="M38 60l12 5M82 60l-12 5"/><path d="M50 80h20l-10 10z"/><path d="M50 96l3 9 4-8M70 96l-3 9-4-8"/><path d="M30 34l10 12M90 34L80 46"/>',
  rayo: '<path d="M28 58c-12 0-18-16-6-22 0-14 18-20 28-10 6-12 30-10 32 6 14 0 18 24 0 26z"/><path class="a" d="M62 62l-12 24h14l-10 26 28-36H66l10-14z"/><path d="M30 72l-6 12M96 72l-6 12M40 88l-4 8"/>',
  arena: '<path d="M14 30c26 4 50 6 74 6M14 30c16 30 42 56 74 58"/><ellipse cx="88" cy="62" rx="13" ry="26"/><path d="M40 36c6 14 10 28 8 42M62 36c6 16 8 32 4 48"/><circle class="a" cx="106" cy="98" r="6"/><rect class="a" x="80" y="94" width="14" height="12" rx="2"/>'
};
/* si la IA no da tipo (o no hay IA), se deduce del texto; el orden importa */
/* palabras que eligen la ilustración de un evento, en español y en inglés */
export const TIPO_RE = [
  ['victoria', /victoria|último en pie|vencedor|corona|victory|last one standing|victor|crown/i], ['patrocinador', /patrocinador|paracaídas|regalo del cielo|sponsor|parachute|gift from the sky/i],
  ['muto', /muto|lobo|víspula|enjambre|monos|bestia|criatura|mutt|wolf|wolves|tracker jacker|swarm|monkeys|beast|creature/i], ['rayo', /rayo|tormenta|relámpago|lightning|storm|thunder/i],
  ['trampa', /trampa|cepo|lazo|red\b|trap|snare|noose|net/i], ['emboscada', /emboscada|acecha|traiciona|rompe la promesa|camufla|\bsorprende\b|escondid|agazapad|ambush|lurk|betray|breaks the promise|camouflag|by surprise|hidden|crouch/i],
  ['duelo', /duelo|lucha|pelea|combate|espada|enfrenta|lanza|flecha|arco|tridente|hacha|hoz|cuchillo|duel|fight|combat|sword|faces off|spear|arrow|bow|trident|axe|sickle|knife/i], ['niebla', /niebla|bruma|fog|mist/i],
  ['caida', /barranco|precipicio|acantilado|resbala|cae por|ravine|cliff|precipice|slips|falls into/i], ['fuego', /fuego|hoguera|incendio|llamas|quema|fire|bonfire|blaze|flames|burn/i],
  ['robo', /roba|robo|hurta|birla|saquea|steal|stole|theft|loot/i], ['provisiones', /mochila|provisiones|comida|galletas|bocadillo|botiquín|suministro|fruta|bayas|trigo|festín|backpack|supplies|food|crackers|sandwich|first-aid|fruit|berries|wheat|feast/i], ['agua', /río|agua|lago|pesca|nada|arroyo|river|water|lake|fish|swim|stream/i],
  ['refugio', /refugio|cabaña|tienda|cueva|construye|shelter|hut|tent|cave|builds/i], ['descanso', /duerme|dormid|sueño|descansa|vigila|noche|sleep|asleep|rest|keeps? watch|night/i],
  ['alianza', /alianza|alía|aliad|pacto|equipo|juntos|alliance|allies|ally|pact|team|together/i]
];
