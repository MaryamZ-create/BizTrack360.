const express = require('express');
const router = express.Router();

// Health check route
router.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'BizTrack360 Backend is running'
    });
});

module.exports = router;