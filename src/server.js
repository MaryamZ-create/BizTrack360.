
require('dotenv').config();

const express = require('express');

const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');
const taskRoutes = require('./routes/taskRoutes');
const meetingRoutes = require('./routes/meetingRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const activityLogRoutes = require('./routes/activityLogRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');
const { testConnection } = require('./config/db');

console.log('NOTIFICATION ROUTES LOADED');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use(healthRoutes);
app.use(authRoutes);
app.use(protectedRoutes);

app.use('/api/tasks', taskRoutes);
app.use('/api/meetings', meetingRoutes);

app.use('/api/notifications', notificationRoutes);
console.log('NOTIFICATION ROUTE MOUNTED');
app.use('/api/activity-logs', activityLogRoutes);
// Handle undefined routes
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

// Error handling
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    testConnection();
});
