const { body } = require('express-validator');

const createProductValidator = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Product name is required')
        .isLength({ max: 200 })
        .withMessage('Product name cannot exceed 200 characters'),
    body('price')
        .notEmpty()
        .withMessage('Price is required')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    body('stock')
        .notEmpty()
        .withMessage('Stock is required')
        .isInt({ min: 0 })
        .withMessage('Stock must be a non-negative integer'),
    body('category')
        .notEmpty()
        .withMessage('Category is required')
        .isIn(['electronics', 'fashion', 'books', 'food', 'other'])
        .withMessage('Invalid category'),
    body('description')
        .notEmpty()
        .withMessage('Description is required')
        .isLength({ max: 2000 })
        .withMessage('Description cannot exceed 2000 characters'),
    body('isFeatured')
        .optional()
        .isBoolean()
        .withMessage('isFeatured must be a boolean')
];

const updateProductValidator = [
    body('name')
        .optional()
        .trim()
        .isLength({ max: 200 })
        .withMessage('Product name cannot exceed 200 characters'),
    body('price')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
    body('stock')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Stock must be a non-negative integer'),
    body('category')
        .optional()
        .isIn(['electronics', 'fashion', 'books', 'food', 'other'])
        .withMessage('Invalid category'),
    body('isFeatured')
        .optional()
        .isBoolean()
        .withMessage('isFeatured must be a boolean')
];

module.exports = {
    createProductValidator,
    updateProductValidator
};
