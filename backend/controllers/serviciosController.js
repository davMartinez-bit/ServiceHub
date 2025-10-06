const Servicio = require('../models/Servicio');

function ok(res, data, message = 'Operación exitosa') {
  return res.json({ success: true, data, message });
}
function fail(res, error = 'Error interno', code = 500) {
  return res.status(code).json({ success: false, error, code });
}

async function listServicios(req, res) {
  try {
    const { categoria, disponibilidad, limit, offset } = req.query;
    const data = await Servicio.getServicios({ categoria, disponibilidad, limit, offset });
    return ok(res, data, 'Servicios listados exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

async function getServicio(req, res) {
  try {
    const { id } = req.params;
    const data = await Servicio.getServicioById(id);
    if (!data) return fail(res, 'Servicio no encontrado', 404);
    return ok(res, data, 'Servicio obtenido exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

async function listCategorias(_req, res) {
  try {
    const data = await Servicio.getCategorias();
    return ok(res, data, 'Categorías listadas exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

async function getPedidosDeServicio(req, res) {
  try {
    const { id } = req.params;
    const { limit, offset } = req.query;
    const data = await Servicio.getPedidosByServicioId(id, { limit, offset });
    return ok(res, data, 'Pedidos del servicio obtenidos exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

module.exports = { listServicios, getServicio, listCategorias, getPedidosDeServicio };

