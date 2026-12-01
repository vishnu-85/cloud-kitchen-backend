const OrderStatus = require('../models/order_status');

const getOrderStatuses = async (filters = {}) => {
  const query = {};

  if (filters.isActive !== undefined) {
    query.isActive = String(filters.isActive).toLowerCase() === 'true';
  }

  return OrderStatus.find(query).sort({ name: 1 });
};

const getOrderStatusById = async (id) => {
  const orderStatus = await OrderStatus.findById(id);

  if (!orderStatus) {
    throw new Error('Order status not found');
  }

  return orderStatus;
};

const createOrderStatus = async (payload = {}) => {
  const name = String(payload.name || '').trim();

  if (!name) {
    throw new Error('Order status name is required');
  }

  return OrderStatus.create({
    name,
    description: payload.description || '',
    isActive: payload.isActive ?? true
  });
};

const updateOrderStatus = async (id, payload = {}) => {
  const orderStatus = await OrderStatus.findById(id);

  if (!orderStatus) {
    throw new Error('Order status not found');
  }

  if (payload.name !== undefined) {
    const name = String(payload.name).trim();

    if (!name) {
      throw new Error('Order status name cannot be empty');
    }

    orderStatus.name = name;
  }

  if (payload.description !== undefined) {
    orderStatus.description = String(payload.description).trim();
  }

  if (payload.isActive !== undefined) {
    orderStatus.isActive = payload.isActive;
  }

  await orderStatus.save();
  return orderStatus;
};

const deleteOrderStatus = async (id) => {
  const orderStatus = await OrderStatus.findByIdAndDelete(id);

  if (!orderStatus) {
    throw new Error('Order status not found');
  }

  return orderStatus;
};

module.exports = {
  getOrderStatuses,
  getOrderStatusById,
  createOrderStatus,
  updateOrderStatus,
  deleteOrderStatus
};
