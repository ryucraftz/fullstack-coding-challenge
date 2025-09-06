// backend/controllers/userController.js

const { Store, Rating, User, sequelize } = require('../models');
const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');

// @desc    Get all stores with search
// @route   GET /api/users/stores
// @access  Private
exports.getStores = async (req, res) => {
    const { search } = req.query;
    let whereClause = {};

    if (search) {
        whereClause[Op.or] = [
            { name: { [Op.iLike]: `%${search}%` } },
            { address: { [Op.iLike]: `%${search}%` } },
        ];
    }

    try {
        const stores = await Store.findAll({
            where: whereClause,
            attributes: [
                'id',
                'name',
                'address',
                [sequelize.fn('AVG', sequelize.col('Ratings.rating')), 'overallRating'],
            ],
            include: [{
                model: Rating,
                attributes: [],
            }],
            group: ['Store.id'],
            order: [['name', 'ASC']],
        });

        // Add the user's specific rating for each store
        const storesWithUserRating = await Promise.all(stores.map(async (store) => {
            const userRating = await Rating.findOne({
                where: {
                    StoreId: store.id,
                    UserId: req.user.id
                }
            });
            return {
                ...store.get({ plain: true }), // convert sequelize instance to plain object
                userSubmittedRating: userRating ? userRating.rating : null
            };
        }));

        res.json(storesWithUserRating);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Submit or update a rating for a store
// @route   POST /api/users/stores/:id/rate
// @access  Private
exports.rateStore = async (req, res) => {
    const { rating } = req.body;
    const storeId = req.params.id;
    const userId = req.user.id;

    try {
        const store = await Store.findByPk(storeId);
        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        // Check if a rating already exists
        let existingRating = await Rating.findOne({
            where: {
                StoreId: storeId,
                UserId: userId,
            },
        });

        if (existingRating) {
            // Update existing rating
            existingRating.rating = rating;
            await existingRating.save();
            res.json(existingRating);
        } else {
            // Create new rating
            const newRating = await Rating.create({
                rating,
                StoreId: storeId,
                UserId: userId,
            });
            res.status(201).json(newRating);
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


// @desc    Update user's own password
// @route   PUT /api/users/password
// @access  Private
exports.updatePassword = async (req, res) => {
    const { password } = req.body;

    // Password validation
    if (!password || password.length < 8) {
        return res.status(400).json({ message: 'Password must be at least 8 characters long' });
    }
    // Add other password requirements checks here (uppercase, special char, etc.)

    try {
        const user = await User.findByPk(req.user.id);

        if (user) {
            // Hash new password
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
            await user.save();
            res.json({ message: 'Password updated successfully' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};