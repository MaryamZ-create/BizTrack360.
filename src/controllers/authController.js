
const { db } = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Login user
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: 'Valid email and password are required.'
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Find user by email
        const [users] = await db.execute(
            `SELECT user_id, business_id, department_id,
                    full_name, email, password_hash, role, status
             FROM users
             WHERE email = ?
             LIMIT 1`,
            [normalizedEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const user = users[0];

        // Check account status
        if (user.status !== 'active') {
            return res.status(403).json({
                success: false,
                message: 'Your account is not active.'
            });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        // Validate JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not configured.');
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: user.user_id,
                businessId: user.business_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Send response
        res.status(200).json({
            success: true,
            message: 'Login successful.',
            data: {
                token,
                user: {
                    user_id: user.user_id,
                    business_id: user.business_id,
                    department_id: user.department_id,
                    full_name: user.full_name,
                    email: user.email,
                    role: user.role
                }
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { login };
