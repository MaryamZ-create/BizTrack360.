
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Route accessible to all authenticated users
router.get('/api/protected/profile', authMiddleware, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'You have accessed a protected route.',
        user: req.user
    });
});

// Route accessible only to administrators
router.get(
    '/api/protected/admin',
    authMiddleware,
    roleMiddleware('administrator'),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: 'Welcome, Administrator!'
        });
    }
);

module.exports = router;
