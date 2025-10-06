const Usuario = require('../models/Usuario');

function ok(res, data, message = 'Operación exitosa') {
  return res.json({ success: true, data, message });
}
function fail(res, error = 'Error interno', code = 500) {
  return res.status(code).json({ success: false, error, code });
}

async function listUsuarios(req, res) {
  try {
    const { rol, limit, offset } = req.query;
    if (rol && !['cliente', 'proveedor', 'admin'].includes(rol)) {
      return fail(res, 'Rol inválido', 400);
    }
    const data = await Usuario.getUsuarios({ rol, limit, offset });
    return ok(res, data, 'Usuarios listados exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

async function getUsuario(req, res) {
  try {
    const { id } = req.params;
    const data = await Usuario.getUsuarioById(id);
    if (!data) return fail(res, 'Usuario no encontrado', 404);
    return ok(res, data, 'Usuario obtenido exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

async function getServiciosDeProveedor(req, res) {
  try {
    const { id } = req.params;
    const { limit, offset } = req.query;
    const data = await Usuario.getServiciosByProveedorId(id, { limit, offset });
    return ok(res, data, 'Servicios del proveedor obtenidos exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

module.exports = { listUsuarios, getUsuario, getServiciosDeProveedor };

