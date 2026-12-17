
const notificationService = require('../services/notificationService');

// Get all notifications
const getNotifications = async (req, res, next) => {
    try {
        const { limit, offset } = req.query;

        const notifications = await notificationService.getNotifications(
            req.user,
            limit,
            offset
        );

        res.status(200).json({
            success: true,
            message: 'Notifications retrieved successfully.',
            data: notifications
        });
    } catch (error) {
        next(error);
    }
};

// Get notification by ID
const getNotificationById = async (req, res, next) => {
    try {
        const notification = await notificationService.getNotificationById(
            req.params.id,
            req.user
        );

        res.status(200).json({
            success: true,
            message: 'Notification retrieved successfully.',
            data: notification
        });
    } catch (error) {
        next(error);
    }
};

// Mark notification as read
const markAsRead = async (req, res, next) => {
    try {
        await notificationService.markAsRead(
            req.params.id,
            req.user
        );

        res.status(200).json({
            success: true,
            message: 'Notification marked as read.'
        });
    } catch (error) {
        next(error);
    }
};

// Mark all notifications as read
const markAllAsRead = async (req, res, next) => {
    try {
        const updatedCount = await notificationService.markAllAsRead(
            req.user
        );

        res.status(200).json({
            success: true,
            message: 'All notifications marked as read.',
            data: { updated_count: updatedCount }
        });
    } catch (error) {
        next(error);
    }
};

// Delete notification
const deleteNotification = async (req, res, next) => {
    try {
        await notificationService.deleteNotification(
            req.params.id,
            req.user
        );

        res.status(200).json({
            success: true,
            message: 'Notification deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
};

// Get unread count
const getUnreadCount = async (req, res, next) => {
    try {
        const count = await notificationService.getUnreadCount(
            req.user
        );

        res.status(200).json({
            success: true,
            message: 'Unread count retrieved successfully.',
            data: { unread_count: count }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getNotifications,
    getNotificationById,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getUnreadCount
};
