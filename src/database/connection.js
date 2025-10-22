const { Sequelize } = require('sequelize');

// Configuración de la conexión con SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite'
});

// (Opcional) Puedes probar la conexión si lo deseas
// sequelize.authenticate()
//   .then(() => console.log('✅ Conexión establecida con SQLite'))
//   .catch(err => console.error('❌ Error al conectar con SQLite:', err));

module.exports = sequelize;