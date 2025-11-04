const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/', categoryController.listCategories);
router.get('/add', categoryController.addCategoryForm);
router.post('/add', categoryController.createCategory);

module.exports = router;
