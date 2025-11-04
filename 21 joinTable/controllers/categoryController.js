const Category = require('../models/Category');

module.exports.listCategories = async (req, res) => {
    const categories = await Category.find();
    res.render('category/list', { categories });
};

module.exports.addCategoryForm = (req, res) => {
    res.render('category/add');
};

module.exports.createCategory = async (req, res) => {
    const { name } = req.body;
    await Category.create({ name });
    res.redirect('/categories');
};
