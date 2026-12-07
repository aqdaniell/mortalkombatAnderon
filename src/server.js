import pacote from '../package.json' with { type: 'json' };
import app from './app.js';

const PORTA = 3000;

app.listen(
  PORTA,
  console.log(
    `API ${pacote.name}, versão ${pacote.version} rodando em - http://localhost:${PORTA}`,
  ),
);
