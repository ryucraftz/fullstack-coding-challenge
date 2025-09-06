// backend/controllers/adminController.js

const { User, Store, Rating, Role, sequelize } = require('../models');
const { Op } = require('sequelize');

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Add a new user (admin, normal, or store owner)
// @route   POST /api/admin/users
// @access  Private/Admin
exports.addUser = async (req, res) => {
  const { name, email, password, address, roleName } = req.body; // roleName: 'System Administrator', 'Normal User', 'Store Owner'
  try {
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const role = await Role.findOne({ where: { name: roleName } });
    if (!role) {
      return res.status(400).json({ message: 'Invalid role specified' });
    }

    const user = await User.create({ name, email, password, address, RoleId: role.id });
    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: role.name,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get all users with filtering
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
    try {
        const { search, role, sortBy = 'name', order = 'ASC' } = req.query;
        let whereClause = {};
        let roleWhereClause = {};

        if (search) {
            whereClause[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { email: { [Op.iLike]: `%${search}%` } },
                { address: { [Op.iLike]: `%${search}%` } }
            ];
        }

        if (role) {
            roleWhereClause.name = role;
        }

        const users = await User.findAll({
            where: whereClause,
            include: [{
                model: Role,
                where: roleWhereClause,
                attributes: ['name'],
            }],
            attributes: { exclude: ['password'] },
            order: [[sortBy, order]]
        });

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Add a new store
// @route   POST /api/admin/stores
// @access  Private/Admin
exports.addStore = async (req, res) => {
    const { name, address, ownerId } = req.body;
    try {
        const owner = await User.findByPk(ownerId);
        if (!owner) {
            return res.status(404).json({ message: 'Owner not found' });
        }

        const store = await Store.create({ name, address, ownerId });
        res.status(201).json(store);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get all stores with details
// @route   GET /api/admin/stores
// @access  Private/Admin
// BUGGY CODE - DO NOT USE
// backend/controllers/adminController.js

// ... keep all other functions the same (getDashboardStats, addUser, etc.)

// @desc    Get all stores with details
// @route   GET /api/admin/stores
// @access  Private/Admin
exports.getAllStores = async (req, res) => {
    try {
        const stores = await Store.findAll({
            attributes: [
                'id',
                'name',
                'address',
                // This calculates the average rating for each store
                [sequelize.fn('AVG', sequelize.col('Ratings.rating')), 'averageRating']
            ],
            include: [
                {
                    // This is for the AVG calculation, but we don't need its data
                    model: Rating,
                    attributes: []
                },
                {
                    // THIS IS THE FIX: We are now including the User model, aliased as 'owner'
                    model: User,
                    as: 'owner',
                    attributes: ['id', 'name', 'email'] // Specify which owner details we want
                }
            ],
            group: ['Store.id', 'owner.id'], // Now this grouping will work
            order: [['name', 'ASC']]
        });
        res.json(stores);
    } catch (error) {
        // We add a console.log here for better debugging on the server
        console.error('Error fetching all stores:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};