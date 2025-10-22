// Dependencias principales
const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./database/connection');

// Importar rutas
const productRoutes = require('./routes/productRoutes');
const inscripcionRoutes = require('./routes/inscripcionRoutes');

const app = express(); // ¡Debe ir antes de app.get()!
const PORT = process.env.PORT || 3000;

// ====== MIDDLEWARES ======
app.use(cors()); // Permitir peticiones de distintos orígenes
app.use(express.json()); // Permitir envío de datos en formato JSON
app.use(express.static(path.join(__dirname, 'views'))); // Servir los archivos HTML desde /views

// ====== RUTAS API ======
app.use('/api/products', productRoutes);
app.use('/api/inscripciones', inscripcionRoutes);

// ====== PÁGINAS ======
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/consultar', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'consultar.html'));
});

// ====== INICIAR SERVIDOR Y BD ======
async function startServer() {
  try {
    await sequelize.sync({ force: false });
    console.log('✅ Base de datos sincronizada correctamente.');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
  }
}

startServer();
