
const { db } = require('../config/db');

// Create notification
const createNotification = async (notificationData) => {
    const {
        user_id,
        task_id = null,
        meeting_id = null,
        title,
        message,
        notification_type
    } = notificationData;

    const [result] = await db.query(
        `INSERT INTO notifications
        (user_id, task_id, meeting_id, title, message, notification_type)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [user_id, task_id, meeting_id, title, message, notification_type]
    );

    return result.insertId;
};

// Get all notifications of a user
const getNotificationsByUser = async (userId, limit = 20, offset = 0) => {
    const [rows] = await db.query(
        `SELECT * FROM notifications
        WHERE user_id = ?
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?`,
        [userId, limit, offset]
    );

    return rows;
};

// Get notification by ID
const getNotificationById = async (notificationId, userId) => {
    const [rows] = await db.query(
        `SELECT * FROM notifications
        WHERE notification_id = ? AND user_id = ?`,
        [notificationId, userId]
    );

    return rows[0] || null;
};

// Mark one notification as read
const markNotificationAsRead = async (notificationId, userId) => {
    const [result] = await db.query(
        `UPDATE notifications
        SET is_read = 1
        WHERE notification_id = ? AND user_id = ?`,
        [notificationId, userId]
    );

    return result.affectedRows > 0;
};

// Mark all notifications as read
const markAllNotificationsAsRead = async (userId) => {
    const [result] = await db.query(
        `UPDATE notifications
        SET is_read = 1
        WHERE user_id = ? AND is_read = 0`,
        [userId]
    );

    return result.affectedRows;
};

// Delete notification
const deleteNotification = async (notificationId, userId) => {
    const [result] = await db.query(
        `DELETE FROM notifications
        WHERE notification_id = ? AND user_id = ?`,
        [notificationId, userId]
    );

    return result.affectedRows > 0;
};

// Get unread notification count
const getUnreadCount = async (userId) => {
    const [rows] = await db.query(
        `SELECT COUNT(*) AS unread_count
        FROM notifications
        WHERE user_id = ? AND is_read = 0`,
        [userId]
    );

    return rows[0].unread_count;
};

module.exports = {
    createNotification,
    getNotificationsByUser,
    getNotificationById,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
    getUnreadCount
};
