const { query } = require('../db/config');

async function getPedidos({ estado, limit, offset }) {
  const params = [];
  let sql = `SELECT p.id, p.fecha_pedido, p.estado, p.detalles,
                    c.id AS cliente_id, c.nombre AS cliente_nombre,
                    s.id AS servicio_id, s.titulo AS servicio_titulo
             FROM pedidos p
             JOIN usuarios c ON c.id = p.cliente_id
             JOIN servicios s ON s.id = p.servicio_id`;
  if (estado) {
    sql += ` WHERE p.estado = ?`;
    params.push(estado);
  }
  sql += ` ORDER BY p.id DESC`;
  if (limit) {
    sql += ` LIMIT ?`;
    params.push(Number(limit));
  }
  if (offset) {
    sql += ` OFFSET ?`;
    params.push(Number(offset));
  }
  return await query(sql, params);
}

async function getPedidoById(id) {
  const rows = await query(
    `SELECT p.id, p.fecha_pedido, p.estado, p.detalles,
            c.id AS cliente_id, c.nombre AS cliente_nombre,
            s.id AS servicio_id, s.titulo AS servicio_titulo
     FROM pedidos p
     JOIN usuarios c ON c.id = p.cliente_id
     JOIN servicios s ON s.id = p.servicio_id
     WHERE p.id = ?`,
    [id]
  );
  return rows[0] || null;
}

async function getPedidosByClienteId(clienteId, { limit, offset }) {
  const params = [clienteId];
  let sql = `SELECT p.id, p.fecha_pedido, p.estado, p.detalles,
                    s.id AS servicio_id, s.titulo AS servicio_titulo
             FROM pedidos p
             JOIN servicios s ON s.id = p.servicio_id
             WHERE p.cliente_id = ?
             ORDER BY p.id DESC`;
  if (limit) {
    sql += ` LIMIT ?`;
    params.push(Number(limit));
  }
  if (offset) {
    sql += ` OFFSET ?`;
    params.push(Number(offset));
  }
  return await query(sql, params);
}

module.exports = { getPedidos, getPedidoById, getPedidosByClienteId };

