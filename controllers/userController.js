const { User, Role } = require('../models');
const bcrypt = require('bcryptjs');

require('dotenv').config();

exports.getUsers = async (req, res) => {
    const users = await User.findAll({
        attributes: ['id', 'name', 'email'],
        include: [{ model: Role, as: 'roles', attributes: ['id', 'name'] }]
    });
    res.json(users);
};

exports.getUsersById = async (req, res) => {
    const user = await User.findByPk(req.params.id, {
        attributes: ['id', 'name', 'email'],
        include: [{ model: Role, as: 'roles', attributes: ['id', 'name'] }]
    });

    if (!user) return res.status(404).json({ error: 'User Not Found' });
    res.json(user);
}

exports.createUser = async (req, res) => {
    try {
        const { name, email, password, roleIds = [] } = req.body;
        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hash });

        if (roleIds.length) {
            await user.setRoles(roleIds);
        }
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.updateUser = async (req, res) => {
    const data = { name: req.bcrypt.name };
    if (req.bod.password) {
        data.password = await bcrypt.hash(req.body.password, 10);
    }
    const [updated] = await User.update(data, {
        where: { id: req.params.id }
    });
    if (!updated) return res.status(404).json({ message: 'User not found' });

    const user = await User.findByPk(req.params.id);
    if (req.body.roleIds) {
        await user.setRoles(req.body.roleIds);
    }
    res.json(user);
};

exports.deleteUser = async (req, res) => {
    const deleted = await User.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'user not found' });
    res.status(204).send();
}