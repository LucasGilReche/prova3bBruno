import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as chatRepo from '../repository/chatRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();

endpoints.post('/chat/:sala', autenticador, async (req, resp) => {
  try {
    const salaId = Number(req.params.sala);
    if (!salaId || isNaN(salaId)) {
      return resp.status(400).json({ erro: 'ID da sala inválido.' });
    }

    const usuarioId = req.user.id;
    const { mensagem } = req.body;

    if (!mensagem || mensagem.trim() === '') {
      return resp.status(400).json({ erro: 'Mensagem não pode ser vazia.' });
    }

    console.log('IDs:', { salaId, usuarioId });
    console.log('Mensagem recebida:', mensagem);

    const permissao = await salaPermissaoRepo.verificarPermissaoSala(salaId, usuarioId);
    console.log('Permissão encontrada:', permissao);

    if (!permissao || !permissao.aprovado) {
      return resp.status(403).json({ erro: 'Você não tem permissão para enviar mensagens nesta sala.' });
    }

    const msgId = await chatRepo.inserirMensagem(usuarioId, salaId, mensagem);
    console.log('Mensagem inserida com ID:', msgId);

    resp.status(201).json({ id: msgId, mensagem });
  } catch (err) {
    console.error('Erro detalhado ao enviar mensagem:', err);
    resp.status(500).json({ erro: 'Erro ao enviar mensagem.' });
  }
});

 endpoints.get('/chat/:sala', autenticador, async (req, resp) => {
  try {
    const salaId = Number(req.params.sala);
    if (!salaId || isNaN(salaId)) {
      return resp.status(400).json({ erro: 'ID da sala inválido.' });
    }

    const usuarioId = req.user.id;

    const permissao = await salaPermissaoRepo.verificarPermissaoSala(salaId, usuarioId);
    if (!permissao || !permissao.aprovado) {
      return resp.status(403).json({ erro: 'Você não tem permissão para ver mensagens nesta sala.' });
    }

    const mensagens = await chatRepo.listarMensagensPorSala(salaId);
    resp.status(200).json(mensagens);
  } catch (err) {
    console.error('Erro ao listar mensagens:', err);
    resp.status(500).json({ erro: 'Erro ao listar mensagens.' });
  }
});

export default endpoints;
