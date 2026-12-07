import * as service from '../services/lutadoresService.js'
import { camposAusentes } from '../utils/helpers.js'

const obrigatorios = ['nome', 'reino', 'nivel_poder']

export function listar(req,res){
    const { poderMin } = req.query;
    const minimo = poderMin === undefined ? undefined : Number(poderMin);
    res.json(service.listarLutadores(minimo));
}

//Buscar ID

export function buscar(req,res){
    const lutador = service.buscarPorId(req.params.id);

    if (!lutador){
        return res.status(404).json({ erro: 'Lutador não encontrado' });
    }

    res.json(lutador);
}

//criar lutadores
export function criar(req,res){
    const ausentes = camposAusentes(req.body, obrigatorios);

    if (ausentes.length > 0) {
        return res.status(400).json({ erro: `Campos obrigatórios ausentes: ${ausentes.join(', ')}` });
    }
    
    const novo = service.criarLutador(req.body);
    res.status(201).json(novo)
}