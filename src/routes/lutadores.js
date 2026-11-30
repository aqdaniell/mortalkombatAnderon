import {Router} from 'express';
import dadosInicias from '../../data/lutadores.json' with {type: 'json'}

const router = Router()

//Armazenamento Temporario
export const lutadores = [...dadosInicias]

const obrigatorios = ['nome', 'reino', 'nivel_poder']

function camposAusentes(dados){
  return obrigatorios.filter((campo) => !dados[campo])
}



function buscarIndice(id){
  return lutadores.findIndex((lutador)=> lutador.id === Number(id))
}

let proximo_id = Math.max(...lutadores.map((lutador)=> lutador.id))

// Rota lutadores
router.get('/lutadores',  (req, res) => {
  try {

    const { poderMin } = req.query;

    if (poderMin === undefined) {
      return res.json(lutadores);
    }

    const minimo = Number(poderMin);
    res.json(
      lutadores.filter((lutador) => {
        return lutador.nivel_poder >= minimo;
      }),
    );
  } catch (erro) {
    console.error(`Falha ${erro.message}`);
    res.status(500).json({ erro: 'Erro de Oém Undo' });
  }
});

// Rota de campeão
router.get('/campeao',  (req, res) => {
  const campeao = lutadores.reduce((atual, lutador) => {
    return lutador.nivel_poder > atual.nivel_poder ? lutador : atual;
  });
  res.json(campeao);
});

router.get('/:id', (req, res) => {
  const indice = buscarIndice(req.params.id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Lutador não encontrado' });
  }

  res.json(lutadores[indice]);
});

//criar lutadores

router.post('/', (req,res) =>{
 const ausentes = camposAusentes(req.body);

 if(ausentes.length > 0){
  return res.status(400).json({erro: `Campos obrigatórios ausentes: ${ausentes.join(', ')}`})
 }
 
  const {nome, reino, nivel_poder} = req.body
  const novo = {
  id: ++proximo_id,
  nome,
  reino,
  nivel_poder
};
  lutadores.push(novo)
  res.status(201).json(novo)
})

//atualizar lutadores

router.put('/:id', (req,res) =>{
  const indice = buscarIndice(req.params.id);
  if (indice === -1) {
    return res.status(404).json({ erro: 'Lutador não encontrado' });
  }
  const {nome, reino, nivel_poder} = req.body;
  lutadores[indice] = {
    ...lutadores[indice],
    nome,
    reino,
    nivel_poder
  };
  res.json(lutadores[indice]);
});

router.delete('/:id', (req,res) =>{
  const indice = buscarIndice(req.params.id);
  if (indice === -1) {
    return res.status(404).json({ erro: 'Lutador não encontrado' });
  }
  const lutadorRemovido = lutadores.splice(indice, 1);
  res.json(lutadorRemovido[0]);
});

export default router; 