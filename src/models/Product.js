const { DataTypes } = require('sequelize');
const sequelize = require('../database/connection');

const Product = sequelize.define('Product', {
  brand: { // Marca de la motocicleta
    type: DataTypes.STRING,
    allowNull: false
  },
  model: { // Modelo específico
    type: DataTypes.STRING,
    allowNull: false
  },
  engineCapacity: { // Cilindraje (en cc)
    type: DataTypes.INTEGER,
    allowNull: false
  },
  price: { // Precio
    type: DataTypes.FLOAT,
    allowNull: false
  },
  stock: { // Unidades disponibles
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  description: { // Descripción breve
    type: DataTypes.TEXT
  }
});

module.exports = Product;

