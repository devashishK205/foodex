import Order from "../models/order.model.js";
import Shop from "../models/shop.model.js";
import Item from "../models/item.model.js";
import User from "../models/user.model.js";

// Create a new order
export const createOrder = async (req, res) => {
    try {
        const { shopId, items, deliveryAddress, paymentMethod, orderNotes } = req.body;

        // Validate shop exists
        const shop = await Shop.findById(shopId);
        if (!shop) {
            return res.status(404).json({ message: "Shop not found" });
        }

        // Calculate total amount and validate items
        let totalAmount = 0;
        const orderItems = [];

        for (const orderItem of items) {
            const item = await Item.findById(orderItem.itemId);
            if (!item) {
                return res.status(404).json({ message: `Item ${orderItem.itemId} not found` });
            }

            const itemTotal = item.price * orderItem.quantity;
            totalAmount += itemTotal;

            orderItems.push({
                item: orderItem.itemId,
                quantity: orderItem.quantity,
                price: item.price
            });
        }

        const order = await Order.create({
            customer: req.userId,
            shop: shopId,
            items: orderItems,
            totalAmount,
            deliveryAddress,
            paymentMethod: paymentMethod || "cash",
            paymentStatus: paymentMethod === 'card' || paymentMethod === 'online' ? 'paid' : 'pending',
            orderNotes
        });

        res.status(201).json(order);
    } catch (error) {
        console.error("Create order error:", error);
        res.status(500).json({ message: "Failed to create order" });
    }
};

// Get orders for a shop (for owners)
export const getShopOrders = async (req, res) => {
    try {
        const shop = await Shop.findOne({ owner: req.userId });
        if (!shop) {
            return res.status(404).json({ message: "Shop not found" });
        }

        const orders = await Order.find({ shop: shop._id })
            .populate("customer", "fullName email mobile")
            .populate("items.item", "name price")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (error) {
        console.error("Get shop orders error details:", error);
        res.status(500).json({ 
            message: "Failed to fetch orders", 
            error: error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

// Get orders for a customer
export const getCustomerOrders = async (req, res) => {
    try {
        const orders = await Order.find({ customer: req.userId })
            .populate("shop", "name address image")
            .populate("items.item", "name price")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (error) {
        console.error("Get customer orders error:", error);
        res.status(500).json({ message: "Failed to fetch orders" });
    }
};

// Update order status (for owners)
export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const shop = await Shop.findOne({ owner: req.userId });
        if (!shop) {
            return res.status(404).json({ message: "Shop not found" });
        }

        const order = await Order.findOneAndUpdate(
            { _id: orderId, shop: shop._id },
            { status },
            { new: true }
        ).populate("customer", "fullName email mobile")
         .populate("items.item", "name price");

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json(order);
    } catch (error) {
        console.error("Update order status error:", error);
        res.status(500).json({ message: "Failed to update order status" });
    }
};

// Get shop statistics (for owners)
export const getShopStats = async (req, res) => {
    try {
        const shop = await Shop.findOne({ owner: req.userId });
        if (!shop) {
            return res.status(404).json({ message: "Shop not found" });
        }

        // Get today's date range
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Today's orders and sales
        const todayOrders = await Order.find({
            shop: shop._id,
            createdAt: { $gte: today, $lt: tomorrow }
        });

        const todaySales = todayOrders.reduce((sum, order) => sum + order.totalAmount, 0);

        // Total orders
        const totalOrders = await Order.countDocuments({ shop: shop._id });

        // Total customers (unique customers who ordered)
        const uniqueCustomers = await Order.distinct("customer", { shop: shop._id });
        const totalCustomers = uniqueCustomers.length;

        // Active menu items
        const activeMenuItems = shop.items ? shop.items.length : 0;

        res.status(200).json({
            todaySales,
            totalOrders,
            totalCustomers,
            activeMenuItems,
            todayOrderCount: todayOrders.length
        });
    } catch (error) {
        console.error("Get shop stats error:", error);
        res.status(500).json({ message: "Failed to fetch shop statistics" });
    }
};

// =======================
// DELIVERY CONTROLLERS
// =======================

// Get all available orders (ready and not taken yet)
export const getAvailableDeliveries = async (req, res) => {
    try {
        const availableOrders = await Order.find({
            status: "ready", // Only ready to be picked up
            deliveryPartner: { $exists: false }
        })
        .populate("shop", "name address city")
        .populate("customer", "fullName mobile email")
        .populate("items.item", "name price")
        .sort({ createdAt: 1 });

        res.status(200).json(availableOrders);
    } catch (error) {
        console.error("Get available deliveries error:", error);
        res.status(500).json({ message: "Failed to fetch available deliveries" });
    }
};

// Get orders assigned to specific delivery person
export const getMyDeliveries = async (req, res) => {
    try {
        const myOrders = await Order.find({
            deliveryPartner: req.userId,
            status: { $in: ["dispatched", "delivered"] }
        })
        .populate("shop", "name address city")
        .populate("customer", "fullName mobile email")
        .populate("items.item", "name price")
        .sort({ updatedAt: -1 });

        res.status(200).json(myOrders);
    } catch (error) {
        console.error("Get my deliveries error:", error);
        res.status(500).json({ message: "Failed to fetch my deliveries" });
    }
};

// Accept a delivery (Assign)
export const acceptDelivery = async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findOneAndUpdate(
            { _id: orderId, status: "ready", deliveryPartner: { $exists: false } },
            { 
                status: "dispatched",
                deliveryPartner: req.userId 
            },
            { new: true }
        ).populate("shop", "name address city")
         .populate("customer", "fullName mobile email")
         .populate("items.item", "name price");

        if (!order) {
            return res.status(400).json({ message: "Order is no longer available or not found" });
        }

        res.status(200).json(order);
    } catch (error) {
        console.error("Accept delivery error:", error);
        res.status(500).json({ message: "Failed to accept delivery" });
    }
};

// Complete a delivery
export const completeDelivery = async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findOneAndUpdate(
            { _id: orderId, deliveryPartner: req.userId, status: "dispatched" },
            { 
                status: "delivered",
                paymentStatus: "paid" // Ensure it's paid (if it was COD, now it is collected)
            },
            { new: true }
        ).populate("shop", "name address city")
         .populate("customer", "fullName mobile email")
         .populate("items.item", "name price");

        if (!order) {
            return res.status(400).json({ message: "Order not found or unauthorized" });
        }

        res.status(200).json(order);
    } catch (error) {
        console.error("Complete delivery error:", error);
        res.status(500).json({ message: "Failed to complete delivery" });
    }
};

// Assign a delivery partner (for owners/admin)
export const assignDeliveryPartner = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { deliveryPartnerId } = req.body;

        const shop = await Shop.findOne({ owner: req.userId });
        if (!shop) {
            return res.status(404).json({ message: "Shop not found" });
        }

        const order = await Order.findOneAndUpdate(
            { _id: orderId, shop: shop._id },
            { 
                deliveryPartner: deliveryPartnerId,
                status: "dispatched" // Mark as out for delivery when assigned
            },
            { new: true }
        ).populate("customer", "fullName email mobile")
         .populate("deliveryPartner", "fullName mobile email")
         .populate("items.item", "name price");

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json(order);
    } catch (error) {
        console.error("Assign delivery partner error:", error);
        res.status(500).json({ message: "Failed to assign delivery partner" });
    }
};