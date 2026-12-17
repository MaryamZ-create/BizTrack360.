
const { db } = require('../config/db');

// Allowed fields for KPI updates
const ALLOWED_UPDATE_FIELDS = [
    'kpi_name',
    'description',
    'target_value',
    'actual_value',
    'score',
    'evaluation_date'
];

// Create KPI
const createKPI = async (kpiData) => {
    const {
        business_id,
        user_id,
        task_id = null,
        kpi_name,
        description = null,
        target_value = null,
        actual_value = null,
        score = null,
        evaluation_date
    } = kpiData;

    const [result] = await db.execute(
        `INSERT INTO kpis
        (business_id, user_id, task_id, kpi_name, description,
         target_value, actual_value, score, evaluation_date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            business_id,
            user_id,
            task_id,
            kpi_name,
            description,
            target_value,
            actual_value,
            score,
            evaluation_date
        ]
    );

    return getKPIById(result.insertId, business_id);
};

// Get KPI by ID within a business
const getKPIById = async (kpiId, businessId) => {
    const [rows] = await db.execute(
        `SELECT *
         FROM kpis
         WHERE kpi_id = ? AND business_id = ?
         LIMIT 1`,
        [kpiId, businessId]
    );

    return rows[0] || null;
};

// Get all KPIs belonging to a business
const getKPIsByBusiness = async (businessId, filters = {}) => {
    const conditions = ['business_id = ?'];
    const values = [businessId];

    if (filters.userId !== undefined) {
        conditions.push('user_id = ?');
        values.push(filters.userId);
    }

    if (filters.taskId !== undefined) {
        conditions.push('task_id = ?');
        values.push(filters.taskId);
    }

    if (filters.evaluationDate !== undefined) {
        conditions.push('evaluation_date = ?');
        values.push(filters.evaluationDate);
    }

    const limit = filters.limit !== undefined
        ? filters.limit
        : 50;

    const offset = filters.offset !== undefined
        ? filters.offset
        : 0;

    const [rows] = await db.execute(
        `SELECT *
         FROM kpis
         WHERE ${conditions.join(' AND ')}
         ORDER BY evaluation_date DESC, created_at DESC
         LIMIT ? OFFSET ?`,
        [...values, limit, offset]
    );

    return rows;
};

// Get KPIs assigned to a specific user
const getKPIsByUser = async (userId, businessId) => {
    const [rows] = await db.execute(
        `SELECT *
         FROM kpis
         WHERE user_id = ? AND business_id = ?
         ORDER BY evaluation_date DESC, created_at DESC`,
        [userId, businessId]
    );

    return rows;
};

// Update KPI
const updateKPI = async (kpiId, businessId, updateData) => {
    if (
        !updateData ||
        typeof updateData !== 'object' ||
        Array.isArray(updateData)
    ) {
        throw new Error('Invalid KPI update data.');
    }

    const fields = Object.keys(updateData).filter(
        field => ALLOWED_UPDATE_FIELDS.includes(field)
    );

    if (fields.length === 0) {
        throw new Error('No valid KPI fields provided.');
    }

    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = fields.map(field => updateData[field]);

    await db.execute(
        `UPDATE kpis
         SET ${setClause}
         WHERE kpi_id = ? AND business_id = ?`,
        [...values, kpiId, businessId]
    );

    return getKPIById(kpiId, businessId);
};

// Delete KPI within a business
const deleteKPI = async (kpiId, businessId) => {
    const [result] = await db.execute(
        `DELETE FROM kpis
         WHERE kpi_id = ? AND business_id = ?`,
        [kpiId, businessId]
    );

    return result.affectedRows > 0;
};

// Verify active user belongs to the business
const getActiveUserById = async (userId, businessId) => {
    const [rows] = await db.execute(
        `SELECT user_id, business_id, full_name, role, status
         FROM users
         WHERE user_id = ?
           AND business_id = ?
           AND status = 'active'
         LIMIT 1`,
        [userId, businessId]
    );

    return rows[0] || null;
};

// Verify task belongs to the business
const getTaskById = async (taskId, businessId) => {
    const [rows] = await db.execute(
        `SELECT task_id, business_id, title
         FROM tasks
         WHERE task_id = ? AND business_id = ?
         LIMIT 1`,
        [taskId, businessId]
    );

    return rows[0] || null;
};

module.exports = {
    createKPI,
    getKPIById,
    getKPIsByBusiness,
    getKPIsByUser,
    updateKPI,
    deleteKPI,
    getActiveUserById,
    getTaskById
};
