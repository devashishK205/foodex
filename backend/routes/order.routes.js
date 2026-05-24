import express from 'express';
import isAuth from '../middlerwares/isAuth.js';
import {
    createOrder,
    getShopOrders,
    getCustomerOrders,
    updateOrderStatus,
    getShopStats,
    getAvailableDeliveries,
    acceptDelivery,
    completeDelivery,
    getMyDeliveries,
    assignDeliveryPartner
} from '../controllers/order.controllers.js';

const orderRouter = express.Router();

// Customer routes
orderRouter.post("/create", isAuth, createOrder);
orderRouter.get("/customer", isAuth, getCustomerOrders);

// Owner routes - specific routes MUST come before dynamic /:orderId routes
orderRouter.get("/shop/stats", isAuth, getShopStats);
orderRouter.get("/shop", isAuth, getShopOrders);
orderRouter.put("/:orderId/status", isAuth, updateOrderStatus);
orderRouter.put("/:orderId/assign-delivery", isAuth, assignDeliveryPartner);

// Delivery routes - specific routes before dynamic ones
orderRouter.get("/delivery/available", isAuth, getAvailableDeliveries);
orderRouter.get("/delivery/my-tasks", isAuth, getMyDeliveries);
orderRouter.put("/delivery/:orderId/accept", isAuth, acceptDelivery);
orderRouter.put("/delivery/:orderId/complete", isAuth, completeDelivery);

export default orderRouter;