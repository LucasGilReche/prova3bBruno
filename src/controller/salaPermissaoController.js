import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as salaRepo from '../repository/salaRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();

endpoints.post('/sala/:sala/entrar', autenticador, async (req, resp) => {
  try {
    const salaId = Number(req.params.sala);
    const usuarioId = Number(req.user.id);

    await salaPermissaoRepo.inserirPermissao(salaId, usuarioId, false);

    resp.status(201).json({ msg: 'Solicitação enviada. Aguarde aprovação.' });
  } catch (err) {
    console.error('Erro ao solicitar entrada:', err);
    resp.status(500).json({ erro: 'Erro ao solicitar entrada na sala.' });
  }
});

endpoints.post('/sala/:sala/aprovar/:usuario', autenticador, async (req, resp) => {
  try {
    const salaId = Number(req.params.sala);
    const usuarioParaAprovar = Number(req.params.usuario);
    const usuarioLogadoId = Number(req.user.id);

    const sala = await salaRepo.buscarSalaPorId(salaId);
    if (!sala) return resp.status(404).json({ erro: 'Sala não encontrada.' });

    if (Number(sala.usuario_id) !== usuarioLogadoId) {
      return resp.status(403).json({ erro: 'Apenas o criador da sala pode aprovar usuários.' });
    }

    const resultado = await salaPermissaoRepo.aprovarPermissao(salaId, usuarioParaAprovar);
    if (resultado === 0) {
      return resp.status(400).json({ erro: 'Usuário não possui solicitação pendente.' });
    }

    resp.status(200).json({ msg: 'Usuário aprovado com sucesso!' });
  } catch (err) {
    console.error('Erro ao aprovar usuário:', err);
    resp.status(500).json({ erro: 'Erro ao aprovar usuário.' });
  }
});

export default endpoints;
