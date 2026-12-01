const orderStatusService = require('../services/order_status.service');

const getOrderStatuses = async (req, res) => {
  try {
    const orderStatuses = await orderStatusService.getOrderStatuses(req.query);

    res.status(200).json({
      success: true,
      message: 'Order statuses fetched successfully',
      data: orderStatuses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getOrderStatusById = async (req, res) => {
  try {
    const orderStatus = await orderStatusService.getOrderStatusById(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Order status fetched successfully',
      data: orderStatus
    });
  } catch (error) {
    const status = error.message === 'Order status not found' ? 404 : 400;

    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

const createOrderStatus = async (req, res) => {
  try {
    const orderStatus = await orderStatusService.createOrderStatus(req.body);

    res.status(201).json({
      success: true,
      message: 'Order status created successfully',
      data: orderStatus
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const orderStatus = await orderStatusService.updateOrderStatus(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: orderStatus
    });
  } catch (error) {
    const status = error.message === 'Order status not found' ? 404 : 400;

    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

const deleteOrderStatus = async (req, res) => {
  try {
    const orderStatus = await orderStatusService.deleteOrderStatus(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Order status deleted successfully',
      data: orderStatus
    });
  } catch (error) {
    const status = error.message === 'Order status not found' ? 404 : 400;

    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getOrderStatuses,
  getOrderStatusById,
  createOrderStatus,
  updateOrderStatus,
  deleteOrderStatus
};
