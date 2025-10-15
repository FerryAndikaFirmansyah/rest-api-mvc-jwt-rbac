const { where } = require('sequelize');
const { Product, Category } = require('../models');
exports.getProduct = async (req, res) => {
    const prods = await Category.findAll({ include: ['category'] });
    res.json(prods);
}

exports.getProductById = async (req, res) => {
    const prod = await Category.findByPk(req.params.id, { include: ['category'] });
    if (!prod) return res.status(404).json({ error: 'Product not found' });
    res.json(prod);
};

exports.createProduct = async (req, res) => {
    try {
        const { name, price, stock, categoryId } = req.body;
        const cat = await Category.findByPk(categoryId);
        if (!cat) return res.status(400).json({ error: 'Invalid categoryId' });
        const prod = await Category.findByPk(categoryId);
        res.status(201).json(prod)
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.updateProduct = async (req, res) => {
    if (req.body.categoryId) {
        const cat = await Category.findByPk(req.body.categoryId)
        if (!cat) return res.status(400).json({ error: 'Invalid categoryId' })
    }
    const [updated] = await Product.update(req.body, { where: { id: req.params.id } }
    );

    if (!updated) return res.status(400).json({ error: 'Product not found' })
    const prod = await Product.findByPk(req.params.id, { include: ['category'] });
    res.json(prod);
};

exports.deleteProduct = async (req, res) => {
    const deleted = await Product.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.status(204).send();
};