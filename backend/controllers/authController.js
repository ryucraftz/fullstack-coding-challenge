// backend/controllers/authController.js

const { User, Role } = require('../models');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new normal user
// @route   POST /api/auth/register
// @access  Public
exports.registerUser = async (req, res) => {
  const { name, email, password, address } = req.body;

  try {
    // Basic validation
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please enter all required fields' });
    }

    const userExists = await User.findOne({ where: { email } });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const userRole = await Role.findOne({ where: { name: 'Normal User' } });
    if (!userRole) {
        return res.status(500).json({ message: 'Default role not found' });
    }

    const user = await User.create({
      name,
      email,
      password,
      address,
      RoleId: userRole.id,
    });

    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user.id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Auth user & get token (Login)
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email }, include: Role });

    if (user && (await user.validPassword(password))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.Role.name,
        token: generateToken(user.id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};