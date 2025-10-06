const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const usuariosRoutes = require('./routes/usuarios');
const serviciosRoutes = require('./routes/servicios');
const pedidosRoutes = require('./routes/pedidos');

const app = express();
app.use(cors());
app.use(express.json());

// Health
app.get('/health', (_req, res) => res.json({ success: true, data: { status: 'ok' }, message: 'ServiceHub API' }));

// Routes
app.use('/api', usuariosRoutes);
app.use('/api', serviciosRoutes);
app.use('/api', pedidosRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint no encontrado', code: 404 });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, error: 'Error interno del servidor', code: 500 });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`ServiceHub API escuchando en http://localhost:${PORT}`);
});

