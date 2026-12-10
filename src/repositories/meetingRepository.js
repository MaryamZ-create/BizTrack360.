
const { db } = require('../config/db');

// Columns that can be updated through this repository.
const ALLOWED_UPDATE_FIELDS = [
    'title',
    'description',
    'location',
    'start_at',
    'end_at',
    'status'
];

// Columns accepted when creating a meeting.
const ALLOWED_CREATE_FIELDS = [
    'business_id',
    'organizer_user_id',
    'title',
    'description',
    'location',
    'start_at',
    'end_at',
    'status'
];

// Create a new meeting
async function createMeeting(meetingData) {
    if (!meetingData || typeof meetingData !== 'object' || Array.isArray(meetingData)) {
        throw new Error('Invalid meeting data');
    }

    const columns = Object.keys(meetingData).filter(
        key => ALLOWED_CREATE_FIELDS.includes(key)
    );

    const requiredFields = [
        'business_id',
        'organizer_user_id',
        'title',
        'start_at',
        'end_at'
    ];

    for (const field of requiredFields) {
        if (meetingData[field] === undefined || meetingData[field] === null) {
            throw new Error(`Missing required meeting field: ${field}`);
        }
    }

    if (columns.length === 0) {
        throw new Error('No valid meeting fields provided');
    }

    const values = columns.map(column => meetingData[column]);
    const placeholders = columns.map(() => '?').join(', ');

    const sql = `
        INSERT INTO meetings (${columns.join(', ')})
        VALUES (${placeholders})
    `;

    const [result] = await db.execute(sql, values);

    return getMeetingById(result.insertId, meetingData.business_id);
}

// Get one meeting belonging to a business
async function getMeetingById(meetingId, businessId) {
    const sql = `
        SELECT *
        FROM meetings
        WHERE meeting_id = ?
          AND business_id = ?
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [meetingId, businessId]);

    return rows[0] || null;
}

// Get all meetings belonging to a business
async function getMeetingsByBusiness(businessId, filters = {}) {
    const conditions = ['business_id = ?'];
    const values = [businessId];

    if (filters.status) {
        conditions.push('status = ?');
        values.push(filters.status);
    }

    if (filters.organizerUserId) {
        conditions.push('organizer_user_id = ?');
        values.push(filters.organizerUserId);
    }

    if (filters.startDateFrom) {
        conditions.push('start_at >= ?');
        values.push(filters.startDateFrom);
    }

    if (filters.startDateTo) {
        conditions.push('start_at <= ?');
        values.push(filters.startDateTo);
    }

    const limit = Number.isInteger(filters.limit)
        ? Math.min(Math.max(filters.limit, 1), 100)
        : 50;

    const offset = Number.isInteger(filters.offset)
        ? Math.max(filters.offset, 0)
        : 0;

    const sql = `
        SELECT *
        FROM meetings
        WHERE ${conditions.join(' AND ')}
        ORDER BY start_at DESC
        LIMIT ? OFFSET ?
    `;

    values.push(limit, offset);

    const [rows] = await db.execute(sql, values);

    return rows;
}

// Get meetings for a specific participant
async function getMeetingsByParticipant(userId, businessId) {
    const sql = `
        SELECT m.*
        FROM meetings m
        INNER JOIN meeting_participants mp
            ON m.meeting_id = mp.meeting_id
        WHERE mp.user_id = ?
          AND m.business_id = ?
        ORDER BY m.start_at DESC
    `;

    const [rows] = await db.execute(sql, [userId, businessId]);

    return rows;
}

// Update an existing meeting
async function updateMeeting(meetingId, businessId, updateData) {
    if (!updateData || typeof updateData !== 'object' || Array.isArray(updateData)) {
        throw new Error('Invalid update data');
    }

    const fields = Object.keys(updateData).filter(
        key => ALLOWED_UPDATE_FIELDS.includes(key)
    );

    if (fields.length === 0) {
        throw new Error('No valid meeting fields provided for update');
    }

    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = fields.map(field => updateData[field]);

    const sql = `
        UPDATE meetings
        SET ${setClause}
        WHERE meeting_id = ?
          AND business_id = ?
    `;

    await db.execute(sql, [...values, meetingId, businessId]);

    return getMeetingById(meetingId, businessId);
}

// Get an active user belonging to a business
async function getActiveUserById(userId, businessId) {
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
          AND status = 'active'
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [userId, businessId]);

    return rows[0] || null;
}

// Add a participant to a meeting
async function addMeetingParticipant(meetingId, userId, attendanceStatus = 'invited') {
    const sql = `
        INSERT INTO meeting_participants (
            meeting_id,
            user_id,
            attendance_status
        )
        VALUES (?, ?, ?)
    `;

    await db.execute(sql, [meetingId, userId, attendanceStatus]);

    return getMeetingParticipant(meetingId, userId);
}

// Get one meeting participant
async function getMeetingParticipant(meetingId, userId) {
    const sql = `
        SELECT *
        FROM meeting_participants
        WHERE meeting_id = ?
          AND user_id = ?
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [meetingId, userId]);

    return rows[0] || null;
}

// Update participant attendance status
async function updateParticipantStatus(meetingId, userId, attendanceStatus) {
    const sql = `
        UPDATE meeting_participants
        SET attendance_status = ?
        WHERE meeting_id = ?
          AND user_id = ?
    `;

    await db.execute(sql, [attendanceStatus, meetingId, userId]);

    return getMeetingParticipant(meetingId, userId);
}

// Remove a participant from a meeting
async function removeMeetingParticipant(meetingId, userId) {
    const sql = `
        DELETE FROM meeting_participants
        WHERE meeting_id = ?
          AND user_id = ?
    `;

    const [result] = await db.execute(sql, [meetingId, userId]);

    return result.affectedRows > 0;
}

module.exports = {
    createMeeting,
    getMeetingById,
    getMeetingsByBusiness,
    getMeetingsByParticipant,
    updateMeeting,
    getActiveUserById,
    addMeetingParticipant,
    getMeetingParticipant,
    updateParticipantStatus,
    removeMeetingParticipant
};
