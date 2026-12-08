/* Estado compartido entre módulos, y lo que se guarda en el navegador */
export const S = {
  names: [],          // tributos de la preparación
  genders: {},        // género elegido a mano: { nombre: 'chico' | 'chica' }
  game: null,         // partida en curso
  sample: null,       // IA de claude.ai (window.claude): recibe el prompt ya montado
  servidorIA: false,  // IA a través del servidor (server/story.js monta el prompt)
  tts: null,          // voces de Claude (claude.ai)
  az: null,           // lista de voces de Azure (servidor local)
  annTok: 0,          // se incrementa para cancelar la locución en curso
  opts: { voice: true, boom: true, auto: false, music: true },
};
try { S.names = JSON.parse(localStorage.getItem('arena-names') || '[]'); } catch (e) {}
try { S.genders = JSON.parse(localStorage.getItem('arena-genders') || '{}') || {}; } catch (e) {}
try { Object.assign(S.opts, JSON.parse(localStorage.getItem('arena-opts') || '{}')); } catch (e) {}

export const saveNames = () => { try { localStorage.setItem('arena-names', JSON.stringify(S.names)); } catch (e) {} };
export const saveGenders = () => { try { localStorage.setItem('arena-genders', JSON.stringify(S.genders)); } catch (e) {} };
export const saveOpts = () => { try { localStorage.setItem('arena-opts', JSON.stringify(S.opts)); } catch (e) {} };
