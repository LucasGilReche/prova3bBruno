import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaRepo from '../repository/salaRepository.js';
import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();

endpoints.post('/sala', autenticador, async (req, resp) => {
  try {
    const { nome } = req.body;
    const usuarioId = req.user.id;

    if (!nome) {
      return resp.status(400).json({ erro: 'O nome da sala é obrigatório.' });
    }

    const salaId = await salaRepo.inserirSala(nome, usuarioId);

    await salaPermissaoRepo.inserirPermissao(salaId, usuarioId, true);

    resp.status(201).json({
      id: salaId,
      nome,
      criador_id: usuarioId,
    });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ erro: 'Erro ao criar sala.' });
  }
});

export default endpoints;
