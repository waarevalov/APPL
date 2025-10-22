const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Rutas del producto
router.get('/', productController.getAllProducts);
router.post('/', productController.createProduct);

module.exports = router;