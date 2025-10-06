const { query } = require('../db/config');

async function getUsuarios({ rol, limit, offset }) {
  const params = [];
  let sql = `SELECT id, nombre, email, telefono, rol, fecha_registro FROM usuarios`;
  if (rol) {
    sql += ` WHERE rol = ?`;
    params.push(rol);
  }
  sql += ` ORDER BY id DESC`;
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

async function getUsuarioById(id) {
  const rows = await query(
    `SELECT id, nombre, email, telefono, rol, fecha_registro FROM usuarios WHERE id = ?`,
    [id]
  );
  return rows[0] || null;
}

async function getServiciosByProveedorId(proveedorId, { limit, offset }) {
  const params = [proveedorId];
  let sql = `SELECT s.id, s.titulo, s.descripcion, s.categoria, s.precio, s.disponibilidad, s.fecha_creacion
             FROM servicios s
             WHERE s.proveedor_id = ?
             ORDER BY s.id DESC`;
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

module.exports = { getUsuarios, getUsuarioById, getServiciosByProveedorId };

