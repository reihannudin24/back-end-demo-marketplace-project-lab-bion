const { body } = require('express-validator');

const createOrderValidator = [
    body('items')
        .isArray({ min: 1 })
        .withMessage('Order must have at least one item'),
    body('items.*.product')
        .notEmpty()
        .withMessage('Product ID is required')
        .isMongoId()
        .withMessage('Invalid product ID'),
    body('items.*.quantity')
        .notEmpty()
        .withMessage('Quantity is required')
        .isInt({ min: 1 })
        .withMessage('Quantity must be at least 1'),
    body('customerName')
        .notEmpty()
        .withMessage('Customer name is required')
        .trim(),
    body('address')
        .notEmpty()
        .withMessage('Address is required')
        .trim(),
    body('phone')
        .notEmpty()
        .withMessage('Phone number is required')
        .trim(),
    body('notes')
        .optional()
        .trim(),
    body('paymentMethod')
        .optional()
        .isIn(['cash', 'credit_card', 'bank_transfer', 'e_wallet', 'whatsapp'])
        .withMessage('Invalid payment method')
];

const updateOrderStatusValidator = [
    body('status')
        .optional()
        .isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
        .withMessage('Invalid order status'),
    body('paymentStatus')
        .optional()
        .isIn(['pending', 'paid', 'failed', 'refunded'])
        .withMessage('Invalid payment status')
];

module.exports = {
    createOrderValidator,
    updateOrderStatusValidator
};
