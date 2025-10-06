const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/usuariosController');

router.get('/usuarios', ctrl.listUsuarios);
router.get('/usuarios/:id', ctrl.getUsuario);
router.get('/proveedores/:id/servicios', ctrl.getServiciosDeProveedor);

module.exports = router;

