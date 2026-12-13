
const { db } = require('../config/db');

// Create activity log
const createActivityLog = async (activityData) => {
    const {
        user_id = null,
        action,
        entity_type = null,
        entity_id = null,
        details = null,
        ip_address = null
    } = activityData;

    const [result] = await db.query(
        `INSERT INTO activity_logs
        (user_id, action, entity_type, entity_id, details, ip_address)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            user_id,
            action,
            entity_type,
            entity_id,
            details ? JSON.stringify(details) : null,
            ip_address
        ]
    );

    return result.insertId;
};

// Get activity logs
const getActivityLogs = async (limit = 20, offset = 0) => {
    const [rows] = await db.query(
        `SELECT * FROM activity_logs
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?`,
        [limit, offset]
    );

    return rows;
};

// Get activity log by ID
const getActivityLogById = async (activityLogId) => {
    const [rows] = await db.query(
        `SELECT * FROM activity_logs
        WHERE activity_log_id = ?`,
        [activityLogId]
    );

    return rows[0] || null;
};

module.exports = {
    createActivityLog,
    getActivityLogs,
    getActivityLogById
};
