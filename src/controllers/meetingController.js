
const meetingService = require('../services/meetingService');
const activityLogService = require('../services/activityLogService');

// Create a new meeting
const createMeeting = async (req, res, next) => {
    try {
        const meeting = await meetingService.createMeeting(
            req.body,
            req.user
        );

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'meeting.created',
            entity_type: 'meeting',
            entity_id: meeting.meeting_id,
            details: { title: meeting.title },
            ip_address: req.ip
        });

        res.status(201).json({
            success: true,
            message: 'Meeting created successfully.',
            data: meeting
        });
    } catch (error) {
        next(error);
    }
};

// Get all meetings
const getMeetings = async (req, res, next) => {
    try {
        const filters = {
            status: req.query.status,
            organizerUserId: req.query.organizerUserId,
            startDateFrom: req.query.startDateFrom,
            startDateTo: req.query.startDateTo,
            limit: req.query.limit ? Number(req.query.limit) : undefined,
            offset: req.query.offset ? Number(req.query.offset) : undefined
        };

        const meetings = await meetingService.getMeetings(
            req.user,
            filters
        );

        res.status(200).json({
            success: true,
            message: 'Meetings retrieved successfully.',
            data: meetings
        });
    } catch (error) {
        next(error);
    }
};

// Get meeting details
const getMeetingById = async (req, res, next) => {
    try {
        const meeting = await meetingService.getMeetingById(
            req.params.id,
            req.user
        );

        if (!meeting) {
            return res.status(404).json({
                success: false,
                message: 'Meeting not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Meeting retrieved successfully.',
            data: meeting
        });
    } catch (error) {
        next(error);
    }
};

// Update meeting
const updateMeeting = async (req, res, next) => {
    try {
        const meeting = await meetingService.updateMeeting(
            req.params.id,
            req.body,
            req.user
        );

        if (!meeting) {
            return res.status(404).json({
                success: false,
                message: 'Meeting not found.'
            });
        }

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'meeting.updated',
            entity_type: 'meeting',
            entity_id: meeting.meeting_id,
            details: { title: meeting.title },
            ip_address: req.ip
        });

        res.status(200).json({
            success: true,
            message: 'Meeting updated successfully.',
            data: meeting
        });
    } catch (error) {
        next(error);
    }
};

// Add participant to a meeting
const addMeetingParticipant = async (req, res, next) => {
    try {
        const participant = await meetingService.addMeetingParticipant(
            req.params.id,
            req.body.user_id,
            req.body.attendance_status || 'invited',
            req.user
        );

        if (!participant) {
            return res.status(404).json({
                success: false,
                message: 'Meeting not found.'
            });
        }

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'meeting.participant_added',
            entity_type: 'meeting',
            entity_id: Number(req.params.id),
            details: {
                participant_user_id: Number(req.body.user_id)
            },
            ip_address: req.ip
        });

        res.status(201).json({
            success: true,
            message: 'Meeting participant added successfully.',
            data: participant
        });
    } catch (error) {
        next(error);
    }
};

// Update participant attendance status
const updateParticipantStatus = async (req, res, next) => {
    try {
        const participant = await meetingService.updateParticipantStatus(
            req.params.id,
            req.params.userId,
            req.body.attendance_status,
            req.user
        );

        if (!participant) {
            return res.status(404).json({
                success: false,
                message: 'Meeting or participant not found.'
            });
        }

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'meeting.participant_status_updated',
            entity_type: 'meeting',
            entity_id: Number(req.params.id),
            details: {
                participant_user_id: Number(req.params.userId),
                attendance_status: req.body.attendance_status
            },
            ip_address: req.ip
        });

        res.status(200).json({
            success: true,
            message: 'Participant attendance updated successfully.',
            data: participant
        });
    } catch (error) {
        next(error);
    }
};

// Remove participant from a meeting
const removeMeetingParticipant = async (req, res, next) => {
    try {
        const removed = await meetingService.removeMeetingParticipant(
            req.params.id,
            req.params.userId,
            req.user
        );

        if (removed === null) {
            return res.status(404).json({
                success: false,
                message: 'Meeting not found.'
            });
        }

        if (!removed) {
            return res.status(404).json({
                success: false,
                message: 'Meeting participant not found.'
            });
        }

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'meeting.participant_removed',
            entity_type: 'meeting',
            entity_id: Number(req.params.id),
            details: {
                participant_user_id: Number(req.params.userId)
            },
            ip_address: req.ip
        });

        res.status(200).json({
            success: true,
            message: 'Meeting participant removed successfully.'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createMeeting,
    getMeetings,
    getMeetingById,
    updateMeeting,
    addMeetingParticipant,
    updateParticipantStatus,
    removeMeetingParticipant
};
