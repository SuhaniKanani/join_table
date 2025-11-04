const Product = require('../models/Product');
const Category = require('../models/Category');

module.exports.listProducts = async (req, res) => {
  const products = await Product.find().populate('categoryId');
  res.render('product/list', { products });
};

module.exports.addProductForm = async (req, res) => {
  const categories = await Category.find();
  res.render('product/add', { categories });
};

module.exports.createProduct = async (req, res) => {
  const { name, price, categoryId } = req.body;
  await Product.create({ name, price, categoryId });
  res.redirect('/products');
};
