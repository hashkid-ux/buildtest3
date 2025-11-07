const { PrismaClient } = require('@prisma/client');
const { body, validationResult } = require('express-validator');
const prisma = new PrismaClient();

/**
 * Handles the checkout process for secure payment
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @returns {Promise<void>}
 */
const checkout = async (req, res) => {
  // Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { amount, currency, userId } = req.body;

  try {
    // Check if user exists
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Process payment (dummy logic, replace with actual payment gateway)
    const payment = await prisma.payment.create({
      data: {
        amount,
        currency,
        userId,
        status: 'completed',
        paymentMethod: 'credit_card',
      },
    });

    res.status(201).json({ message: 'Payment successful', payment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  checkout,
};

// Input validation middleware
exports.validateCheckout = [
  body('amount').isNumeric().withMessage('Amount must be a number'),
  body('currency').isString().withMessage('Currency must be a string'),
  body('userId').isUUID().withMessage('User ID must be a valid UUID'),
];