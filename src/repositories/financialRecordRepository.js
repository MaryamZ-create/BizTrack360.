
const { db } = require('../config/db');

// Allowed fields for financial record updates
const ALLOWED_UPDATE_FIELDS = [
    'record_type',
    'category',
    'amount',
    'currency',
    'description',
    'transaction_date'
];

// Create financial record
const createFinancialRecord = async (recordData) => {
    const {
        business_id,
        recorded_by_user_id,
        record_type,
        category,
        amount,
        currency = 'PKR',
        description = null,
        transaction_date
    } = recordData;

    const [result] = await db.execute(
        `INSERT INTO financial_records
        (business_id, recorded_by_user_id, record_type, category,
         amount, currency, description, transaction_date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            business_id,
            recorded_by_user_id,
            record_type,
            category,
            amount,
            currency,
            description,
            transaction_date
        ]
    );

    return getFinancialRecordById(
        result.insertId,
        business_id
    );
};

// Get financial record by ID within a business
const getFinancialRecordById = async (recordId, businessId) => {
    const [rows] = await db.execute(
        `SELECT *
         FROM financial_records
         WHERE financial_record_id = ?
           AND business_id = ?
         LIMIT 1`,
        [recordId, businessId]
    );

    return rows[0] || null;
};

// Get all financial records belonging to a business
const getFinancialRecordsByBusiness = async (
    businessId,
    filters = {}
) => {
    const conditions = ['business_id = ?'];
    const values = [businessId];

    if (filters.recordType !== undefined) {
        conditions.push('record_type = ?');
        values.push(filters.recordType);
    }

    if (filters.category !== undefined) {
        conditions.push('category = ?');
        values.push(filters.category);
    }

    if (filters.dateFrom !== undefined) {
        conditions.push('transaction_date >= ?');
        values.push(filters.dateFrom);
    }

    if (filters.dateTo !== undefined) {
        conditions.push('transaction_date <= ?');
        values.push(filters.dateTo);
    }

    const limit = filters.limit !== undefined
        ? filters.limit
        : 50;

    const offset = filters.offset !== undefined
        ? filters.offset
        : 0;

    const [rows] = await db.execute(
        `SELECT *
         FROM financial_records
         WHERE ${conditions.join(' AND ')}
         ORDER BY transaction_date DESC, created_at DESC
         LIMIT ? OFFSET ?`,
        [...values, limit, offset]
    );

    return rows;
};

// Update financial record
const updateFinancialRecord = async (
    recordId,
    businessId,
    updateData
) => {
    if (
        !updateData ||
        typeof updateData !== 'object' ||
        Array.isArray(updateData)
    ) {
        throw new Error('Invalid financial record update data.');
    }

    const fields = Object.keys(updateData).filter(
        field => ALLOWED_UPDATE_FIELDS.includes(field)
    );

    if (fields.length === 0) {
        throw new Error('No valid fields provided for update.');
    }

    const setClause = fields.map(
        field => `${field} = ?`
    ).join(', ');

    const values = fields.map(field => updateData[field]);

    await db.execute(
        `UPDATE financial_records
         SET ${setClause}
         WHERE financial_record_id = ?
           AND business_id = ?`,
        [...values, recordId, businessId]
    );

    return getFinancialRecordById(recordId, businessId);
};

// Delete financial record
const deleteFinancialRecord = async (recordId, businessId) => {
    const [result] = await db.execute(
        `DELETE FROM financial_records
         WHERE financial_record_id = ?
           AND business_id = ?`,
        [recordId, businessId]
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

module.exports = {
    createFinancialRecord,
    getFinancialRecordById,
    getFinancialRecordsByBusiness,
    updateFinancialRecord,
    deleteFinancialRecord,
    getActiveUserById
};
