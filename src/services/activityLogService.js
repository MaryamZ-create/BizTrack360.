
const activityLogRepository = require('../repositories/activityLogRepository');

// Create activity log
const createActivityLog = async (activityData) => {
    if (
        !activityData ||
        typeof activityData.action !== 'string' ||
        !activityData.action.trim()
    ) {
        const error = new Error('Activity action is required.');
        error.statusCode = 400;
        throw error;
    }

    return activityLogRepository.createActivityLog(activityData);
};

// Record activity without interrupting the main operation
const recordActivity = async (activityData) => {
    try {
        await createActivityLog(activityData);
    } catch (error) {
        console.error('Activity logging failed:', error.message);
    }
};

// Get activity logs
const getActivityLogs = async (query = {}) => {
    const limit = Math.min(Math.max(Number(query.limit) || 20, 1), 100);
    const offset = Math.max(Number(query.offset) || 0, 0);

    return activityLogRepository.getActivityLogs(limit, offset);
};

// Get activity log by ID
const getActivityLogById = async (id) => {
    const activityLog = await activityLogRepository.getActivityLogById(id);

    if (!activityLog) {
        const error = new Error('Activity log not found.');
        error.statusCode = 404;
        throw error;
    }

    return activityLog;
};

module.exports = {
    createActivityLog,
    recordActivity,
    getActivityLogs,
    getActivityLogById
};
