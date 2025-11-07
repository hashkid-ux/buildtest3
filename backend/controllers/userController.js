const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const prisma = new PrismaClient();

/**
 * Get user dashboard data
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @returns {Promise<void>}
 */
const getDashboard = async (req, res) => {
    try {
        // Validate input
        await body('userId').isNumeric().run(req);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const userId = parseInt(req.body.userId, 10);

        // Fetch user data from the database
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                profile: true,
                posts: true,
                comments: true,
            },
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        console.error('Error fetching user dashboard:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    getDashboard,
};