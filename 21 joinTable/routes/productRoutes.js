const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.listProducts);
router.get('/add', productController.addProductForm);
router.post('/add', productController.createProduct);

module.exports = router;
