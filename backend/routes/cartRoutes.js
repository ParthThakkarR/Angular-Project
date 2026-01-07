const express = require('express');
const router = express.Router();
const Cart = require('../models/cart');
const Product=require("../models/product");


const calculateTotalPrice = async (items) => {
    let total = 0;
    for (const item of items) {
        const product = await Product.findById(item._id);
        if (product) {
            total += product.price * item.quantity;
        }
    }
    return total;
};

// Get all carts
router.get('/', async (req, res) => {
    try {
        const carts = await Cart.find();
        res.json(carts);
    } catch (error) {
        res.status(500).json({ error: "Error fetching carts", details: error.message });
    }
});


// Get cart by user ID with product details
router.get('/:userId', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            return res.status(404).json({ error: "Cart not found" });
        }

       
        const populatedItems = await Promise.all(cart.items.map(async (item) => {
            const product = await Product.findById(item._id);
            return {
                _id: item._id,
                name: product ? product.name : "Unknown Product", 
                price: product ? product.price : 0, 
                quantity: item.quantity
            };
        }));

        res.json({
            _id: cart._id,
            userId: cart.userId,
            items: populatedItems,
            totalPrice: cart.totalPrice
        });

    } catch (error) {
        res.status(500).json({ error: "Error retrieving cart", details: error.message });
    }
});


// Add item to cart
router.post('/', async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.body.userId });
        if (!cart) {
            cart = new Cart({ userId: req.body.userId, items: [] });
        }

        // Update or add items
        for (const newItem of req.body.items) {
            const existingItem = cart.items.find(item => item._id.equals(newItem._id));
            if (existingItem) {
                existingItem.quantity += newItem.quantity; 
            } else {
                cart.items.push(newItem); 
            }
        }

        cart.totalPrice = await calculateTotalPrice(cart.items);
        await cart.save();
        res.status(201).json({ message: "Cart updated successfully", cart });
    } catch (error) {
        res.status(400).json({ error: "Error updating cart", details: error.message });
    }
});
// Delete cart by user ID

router.delete('/:userId', async (req, res) => {
    try {
        const deletedCart = await Cart.findOneAndDelete({ userId: req.params.userId });
        if (!deletedCart) {
            return res.status(404).json({ error: "Cart not found" });
        }
        console.log("🛒 Cart deleted for user:", req.params.userId);
        res.json({ message: "Cart deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Error deleting cart", details: error.message });
    }
});


router.put('/update', async (req, res) => {
    try {
        const { userId, items } = req.body;

        if (!userId || !Array.isArray(items)) {
            return res.status(400).json({ error: "Invalid cart data" });
        }

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ error: "Cart not found" });
        }

      
        cart.items = items;
        cart.totalPrice = await calculateTotalPrice(items);
        await cart.save();

        res.json({ message: "Cart updated successfully", cart });
    } catch (error) {
        console.error("Error updating cart:", error);
        res.status(500).json({ error: "Failed to update cart", details: error.message });
    }
});


module.exports = router;
