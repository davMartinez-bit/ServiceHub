const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/pedidosController');

router.get('/pedidos', ctrl.listPedidos);
router.get('/pedidos/:id', ctrl.getPedido);
router.get('/clientes/:id/pedidos', ctrl.getPedidosDeCliente);

module.exports = router;

