
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const taskController = require('../controllers/taskController');

// All task routes require authentication
router.use(authMiddleware);

// Create a task
router.post('/', taskController.createTask);

// Get all accessible tasks
router.get('/', taskController.getTasks);

// Get a specific task
router.get('/:id', taskController.getTaskById);

// Update a task
router.patch('/:id', taskController.updateTask);

// Delete a task
router.delete('/:id', taskController.deleteTask);

module.exports = router;
