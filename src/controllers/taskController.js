
const taskService = require('../services/taskService');
const activityLogService = require('../services/activityLogService');

// Create a new task
const createTask = async (req, res, next) => {
    try {
        const task = await taskService.createTask(req.body, req.user);

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'task.created',
            entity_type: 'task',
            entity_id: task.task_id,
            details: { title: task.title },
            ip_address: req.ip
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully.',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Get all tasks
const getTasks = async (req, res, next) => {
    try {
        const filters = {
            status: req.query.status,
            priority: req.query.priority,
            assignedToUserId: req.query.assignedToUserId,
            dueDateFrom: req.query.dueDateFrom,
            dueDateTo: req.query.dueDateTo,
            limit: req.query.limit ? Number(req.query.limit) : undefined,
            offset: req.query.offset ? Number(req.query.offset) : undefined
        };

        const tasks = await taskService.getTasks(req.user, filters);

        res.status(200).json({
            success: true,
            message: 'Tasks retrieved successfully.',
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// Get task by ID
const getTaskById = async (req, res, next) => {
    try {
        const task = await taskService.getTaskById(
            req.params.id,
            req.user
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task retrieved successfully.',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Update task
const updateTask = async (req, res, next) => {
    try {
        const task = await taskService.updateTask(
            req.params.id,
            req.body,
            req.user
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'task.updated',
            entity_type: 'task',
            entity_id: task.task_id,
            details: { title: task.title },
            ip_address: req.ip
        });

        res.status(200).json({
            success: true,
            message: 'Task updated successfully.',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// Delete task
const deleteTask = async (req, res, next) => {
    try {
        const task = await taskService.deleteTask(
            req.params.id,
            req.user
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'task.deleted',
            entity_type: 'task',
            entity_id: task.task_id,
            details: { title: task.title },
            ip_address: req.ip
        });

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully.',
            data: {
                task_id: task.task_id,
                title: task.title
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
