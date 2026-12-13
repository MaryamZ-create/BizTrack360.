
const meetingRepository = require('../repositories/meetingRepository');
const notificationRepository = require('../repositories/notificationRepository');

// Allowed meeting statuses
const allowedStatuses = [
    'scheduled',
    'completed',
    'cancelled'
];

// Allowed participant attendance statuses
const allowedAttendanceStatuses = [
    'invited',
    'accepted',
    'declined',
    'attended',
    'absent'
];

// Fields allowed when creating or updating a meeting
const allowedMeetingFields = [
    'title',
    'description',
    'location',
    'start_at',
    'end_at',
    'status'
];

// Create meeting errors with HTTP status codes
const createMeetingError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// Check user permissions
const canManageMeetings = (role) => {
    return ['administrator', 'business_owner', 'manager'].includes(role);
};

// Validate and normalize datetime
const normalizeDateTime = (dateTime) => {
    if (typeof dateTime !== 'string') {
        return null;
    }

    const match = dateTime.match(
        /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/
    );

    if (!match) {
        return null;
    }

    const [, year, month, day, hour, minute, second = '00'] = match;

    const date = new Date(Date.UTC(
        Number(year),
        Number(month) - 1,
        Number(day),
        Number(hour),
        Number(minute),
        Number(second)
    ));

    if (
        date.getUTCFullYear() !== Number(year) ||
        date.getUTCMonth() !== Number(month) - 1 ||
        date.getUTCDate() !== Number(day) ||
        Number(hour) > 23 ||
        Number(minute) > 59 ||
        Number(second) > 59
    ) {
        return null;
    }

    return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
};

// Validate meeting data
const validateMeetingData = (meetingData, isUpdate = false) => {

    if (
        !meetingData ||
        typeof meetingData !== 'object' ||
        Array.isArray(meetingData)
    ) {
        return 'Invalid meeting data.';
    }

    if (isUpdate && Object.keys(meetingData).length === 0) {
        return 'At least one field is required to update a meeting.';
    }

    const invalidFields = Object.keys(meetingData).filter(
        field => !allowedMeetingFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return `Invalid meeting fields: ${invalidFields.join(', ')}`;
    }

    const {
        title,
        description,
        location,
        start_at,
        end_at,
        status
    } = meetingData;

    if (!isUpdate || title !== undefined) {
        if (!title || typeof title !== 'string' || !title.trim()) {
            return 'Meeting title is required.';
        }

        if (title.trim().length > 180) {
            return 'Meeting title cannot exceed 180 characters.';
        }
    }

    if (
        description !== undefined &&
        description !== null &&
        typeof description !== 'string'
    ) {
        return 'Description must be text.';
    }

    if (
        location !== undefined &&
        location !== null &&
        (typeof location !== 'string' || location.length > 255)
    ) {
        return 'Location must be text and cannot exceed 255 characters.';
    }

    if (status !== undefined && !allowedStatuses.includes(status)) {
        return 'Invalid meeting status.';
    }

    if (start_at !== undefined && !normalizeDateTime(start_at)) {
        return 'Invalid meeting start date and time.';
    }

    if (end_at !== undefined && !normalizeDateTime(end_at)) {
        return 'Invalid meeting end date and time.';
    }

    if (!isUpdate && (start_at === undefined || end_at === undefined)) {
        return 'Meeting start and end date/time are required.';
    }

    const normalizedStart = start_at !== undefined
        ? normalizeDateTime(start_at)
        : null;

    const normalizedEnd = end_at !== undefined
        ? normalizeDateTime(end_at)
        : null;

    if (
        normalizedStart &&
        normalizedEnd &&
        normalizedEnd <= normalizedStart
    ) {
        return 'Meeting end time must be later than start time.';
    }

    return null;
};

// Create meeting
const createMeeting = async (meetingData, user) => {

    if (!canManageMeetings(user.role)) {
        throw createMeetingError(
            'You are not authorized to create meetings.',
            403
        );
    }

    const validationError = validateMeetingData(meetingData);

    if (validationError) {
        throw createMeetingError(validationError);
    }

    const organizer = await meetingRepository.getActiveUserById(
        user.userId,
        user.businessId
    );

    if (!organizer) {
        throw createMeetingError('Active meeting organizer not found.', 403);
    }

    return meetingRepository.createMeeting({
        business_id: user.businessId,
        organizer_user_id: user.userId,
        title: meetingData.title.trim(),
        description: meetingData.description ?? null,
        location: meetingData.location ?? null,
        start_at: normalizeDateTime(meetingData.start_at),
        end_at: normalizeDateTime(meetingData.end_at),
        status: meetingData.status || 'scheduled'
    });
};

// Get meetings
const getMeetings = async (user, filters = {}) => {

    if (canManageMeetings(user.role)) {
        return meetingRepository.getMeetingsByBusiness(
            user.businessId,
            filters
        );
    }

    if (['employee', 'investor'].includes(user.role)) {
        return meetingRepository.getMeetingsByParticipant(
            user.userId,
            user.businessId
        );
    }

    throw createMeetingError(
        'You are not authorized to view meetings.',
        403
    );
};

// Get meeting details
const getMeetingById = async (meetingId, user) => {

    const meeting = await meetingRepository.getMeetingById(
        meetingId,
        user.businessId
    );

    if (!meeting) {
        return null;
    }

    if (!canManageMeetings(user.role)) {

        if (!['employee', 'investor'].includes(user.role)) {
            throw createMeetingError(
                'You are not authorized to view this meeting.',
                403
            );
        }

        const participant = await meetingRepository.getMeetingParticipant(
            meetingId,
            user.userId
        );

        if (!participant) {
            throw createMeetingError(
                'You are not authorized to access this meeting.',
                403
            );
        }
    }

    return meeting;
};

// Update meeting
const updateMeeting = async (meetingId, updateData, user) => {

    if (!canManageMeetings(user.role)) {
        throw createMeetingError(
            'You are not authorized to update meetings.',
            403
        );
    }

    const meeting = await meetingRepository.getMeetingById(
        meetingId,
        user.businessId
    );

    if (!meeting) {
        return null;
    }

    const validationError = validateMeetingData(updateData, true);

    if (validationError) {
        throw createMeetingError(validationError);
    }

    const startAt = updateData.start_at !== undefined
        ? normalizeDateTime(updateData.start_at)
        : meeting.start_at;

    const endAt = updateData.end_at !== undefined
        ? normalizeDateTime(updateData.end_at)
        : meeting.end_at;

    if (endAt <= startAt) {
        throw createMeetingError(
            'Meeting end time must be later than start time.'
        );
    }

    const normalizedData = { ...updateData };

    if (updateData.title !== undefined) {
        normalizedData.title = updateData.title.trim();
    }

    if (updateData.start_at !== undefined) {
        normalizedData.start_at = normalizeDateTime(updateData.start_at);
    }

    if (updateData.end_at !== undefined) {
        normalizedData.end_at = normalizeDateTime(updateData.end_at);
    }

    return meetingRepository.updateMeeting(
        meetingId,
        user.businessId,
        normalizedData
    );
};

// Add participant to a meeting
const addMeetingParticipant = async (
    meetingId,
    participantUserId,
    attendanceStatus = 'invited',
    user
) => {

    if (!canManageMeetings(user.role)) {
        throw createMeetingError(
            'You are not authorized to add meeting participants.',
            403
        );
    }

    const meeting = await meetingRepository.getMeetingById(
        meetingId,
        user.businessId
    );

    if (!meeting) {
        return null;
    }

    if (
        !Number.isInteger(Number(participantUserId)) ||
        Number(participantUserId) <= 0
    ) {
        throw createMeetingError('Invalid participant user ID.');
    }

    if (!allowedAttendanceStatuses.includes(attendanceStatus)) {
        throw createMeetingError('Invalid attendance status.');
    }

    const participant = await meetingRepository.getActiveUserById(
        participantUserId,
        user.businessId
    );

    if (!participant) {
        throw createMeetingError(
            'Participant not found or inactive in this business.'
        );
    }

    const addedParticipant = await meetingRepository.addMeetingParticipant(
        meetingId,
        participantUserId,
        attendanceStatus
    );

    // Generate notification for the meeting participant
    await notificationRepository.createNotification({
        user_id: participantUserId,
        task_id: null,
        meeting_id: meetingId,
        title: 'New Meeting Invitation',
        message: `You have been invited to the meeting: ${meeting.title}`,
        notification_type: 'meeting_invitation'
    });

    return addedParticipant;
};

// Update participant attendance status
const updateParticipantStatus = async (
    meetingId,
    participantUserId,
    attendanceStatus,
    user
) => {

    const meeting = await meetingRepository.getMeetingById(
        meetingId,
        user.businessId
    );

    if (!meeting) {
        return null;
    }

    const participant = await meetingRepository.getMeetingParticipant(
        meetingId,
        participantUserId
    );

    if (!participant) {
        return null;
    }

    if (!allowedAttendanceStatuses.includes(attendanceStatus)) {
        throw createMeetingError('Invalid attendance status.');
    }

    if (!canManageMeetings(user.role)) {

        if (
            !['employee', 'investor'].includes(user.role) ||
            Number(participantUserId) !== Number(user.userId)
        ) {
            throw createMeetingError(
                'You are not authorized to update this participant.',
                403
            );
        }

        if (!['accepted', 'declined'].includes(attendanceStatus)) {
            throw createMeetingError(
                'Participants can only accept or decline invitations.',
                403
            );
        }
    }

    return meetingRepository.updateParticipantStatus(
        meetingId,
        participantUserId,
        attendanceStatus
    );
};

// Remove participant from a meeting
const removeMeetingParticipant = async (
    meetingId,
    participantUserId,
    user
) => {

    if (!canManageMeetings(user.role)) {
        throw createMeetingError(
            'You are not authorized to remove meeting participants.',
            403
        );
    }

    const meeting = await meetingRepository.getMeetingById(
        meetingId,
        user.businessId
    );

    if (!meeting) {
        return null;
    }

    return meetingRepository.removeMeetingParticipant(
        meetingId,
        participantUserId
    );
};

module.exports = {
    validateMeetingData,
    createMeeting,
    getMeetings,
    getMeetingById,
    updateMeeting,
    addMeetingParticipant,
    updateParticipantStatus,
    removeMeetingParticipant
};
