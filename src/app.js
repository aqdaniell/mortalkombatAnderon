import express from 'express';
import pacote from '../package.json' with { type: 'json' };
import lutadoresRouter from './routes/lutadoresRoute.js'

const app = express();

app.use(express.json());

// Home Page
app.get('/', (req, res) => {
  res.send(`Nossa Home Page: ${pacote.name} ${pacote.version}`);
});

app.use('/lutadores', lutadoresRouter)

export default app;