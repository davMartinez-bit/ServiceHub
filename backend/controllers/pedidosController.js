const Pedido = require('../models/Pedido');
const Servicio = require('../models/Servicio');

function ok(res, data, message = 'Operación exitosa') {
  return res.json({ success: true, data, message });
}
function fail(res, error = 'Error interno', code = 500) {
  return res.status(code).json({ success: false, error, code });
}

async function listPedidos(req, res) {
  try {
    const { estado, limit, offset } = req.query;
    if (estado && !['pendiente', 'confirmado', 'completado', 'cancelado'].includes(estado)) {
      return fail(res, 'Estado inválido', 400);
    }
    const data = await Pedido.getPedidos({ estado, limit, offset });
    return ok(res, data, 'Pedidos listados exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

async function getPedido(req, res) {
  try {
    const { id } = req.params;
    const data = await Pedido.getPedidoById(id);
    if (!data) return fail(res, 'Pedido no encontrado', 404);
    return ok(res, data, 'Pedido obtenido exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

async function getPedidosDeCliente(req, res) {
  try {
    const { id } = req.params;
    const { limit, offset } = req.query;
    const data = await Pedido.getPedidosByClienteId(id, { limit, offset });
    return ok(res, data, 'Pedidos del cliente obtenidos exitosamente');
  } catch (e) {
    return fail(res, e.message);
  }
}

module.exports = { listPedidos, getPedido, getPedidosDeCliente };
