import express from 'express'
import chatController from './controller/chatController.js'
import salaController from './controller/salaController.js'
import salaPermissaoController from './controller/salaPermissaoController.js'
import usuarioController from './controller/usuarioController.js'

export function adicionarRotas(api) {
  api.use(usuarioController);
  api.use(salaController);
  api.use(salaPermissaoController);
  api.use(chatController);
  api.use('/public/storage', express.static('public/storage'));
}



