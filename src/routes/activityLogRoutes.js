const express = require('express');
const router = express.Router();

const activityLogController = require('../controllers/activityLogController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.use(authMiddleware);

// Only administrators can view activity logs
router.get(
    '/',
    roleMiddleware('administrator'),
    activityLogController.getActivityLogs
);

router.get(
    '/:id',
    roleMiddleware('administrator'),
    activityLogController.getActivityLogById
);

module.exports = router;