
const { db } = require('../config/db');

const ALLOWED_UPDATE_FIELDS = [
    'title',
    'description',
    'status',
    'priority',
    'assigned_to_user_id',
    'start_date',
    'due_date',
    'progress_percent'
];

const ALLOWED_CREATE_FIELDS = [
    'business_id',
    'title',
    'description',
    'status',
    'priority',
    'created_by_user_id',
    'assigned_to_user_id',
    'start_date',
    'due_date',
    'progress_percent'
];

// Create a new task
async function createTask(taskData) {
    if (!taskData || typeof taskData !== 'object' || Array.isArray(taskData)) {
        throw new Error('Invalid task data');
    }

    const columns = Object.keys(taskData).filter(
        key => ALLOWED_CREATE_FIELDS.includes(key)
    );

    const requiredFields = [
        'business_id',
        'title',
        'created_by_user_id'
    ];

    for (const field of requiredFields) {
        if (taskData[field] === undefined || taskData[field] === null) {
            throw new Error(`Missing required task field: ${field}`);
        }
    }

    if (columns.length === 0) {
        throw new Error('No valid task fields provided');
    }

    const values = columns.map(column => taskData[column]);
    const placeholders = columns.map(() => '?').join(', ');

    const sql = `
        INSERT INTO tasks (${columns.join(', ')})
        VALUES (${placeholders})
    `;

    const [result] = await db.execute(sql, values);

    return getTaskById(result.insertId, taskData.business_id);
}

// Get one task belonging to a business
async function getTaskById(taskId, businessId) {
    const sql = `
        SELECT *
        FROM tasks
        WHERE task_id = ?
          AND business_id = ?
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [taskId, businessId]);

    return rows[0] || null;
}

// Get tasks belonging to a business with optional filters
async function getTasksByBusiness(businessId, filters = {}) {
    const conditions = ['business_id = ?'];
    const values = [businessId];

    if (filters.status) {
        conditions.push('status = ?');
        values.push(filters.status);
    }

    if (filters.priority) {
        conditions.push('priority = ?');
        values.push(filters.priority);
    }

    if (filters.assignedToUserId) {
        conditions.push('assigned_to_user_id = ?');
        values.push(filters.assignedToUserId);
    }

    if (filters.dueDateFrom) {
        conditions.push('due_date >= ?');
        values.push(filters.dueDateFrom);
    }

    if (filters.dueDateTo) {
        conditions.push('due_date <= ?');
        values.push(filters.dueDateTo);
    }

    const limit = Number.isInteger(filters.limit)
        ? Math.min(Math.max(filters.limit, 1), 100)
        : 50;

    const offset = Number.isInteger(filters.offset)
        ? Math.max(filters.offset, 0)
        : 0;

    const sql = `
        SELECT *
        FROM tasks
        WHERE ${conditions.join(' AND ')}
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?
    `;

    values.push(limit, offset);

    const [rows] = await db.execute(sql, values);

    return rows;
}

// Get tasks assigned to a specific user within a business
async function getTasksByAssignee(userId, businessId) {
    const sql = `
        SELECT *
        FROM tasks
        WHERE assigned_to_user_id = ?
          AND business_id = ?
        ORDER BY created_at DESC
    `;

    const [rows] = await db.execute(sql, [userId, businessId]);

    return rows;
}

// Update an existing task
async function updateTask(taskId, businessId, updateData) {
    if (!updateData || typeof updateData !== 'object' || Array.isArray(updateData)) {
        throw new Error('Invalid update data');
    }

    const fields = Object.keys(updateData).filter(
        key => ALLOWED_UPDATE_FIELDS.includes(key)
    );

    if (fields.length === 0) {
        throw new Error('No valid task fields provided for update');
    }

    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = fields.map(field => updateData[field]);

    const sql = `
        UPDATE tasks
        SET ${setClause}
        WHERE task_id = ?
          AND business_id = ?
    `;

    await db.execute(sql, [...values, taskId, businessId]);

    return getTaskById(taskId, businessId);
}

// Delete a task while preserving linked KPI and notification records
async function deleteTask(taskId, businessId) {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // Preserve notifications by removing their task reference.
        await connection.execute(
            'UPDATE notifications SET task_id = NULL WHERE task_id = ?',
            [taskId]
        );

        // Preserve KPIs by removing their task reference.
        await connection.execute(
            'UPDATE kpis SET task_id = NULL WHERE task_id = ?',
            [taskId]
        );

        // Delete only the task belonging to the specified business.
        const [result] = await connection.execute(
            'DELETE FROM tasks WHERE task_id = ? AND business_id = ?',
            [taskId, businessId]
        );

        if (result.affectedRows !== 1) {
            throw new Error('Task deletion failed.');
        }

        await connection.commit();

        return true;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

// Get an active employee belonging to a business
async function getEmployeeById(userId, businessId) {
    const sql = `
        SELECT
            user_id,
            business_id,
            department_id,
            full_name,
            email,
            role,
            status
        FROM users
        WHERE user_id = ?
          AND business_id = ?
          AND role = 'employee'
          AND status = 'active'
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [userId, businessId]);

    return rows[0] || null;
}

module.exports = {
    createTask,
    getTaskById,
    getTasksByBusiness,
    getTasksByAssignee,
    updateTask,
    deleteTask,
    getEmployeeById
};
