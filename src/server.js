import express from 'express';
import pacote from '../package.json' with { type: 'json' };
import { listarLutadores } from './lutadores.js';

const app = express();

app.get('/lutadores', async (req, res) => {
  try {
    const lutadores = await listarLutadores();
    res.json(lutadores);
  } catch (erro) {
    console.error(`Falha ${erro.message}`);
    res.status(500).json({ erro: 'Erro de Oém Undo' });
  }
});

app.listen(3000);
console.log(
  `${pacote.name} ${pacote.version} na porta 3000 - http://localhost:3000/lutadores`,
);
