
const express = require('express');
const router = express.Router();

const meetingController = require('../controllers/meetingController');
const authMiddleware = require('../middleware/authMiddleware');

// All meeting routes require authentication
router.use(authMiddleware);

// Meeting management
router.post('/', meetingController.createMeeting);
router.get('/', meetingController.getMeetings);
router.get('/:id', meetingController.getMeetingById);
router.patch('/:id', meetingController.updateMeeting);

// Meeting participants
router.post('/:id/participants', meetingController.addMeetingParticipant);
router.patch(
    '/:id/participants/:userId',
    meetingController.updateParticipantStatus
);
router.delete(
    '/:id/participants/:userId',
    meetingController.removeMeetingParticipant
);

module.exports = router;
