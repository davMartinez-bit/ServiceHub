const { query } = require('../db/config');

async function getServicios({ categoria, disponibilidad, limit, offset }) {
  const conditions = [];
  const params = [];

  if (categoria) {
    conditions.push('s.categoria = ?');
    params.push(categoria);
  }
  if (typeof disponibilidad !== 'undefined') {
    conditions.push('s.disponibilidad = ?');
    params.push(disponibilidad === 'true' || disponibilidad === true);
  }

  let sql = `SELECT s.id, s.titulo, s.descripcion, s.categoria, s.precio, s.disponibilidad, s.fecha_creacion,
                    u.id AS proveedor_id, u.nombre AS proveedor_nombre, u.telefono AS proveedor_telefono
             FROM servicios s
             JOIN usuarios u ON u.id = s.proveedor_id`;
  if (conditions.length) {
    sql += ` WHERE ` + conditions.join(' AND ');
  }
  sql += ` ORDER BY s.id DESC`;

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

async function getServicioById(id) {
  const rows = await query(
    `SELECT s.id, s.titulo, s.descripcion, s.categoria, s.precio, s.disponibilidad, s.fecha_creacion,
            u.id AS proveedor_id, u.nombre AS proveedor_nombre, u.telefono AS proveedor_telefono
     FROM servicios s
     JOIN usuarios u ON u.id = s.proveedor_id
     WHERE s.id = ?`,
    [id]
  );
  return rows[0] || null;
}

async function getCategorias() {
  const rows = await query(`SELECT DISTINCT categoria FROM servicios WHERE categoria IS NOT NULL AND categoria <> '' ORDER BY categoria ASC`);
  return rows.map(r => r.categoria);
}

async function getPedidosByServicioId(servicioId, { limit, offset }) {
  const params = [servicioId];
  let sql = `SELECT p.id, p.fecha_pedido, p.estado, p.detalles,
                    u.id AS cliente_id, u.nombre AS cliente_nombre, u.email AS cliente_email
             FROM pedidos p
             JOIN usuarios u ON u.id = p.cliente_id
             WHERE p.servicio_id = ?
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

module.exports = { getServicios, getServicioById, getCategorias, getPedidosByServicioId };

