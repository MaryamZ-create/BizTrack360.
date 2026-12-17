const activityLogService = require('../services/activityLogService');

const getActivityLogs = async (req, res, next) => {
    try {
        const logs = await activityLogService.getActivityLogs(req.query);

        res.status(200).json({
            success: true,
            message: 'Activity logs retrieved successfully.',
            data: logs
        });
    } catch (error) {
        next(error);
    }
};

const getActivityLogById = async (req, res, next) => {
    try {
        const log = await activityLogService.getActivityLogById(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Activity log retrieved successfully.',
            data: log
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getActivityLogs,
    getActivityLogById
};