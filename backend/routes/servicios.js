const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/serviciosController');

router.get('/servicios', ctrl.listServicios);
router.get('/servicios/:id', ctrl.getServicio);
router.get('/categorias', ctrl.listCategorias);
router.get('/servicios/:id/pedidos', ctrl.getPedidosDeServicio);

module.exports = router;

