const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getMyProducts,
    getFeaturedProducts,
    getNewestProducts
} = require('../controllers/productController');
const { protect } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const {
    createProductValidator,
    updateProductValidator
} = require('../validators/productValidator');

// Public routes
router.get('/featured', getFeaturedProducts);
router.get('/newest', getNewestProducts);
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Protected routes
router.use(protect);
router.get('/seller/my-products', getMyProducts);
router.post('/', createProductValidator, validate, createProduct);
router.put('/:id', updateProductValidator, validate, updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
