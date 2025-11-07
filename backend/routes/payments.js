const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const { celebrate, Joi } = require('celebrate');
const paymentProcessor = require('./paymentProcessor'); // Assume this is your payment processing module

router.use(bodyParser.json());

router.post('/payments/checkout', celebrate({
  body: Joi.object().keys({
    amount: Joi.number().positive().required(),
    currency: Joi.string().valid('USD', 'EUR', 'GBP').required(),
    paymentMethod: Joi.string().required()
  })
}), async (req, res) => {
  try {
    const paymentDetails = req.body;
    const paymentResult = await paymentProcessor.processPayment(paymentDetails);
    res.status(200).json({ message: 'Payment successful', paymentResult });
  } catch (error) {
    res.status(500).json({ message: 'Payment failed', error: error.message });
  }
});

module.exports = router;