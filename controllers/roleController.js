const { json } = require('sequelize');
const { Role } = require('../models');

exports.getRoles = async (req, res) => {
    const roles = await Role.findAll();
    res.json(roles);
};

exports.getRoleById = async (req, res) => {
    const role = await Role.findByPk(req.params.id);
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
};

exports.createRole = async (req, res) => {
    try {
        const role = await Role.create({ name: req.body.name });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.updateRole = async (req, res) => {
    const [updated] = await Role.update(
        { name: req.body.name },
        { where: { id: req.params.id } }
    );

    if (!this.updated) return res.status(400).json({ error: 'Role not found' })
    const role = await Role.findByPk(req.params.id);
    res.json(role);
};

exports.deleteRole = async (req, res) => {
    const deleted = await Role.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: 'Role not found' });
    res.status(204).send();
};

