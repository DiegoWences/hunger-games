import { FEM, MASC } from './constants/names.js';

/* 'chica', 'chico' o '' según el nombre de pila (ver constants/names.js) */
export function genero(n) {
  const w = String(n).trim().split(/\s+/)[0].toLowerCase(), plain = w.normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (FEM.has(w) || FEM.has(plain)) return 'chica';
  if (MASC.has(plain)) return 'chico';
  if (/a$/.test(plain)) return 'chica';
  if (/[oe]$|[bcdfgjklmnrstvxz]$/.test(plain)) return 'chico';
  return '';
}
