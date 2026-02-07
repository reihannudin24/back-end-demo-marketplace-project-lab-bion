const express = require('express');
const router = express.Router();
const {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrderStatus,
    cancelOrder
} = require('../controllers/orderController');
const { protect, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const {
    createOrderValidator,
    updateOrderStatusValidator
} = require('../validators/orderValidator');

// All routes require authentication
router.use(protect);

router.route('/')
    .get(getAllOrders)
    .post(createOrderValidator, validate, createOrder);

router.route('/:id')
    .get(getOrderById)
    .put(authorize('admin'), updateOrderStatusValidator, validate, updateOrderStatus)
    .delete(cancelOrder);

module.exports = router;
