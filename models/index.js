const sequelize = require('../config/database');
const User = require('./user');
const Role = require('./role');
const Category = require('./category');
const Product = require('./product');

//One-to-many: category -> product
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'categories' })

//Many-to-many: user -> role
User.belongsToMany(Role, { through: 'UserRoles', as: 'roles', foreignKey: 'userId' });
Role.belongsToMany(User, { through: 'UserRoles', as: 'users', foreignKey: 'roleId' });

module.exports = { sequelize, User, Role, Category, Product };