import dadosInicias from '../../data/lutadores.json' with {type: 'json'};
import { buscarIndicePorId } from '../utils/helpers.js';

const lutadores = [...dadosInicias]
let proximo_id = Math.max(...lutadores.map((lutador)=> lutador.id))

export function listarLutadores(poderMin) {
     if (poderMin === undefined) {
      return lutadores
    }
    return lutadores.filter((lutador) => {
        return lutador.nivel_poder >= poderMin;
      });
}

export function buscarPorId(id) {
  const indice = buscarIndicePorId(id, lutadores);

  if (indice === -1) {
    return null;
  }

  return lutadores[indice];
}

export function criarLutador({nome, reino, nivel_poder}) {
    const novo = {
  id: ++proximo_id, 
  nome,
  reino,
  nivel_poder
};
  lutadores.push(novo)
  return novo;
}


