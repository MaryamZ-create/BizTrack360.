
const { db } = require('../config/db');

// Fields allowed for document metadata updates
const ALLOWED_UPDATE_FIELDS = [
    'document_name'
];

// Create document record
const createDocument = async (documentData) => {
    const {
        business_id,
        owner_user_id,
        document_name,
        file_name,
        storage_path,
        mime_type,
        file_size_bytes
    } = documentData;

    const [result] = await db.execute(
        `INSERT INTO documents (
            business_id,
            owner_user_id,
            document_name,
            file_name,
            storage_path,
            mime_type,
            file_size_bytes
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            business_id,
            owner_user_id,
            document_name,
            file_name,
            storage_path,
            mime_type,
            file_size_bytes
        ]
    );

    return getDocumentById(result.insertId, business_id);
};

// Get document by ID within a business
const getDocumentById = async (documentId, businessId) => {
    const [rows] = await db.execute(
        `SELECT *
         FROM documents
         WHERE document_id = ?
           AND business_id = ?
         LIMIT 1`,
        [documentId, businessId]
    );

    return rows[0] || null;
};

// Get documents belonging to a business
const getDocumentsByBusiness = async (businessId, filters = {}) => {
    const conditions = ['business_id = ?'];
    const values = [businessId];

    if (filters.ownerUserId !== undefined) {
        conditions.push('owner_user_id = ?');
        values.push(filters.ownerUserId);
    }

    const limit = filters.limit !== undefined
        ? filters.limit
        : 50;

    const offset = filters.offset !== undefined
        ? filters.offset
        : 0;

    values.push(limit, offset);

    const [rows] = await db.execute(
        `SELECT *
         FROM documents
         WHERE ${conditions.join(' AND ')}
         ORDER BY uploaded_at DESC
         LIMIT ? OFFSET ?`,
        values
    );

    return rows;
};

// Update document metadata
const updateDocument = async (
    documentId,
    businessId,
    updateData
) => {
    if (
        !updateData ||
        typeof updateData !== 'object' ||
        Array.isArray(updateData)
    ) {
        throw new Error('Invalid document update data.');
    }

    const fields = Object.keys(updateData).filter(
        field => ALLOWED_UPDATE_FIELDS.includes(field)
    );

    if (fields.length === 0) {
        return getDocumentById(documentId, businessId);
    }

    const setClause = fields
        .map(field => `${field} = ?`)
        .join(', ');

    const values = fields.map(field => updateData[field]);

    values.push(documentId, businessId);

    await db.execute(
        `UPDATE documents
         SET ${setClause}
         WHERE document_id = ?
           AND business_id = ?`,
        values
    );

    return getDocumentById(documentId, businessId);
};

// Delete document record
const deleteDocument = async (documentId, businessId) => {
    const [result] = await db.execute(
        `DELETE FROM documents
         WHERE document_id = ?
           AND business_id = ?`,
        [documentId, businessId]
    );

    return result.affectedRows > 0;
};

// Verify active user in the same business
const getActiveUserById = async (userId, businessId) => {
    const [rows] = await db.execute(
        `SELECT user_id, business_id, status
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
    createDocument,
    getDocumentById,
    getDocumentsByBusiness,
    updateDocument,
    deleteDocument,
    getActiveUserById
};
