const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { celebrate, Joi, Segments } = require('celebrate');

/**
 * @typedef {Object} Product
 * @property {number} id - The product ID
 * @property {string} name - The product name
 * @property {string} description - The product description
 * @property {number} price - The product price
 */

/**
 * Get all products
 * @route GET /products
 * @group Products - Product management
 * @returns {Array.<Product>} 200 - An array of products
 * @returns {Error} 500 - Server error
 */
const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

/**
 * Get a product by ID
 * @route GET /products/{id}
 * @group Products - Product management
 * @param {number} id.path.required - The product ID
 * @returns {Product} 200 - The product object
 * @returns {Error} 404 - Product not found
 * @returns {Error} 500 - Server error
 */
const getProductById = celebrate({
  [Segments.PARAMS]: Joi.object().keys({
    id: Joi.number().integer().required(),
  }),
})(async (req, res) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({ where: { id: Number(id) } });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = {
  getProducts,
  getProductById,
};