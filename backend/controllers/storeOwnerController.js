// backend/controllers/storeOwnerController.js

const { Store, Rating, User, sequelize } = require('../models');

// @desc    Get store owner's dashboard data
// @route   GET /api/owner/dashboard
// @access  Private/StoreOwner
exports.getDashboard = async (req, res) => {
    try {
        // Find stores owned by the logged-in user
        const stores = await Store.findAll({
            where: { ownerId: req.user.id },
        });

        if (!stores || stores.length === 0) {
            return res.status(404).json({ message: "You don't own any stores." });
        }

        const storeIds = stores.map(store => store.id);

        // Get the average rating for their stores
        const averageRatingResult = await Rating.findOne({
            attributes: [
                [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating']
            ],
            where: {
                StoreId: storeIds
            }
        });
        const averageRating = averageRatingResult.get('averageRating');

        // Get the list of users who have submitted ratings for their stores
        const ratings = await Rating.findAll({
            where: { StoreId: storeIds },
            include: [{
                model: User,
                attributes: ['name', 'email']
            }, {
                model: Store,
                attributes: ['name']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            stores,
            averageRating: parseFloat(averageRating).toFixed(2),
            ratings
        });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};