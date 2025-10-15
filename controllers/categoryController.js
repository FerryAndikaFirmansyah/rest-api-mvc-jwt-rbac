const { Category } = require('../models');
exports.getCategories = async (req, res) => {
    const cats = await Category.findAll({ include: ['products'] });
    res.json(cats);
}

exports.getCategoryById = async (req, res) => {
    const cat = await Category.findByPk(req.params.id, { include: ['products'] });
    if (!cat) return res.status(404).json({ error: 'Category not found' });
    res.json(cat);
};

exports.createCategory = async (req, res) => {
    try {
        const cat = await Category.create({ name: req.body.name });
        res.status(201).json(cat);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.updateCategory = async (req, res) => {
    const [updated] = await Category.update(
        { name: req.body.name },
        { where: { id: req.params.id } }
    );

    if (!this.updated) return res.status(400).json({ error: 'Category not found' })
    const cat = await Category.findByPk(req.params.id);
    res.json(cat);
};

exports.deleteCategory = async (req, res) => {
    const deleted = await Category.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: 'Category not found' });
    res.status(204).send();
};