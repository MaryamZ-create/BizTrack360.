
const taskRepository = require('../repositories/taskRepository');
const notificationRepository = require('../repositories/notificationRepository');

// Allowed task priorities
const allowedPriorities = ['low', 'medium', 'high', 'urgent'];

// Allowed task statuses
const allowedStatuses = [
    'pending',
    'in_progress',
    'completed',
    'cancelled'
];

const allowedUpdateFields = [
    'title',
    'description',
    'priority',
    'status',
    'progress_percent',
    'start_date',
    'due_date',
    'assigned_to_user_id'
];

// Create task errors with HTTP status codes
const createTaskError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// Validate date format
const isValidDate = (date) => {
    return typeof date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        !Number.isNaN(Date.parse(date)) &&
        new Date(date).toISOString().startsWith(date);
};

// Validate task data
const validateTaskData = (taskData, isUpdate = false) => {
    if (!taskData || typeof taskData !== 'object' || Array.isArray(taskData)) {
        return 'Invalid task data.';
    }

    if (isUpdate && Object.keys(taskData).length === 0) {
        return 'At least one field is required to update a task.';
    }

    const {
        title,
        description,
        priority,
        status,
        progress_percent,
        start_date,
        due_date
    } = taskData;

    if (!isUpdate || title !== undefined) {
        if (!title || typeof title !== 'string' || !title.trim()) {
            return 'Task title is required.';
        }

        if (title.trim().length > 180) {
            return 'Task title cannot exceed 180 characters.';
        }
    }

    if (
        description !== undefined &&
        description !== null &&
        (typeof description !== 'string' || description.length > 5000)
    ) {
        return 'Description must be text and cannot exceed 5000 characters.';
    }

    if (priority !== undefined && !allowedPriorities.includes(priority)) {
        return 'Invalid task priority.';
    }

    if (status !== undefined && !allowedStatuses.includes(status)) {
        return 'Invalid task status.';
    }

    if (
        progress_percent !== undefined &&
        (!Number.isInteger(progress_percent) ||
            progress_percent < 0 ||
            progress_percent > 100)
    ) {
        return 'Progress must be an integer between 0 and 100.';
    }

    if (start_date !== undefined && start_date !== null && !isValidDate(start_date)) {
        return 'Invalid start date.';
    }

    if (due_date !== undefined && due_date !== null && !isValidDate(due_date)) {
        return 'Invalid due date.';
    }

    if (start_date && due_date && due_date < start_date) {
        return 'Due date cannot be earlier than start date.';
    }

    return null;
};

// Check user permissions
const canManageTasks = (role) => {
    return ['administrator', 'business_owner', 'manager'].includes(role);
};

// Generate task assignment notification
const sendTaskAssignmentNotification = async (task) => {
    if (!task || !task.assigned_to_user_id) {
        return;
    }

    await notificationRepository.createNotification({
        user_id: task.assigned_to_user_id,
        task_id: task.task_id,
        meeting_id: null,
        title: 'New Task Assigned',
        message: `You have been assigned a new task: ${task.title}`,
        notification_type: 'task_assigned'
    });
};

// Create task
const createTask = async (taskData, user) => {
    if (!canManageTasks(user.role)) {
        throw createTaskError('You are not authorized to create tasks.', 403);
    }

    const validationError = validateTaskData(taskData);

    if (validationError) {
        throw createTaskError(validationError);
    }

    if (
        taskData.assigned_to_user_id !== undefined &&
        taskData.assigned_to_user_id !== null
    ) {
        const employee = await taskRepository.getEmployeeById(
            taskData.assigned_to_user_id,
            user.businessId
        );

        if (!employee) {
            throw createTaskError('Assigned employee not found or inactive.');
        }
    }

    const createdTask = await taskRepository.createTask({
        business_id: user.businessId,
        created_by_user_id: user.userId,
        title: taskData.title.trim(),
        description: taskData.description ?? null,
        priority: taskData.priority || 'medium',
        status: taskData.status || 'pending',
        assigned_to_user_id: taskData.assigned_to_user_id ?? null,
        start_date: taskData.start_date ?? null,
        due_date: taskData.due_date ?? null,
        progress_percent: taskData.progress_percent ?? 0
    });

    await sendTaskAssignmentNotification(createdTask);

    return createdTask;
};

// Get tasks
const getTasks = async (user, filters = {}) => {
    if (canManageTasks(user.role)) {
        return taskRepository.getTasksByBusiness(
            user.businessId,
            filters
        );
    }

    if (user.role === 'employee') {
        return taskRepository.getTasksByAssignee(
            user.userId,
            user.businessId
        );
    }

    throw createTaskError('You are not authorized to view tasks.', 403);
};

// Get task details
const getTaskById = async (taskId, user) => {
    const task = await taskRepository.getTaskById(
        taskId,
        user.businessId
    );

    if (!task) {
        return null;
    }

    if (
        user.role === 'employee' &&
        Number(task.assigned_to_user_id) !== Number(user.userId)
    ) {
        throw createTaskError('You are not authorized to access this task.', 403);
    }

    if (!canManageTasks(user.role) && user.role !== 'employee') {
        throw createTaskError('You are not authorized to view this task.', 403);
    }

    return task;
};

// Update task
const updateTask = async (taskId, updateData, user) => {
    const task = await taskRepository.getTaskById(
        taskId,
        user.businessId
    );

    if (!task) {
        return null;
    }

    if (!canManageTasks(user.role) && user.role !== 'employee') {
        throw createTaskError('You are not authorized to update tasks.', 403);
    }

    const isEmployee = user.role === 'employee';

    if (
        isEmployee &&
        Number(task.assigned_to_user_id) !== Number(user.userId)
    ) {
        throw createTaskError('You can only update your assigned tasks.', 403);
    }

    if (isEmployee) {
        const employeeAllowedFields = ['status', 'progress_percent'];

        const invalidFields = Object.keys(updateData).filter(
            field => !employeeAllowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            throw createTaskError(
                'Employees can only update task status and progress.',
                403
            );
        }
    }

    const invalidFields = Object.keys(updateData).filter(
        field => !allowedUpdateFields.includes(field)
    );

    if (invalidFields.length > 0) {
        throw createTaskError(`Invalid task fields: ${invalidFields.join(', ')}`);
    }

    const validationError = validateTaskData(updateData, true);

    if (validationError) {
        throw createTaskError(validationError);
    }

    // Validate new assignment
    if (
        updateData.assigned_to_user_id !== undefined &&
        updateData.assigned_to_user_id !== null
    ) {
        const employee = await taskRepository.getEmployeeById(
            updateData.assigned_to_user_id,
            user.businessId
        );

        if (!employee) {
            throw createTaskError('Assigned employee not found or inactive.');
        }
    }

    // Compare updated dates with existing task dates
    const startDate = updateData.start_date !== undefined
        ? updateData.start_date
        : task.start_date;

    const dueDate = updateData.due_date !== undefined
        ? updateData.due_date
        : task.due_date;

    if (startDate && dueDate && dueDate < startDate) {
        throw createTaskError('Due date cannot be earlier than start date.');
    }

    const updatedTask = await taskRepository.updateTask(
        taskId,
        user.businessId,
        updateData
    );

    // Notify only when a new employee is assigned
    if (
        updateData.assigned_to_user_id !== undefined &&
        updateData.assigned_to_user_id !== null &&
        Number(updateData.assigned_to_user_id) !== Number(task.assigned_to_user_id)
    ) {
        await sendTaskAssignmentNotification(updatedTask);
    }

    return updatedTask;
};

// Delete task
const deleteTask = async (taskId, user) => {
    if (!canManageTasks(user.role)) {
        throw createTaskError('You are not authorized to delete tasks.', 403);
    }

    if (
        typeof taskId !== 'string' ||
        !/^[1-9]\d*$/.test(taskId) ||
        !Number.isSafeInteger(Number(taskId))
    ) {
        throw createTaskError('Invalid task ID.');
    }

    const task = await taskRepository.getTaskById(
        taskId,
        user.businessId
    );

    if (!task) {
        return null;
    }

    await taskRepository.deleteTask(taskId, user.businessId);

    return task;
};

module.exports = {
    validateTaskData,
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
