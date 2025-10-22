const { DataTypes } = require('sequelize');
const sequelize = require('../database/connection');

const Inscripcion = sequelize.define('Inscripcion', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  document: {
    type: DataTypes.STRING,
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  emergency: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Inscripcion;

