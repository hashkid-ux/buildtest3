const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { celebrate, Joi, Segments } = require('celebrate');

/**
 * @typedef {Object} ArPreviewRequest
 * @property {number} productId - The product ID for which the AR preview is requested
 */

/**
 * @typedef {Object} ArPreviewResponse
 * @property {string} arModelUrl - The URL to the AR model
 */

/**
 * Fetches the AR preview for a product.
 * @param {import('express').Request} req - The Express request object
 * @param {import('express').Response} res - The Express response object
 * @returns {Promise<void>}
 */
const getArPreview = async (req, res) => {
    try {
        const { productId } = req.params;

        const product = await prisma.product.findUnique({
            where: { id: parseInt(productId, 10) },
            select: { arModelUrl: true },
        });

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.status(200).json({ arModelUrl: product.arModelUrl });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    getArPreview: celebrate({
        [Segments.PARAMS]: Joi.object().keys({
            productId: Joi.number().integer().positive().required(),
        }),
    })(getArPreview),
};