const express = require("express");
const router = express.Router();
const Order = require("../models/order");
const Product = require("../models/product");
const Cart = require("../models/cart");

router.post("/place", async (req, res) => {
    try {
        const { userId, items } = req.body;

        if (!userId || !items || items.length === 0) {
            return res.status(400).json({ error: "Invalid order data." });
        }

        console.log("🔍 Order Data Received from Frontend:", JSON.stringify(req.body, null, 2));

     
        const updatedItems = await Promise.all(items.map(async (item) => {
            const product = await Product.findById(item._id);
            if (!product) {
                console.warn(` Product Not Found for ID: ${item._id}`);
                return { _id: item._id, name: "Unknown Product", price: 0, quantity: item.quantity };
            }

            return {
                _id: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };
        }));

        console.log(" Updated Items with Correct Prices:", JSON.stringify(updatedItems, null, 2));

        
        const totalPrice = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);


        const newOrder = new Order({
            userId,
            items: updatedItems,
            totalPrice: totalPrice,
            status: "Pending",
            createdAt: new Date()
        });

        console.log("Order Before Saving to MongoDB:", JSON.stringify(newOrder, null, 2));

        await newOrder.save();
        console.log("Order Successfully Saved with Correct Total Price!");
        await Cart.findOneAndDelete({ userId });
        console.log(" Cart Cleared for User:", userId);
        res.status(201).json({ message: "Order placed successfully!", order: newOrder });
    } catch (error) {
        console.error(" Error placing order:", error.message);
        res.status(500).json({ error: "Failed to place order", details: error.message });
    }
});


router.get("/user/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const orders = await Order.find({ userId });

        if (!orders || orders.length === 0) {
            return res.status(404).json({ error: "No orders found" });
        }

        console.log(" Orders Retrieved:", JSON.stringify(orders, null, 2));

        res.json({ orders });
    } catch (error) {
        console.error(" Error fetching orders:", error.message);
        res.status(500).json({ error: "Failed to fetch orders", details: error.message });
    }
});

module.exports = router;
