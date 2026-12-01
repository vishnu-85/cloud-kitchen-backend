const express = require('express');

const {
  getOrderStatuses,
  getOrderStatusById,
  createOrderStatus,
  updateOrderStatus,
  deleteOrderStatus
} = require('../controllers/order_status.controller');

const router = express.Router();

router.get('/', getOrderStatuses);
router.get('/:id', getOrderStatusById);
router.post('/', createOrderStatus);
router.patch('/:id', updateOrderStatus);
router.delete('/:id', deleteOrderStatus);

module.exports = router;
