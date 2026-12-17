
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');
const taskRoutes = require('./routes/taskRoutes');
const meetingRoutes = require('./routes/meetingRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const activityLogRoutes = require('./routes/activityLogRoutes');
const kpiRoutes = require('./routes/kpiRoutes');
const financialRecordRoutes = require('./routes/financialRecordRoutes');
const documentRoutes = require('./routes/documentRoutes');

const errorMiddleware = require('./middleware/errorMiddleware');
const { testConnection, db } = require('./config/db');

const app = express();

// CORS configuration
const allowedOrigins = (
    process.env.FRONTEND_ORIGINS || 'http://localhost:5173'
)
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

const corsOptions = {
    origin: (origin, callback) => {
        // Allow requests without an Origin header (e.g. server-to-server)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        const error = new Error('Origin not allowed by CORS.');
        error.statusCode = 403;
        return callback(error);
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Middleware
app.use(express.json());

// Routes
app.use(healthRoutes);
app.use(authRoutes);
app.use(protectedRoutes);

app.use('/api/tasks', taskRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/activity-logs', activityLogRoutes);
app.use('/api/kpis', kpiRoutes);
app.use('/api/financial-records', financialRecordRoutes);
app.use('/api/documents', documentRoutes);

// Handle undefined routes
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

// Error handling
app.use(errorMiddleware);

// Start server after successful database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await testConnection();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            console.log('Allowed frontend origins:', allowedOrigins);
        });
    } catch (error) {
        console.error(error.message);
        await db.end();
        process.exit(1);
    }
};

startServer();
