const express = require('express');
const router = express.Router();

router.get('/ar/preview/:productId', (req, res) => {
    const productId = req.params.productId;
    // Assuming you have a function to fetch product data
    // const productData = fetchProductData(productId);
    // For demonstration, using a mock object
    const productData = {
        id: productId,
        name: 'Sample AR Product',
        description: 'This is a sample product for AR preview.',
        modelUrl: 'https://example.com/models/sample.glb'
    };
    res.json(productData);
});

module.exports = router;