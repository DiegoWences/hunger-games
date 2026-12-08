/* Música de fondo, bajita y en bucle, desde la introducción hasta la cosecha */
export const BG_FILE = 'audio/hanging-tree.mp3';
export const BG_PHASES = ['intro', 'arena', 'reaping'];
export const BG_VOL = 0.15;

/* Música final; si no se puede reproducir, suena la pieza generada con estos acordes (notas MIDI) */
export const FINALE_FILE = 'audio/the-fallen.mp3';
export const FINALE_VOL = 0.4;
export const FINALE_CHORDS = [[38, 50, 57, 62, 65], [34, 46, 53, 58, 62], [41, 53, 57, 60, 65], [36, 48, 55, 60, 64],
                              [38, 50, 57, 62, 65], [31, 43, 50, 58, 62], [33, 45, 52, 57, 61], [38, 50, 57, 62, 69]];
