
const express = require('express');
const router = express.Router();

const { login } = require('../controllers/authController');

// Login route
router.post('/api/auth/login', login);

module.exports = router;
