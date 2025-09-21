import { connection } from './connection.js';

export async function inserirPermissao(salaId, usuarioId, aprovado) {
  const comando = `
    INSERT INTO salaPermissao (sala_id, usuario_id, aprovado)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE aprovado = ?
  `;
  const [resultado] = await connection.query(comando, [salaId, usuarioId, aprovado, aprovado]);
  return resultado.insertId;
}

export async function aprovarPermissao(salaId, usuarioId) {
  const comando = `
    UPDATE salaPermissao
       SET aprovado = TRUE
     WHERE sala_id = ? AND usuario_id = ?
  `;
  const [resultado] = await connection.query(comando, [salaId, usuarioId]);
  return resultado.affectedRows;
}

export async function verificarPermissaoSala(salaId, usuarioId) {
  const comando = `
    SELECT aprovado
      FROM salaPermissao
     WHERE sala_id = ? AND usuario_id = ?
  `;
  const [linhas] = await connection.query(comando, [salaId, usuarioId]);
  return linhas[0];
}
