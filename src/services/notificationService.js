
const notificationRepository = require('../repositories/notificationRepository');

// Get user's notifications
const getNotifications = async (user, limit = 20, offset = 0) => {
    const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 100);
    const safeOffset = Math.max(Number(offset) || 0, 0);

    return await notificationRepository.getNotificationsByUser(
        user.user_id,
        safeLimit,
        safeOffset
    );
};

// Get single notification
const getNotificationById = async (notificationId, user) => {
    const notification = await notificationRepository.getNotificationById(
        notificationId,
        user.user_id
    );

    if (!notification) {
        throw new Error('Notification not found.');
    }

    return notification;
};

// Mark notification as read
const markAsRead = async (notificationId, user) => {
    const updated = await notificationRepository.markNotificationAsRead(
        notificationId,
        user.user_id
    );

    if (!updated) {
        throw new Error('Notification not found.');
    }

    return true;
};

// Mark all notifications as read
const markAllAsRead = async (user) => {
    return await notificationRepository.markAllNotificationsAsRead(
        user.user_id
    );
};

// Delete notification
const deleteNotification = async (notificationId, user) => {
    const deleted = await notificationRepository.deleteNotification(
        notificationId,
        user.user_id
    );

    if (!deleted) {
        throw new Error('Notification not found.');
    }

    return true;
};

// Get unread count
const getUnreadCount = async (user) => {
    return await notificationRepository.getUnreadCount(user.user_id);
};

module.exports = {
    getNotifications,
    getNotificationById,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getUnreadCount
};
