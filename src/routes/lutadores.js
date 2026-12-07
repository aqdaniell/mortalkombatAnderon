import {Router} from 'express';


const router = Router()







// Rota de campeão
router.get('/campeao',  (req, res) => {
  const campeao = lutadores.reduce((atual, lutador) => {
    return lutador.nivel_poder > atual.nivel_poder ? lutador : atual;
  });
  res.json(campeao);
});



//criar lutadores



//atualizar lutadores

router.put('/:id', (req,res) =>{
  const indice = buscarIndicePorId(req.params.id, lutadores);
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
  const indice = buscarIndicePorId(req.params.id, lutadores );
  if (indice === -1) {
    return res.status(404).json({ erro: 'Lutador não encontrado' });
  }
  const lutadorRemovido = lutadores.splice(indice, 1);
  res.json(lutadorRemovido[0]);
});

export default router; 