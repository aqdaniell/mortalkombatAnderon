export function camposAusentes(dados, obrigatorios){
  return obrigatorios.filter((campo) => !dados[campo])
}

export function buscarIndicePorId(id, lista){
  return lista.findIndex((lutador)=> lutador.id === Number(id))
}


