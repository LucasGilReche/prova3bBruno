import { connection } from './connection.js';

export async function inserirMensagem(usuarioId, salaId, mensagem) {
  const comando = `
    INSERT INTO chat (usuario_id, sala_id, mensagem, criacao)
    VALUES (?, ?, ?, NOW())
  `;
  const [resultado] = await connection.query(comando, [usuarioId, salaId, mensagem]);
  return resultado.insertId;
}

export async function listarMensagensPorSala(salaId) {
  const comando = `
    SELECT chat.id,
           chat.usuario_id,
           usuario.nome,
           chat.mensagem,
           chat.criacao
      FROM chat
      INNER JOIN usuario ON chat.usuario_id = usuario.id
     WHERE chat.sala_id = ?
     ORDER BY chat.criacao ASC
  `;
  const [linhas] = await connection.query(comando, [salaId]);
  return linhas;
}
