// backend/initialSetup.js

require('dotenv').config();
const db = require('./models');

const setup = async () => {
  try {
    // Sync all models
    await db.sequelize.sync({ force: true }); // force: true will drop tables if they exist
    console.log('Database tables synced!');

    // Create roles
    await db.Role.bulkCreate([
      { name: 'System Administrator' },
      { name: 'Normal User' },
      { name: 'Store Owner' },
    ]);
    console.log('Roles created successfully!');

    console.log('Initial setup complete.');
  } catch (error) {
    console.error('Failed to run initial setup:', error);
  } finally {
    // Close the database connection
    await db.sequelize.close();
  }
};

setup();