// backend/models/index.js

const sequelize = require('../config/database');
const Role = require('./role');
const User = require('./user');
const Store = require('./store');
const Rating = require('./rating');

// Define relationships
Role.hasMany(User);
User.belongsTo(Role);

User.hasMany(Store, { foreignKey: 'ownerId', as: 'ownedStores' });
Store.belongsTo(User, { as: 'owner' });

User.hasMany(Rating);
Rating.belongsTo(User);

Store.hasMany(Rating);
Rating.belongsTo(Store);

const db = {
  sequelize,
  Role,
  User,
  Store,
  Rating,
};

module.exports = db;