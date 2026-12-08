/* Voces de Claude (claude.ai): el narrador usa la elegida y los personajes las demás */
export const CLAUDE_VOICES = ['buttery', 'airy', 'glassy', 'rounded'];
export const CLAUDE_VOZ_DEFECTO = 'buttery';

/* Por idioma de la página:
   - idioma: el que se pide a las voces de Claude y del navegador
   - narrador: voz de Azure por defecto del narrador
   - chico / chica: voces de Azure de reserva para los diálogos si la lista de Azure no tiene de ese género
   - navegador / navegadorDefecto: qué voces del navegador valen y cuál se elige de primeras */
export const VOCES = {
  es: {
    idioma: 'es-ES', narrador: 'es-ES-DarioNeural',
    chico: ['es-ES-AlvaroNeural', 'es-ES-SaulNeural'], chica: ['es-ES-ElviraNeural', 'es-ES-VeraNeural'],
    navegador: /^es/i, navegadorDefecto: /^es(-|_)ES/i,
    prueba: 'Bienvenidos a los Juegos del Hambre. Y que la suerte esté siempre de vuestra parte.',
  },
  en: {
    idioma: 'en-US', narrador: 'en-US-ChristopherNeural',
    chico: ['en-US-GuyNeural', 'en-US-DavisNeural'], chica: ['en-US-JennyNeural', 'en-US-AriaNeural'],
    navegador: /^en/i, navegadorDefecto: /^en(-|_)US/i,
    prueba: 'Welcome to the Hunger Games. And may the odds be ever in your favor.',
  },
};
