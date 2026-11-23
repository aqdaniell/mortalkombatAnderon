import { readFile } from 'node:fs/promises';
import path from 'node:path';

const ARQUIVO = path.join(import.meta.dirname, '..', 'data', 'lutadores.json');

export async function listarLutadores() {
  const texto = await readFile(ARQUIVO, 'utf8');
  return JSON.parse(texto);
}
