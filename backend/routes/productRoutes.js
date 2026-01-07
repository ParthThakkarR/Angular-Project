const express = require('express');
const router = express.Router();
const Product = require('../models/product');

// Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({}, "name description price category images");

const formattedProducts = products.map(product => ({
    ...product._doc, 
    image: product.images.length > 0 ? product.images[0] : null // ✅ Return first image or null
}));

res.json(formattedProducts);

    } catch (error) {
        res.status(500).json({ error: "Error fetching products", details: error.message });
    }
});

// Get product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: "Error fetching product", details: error.message });
    }
});

// Add a new product
router.post('/', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json({ message: "Product added successfully" });
    } catch (error) {
        res.status(400).json({ error: "Error adding product", details: error.message });
    }
});

// Update a product
router.put('/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.json({ message: "Product updated successfully" });
    } catch (error) {
        res.status(400).json({ error: "Error updating product", details: error.message });
    }
});

// Delete a product
router.delete('/:id', async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Error deleting product", details: error.message });
    }
});


router.get('/category/:categoryName', async (req, res) => {
    try {
        const categoryName = req.params.categoryName;
        console.log("Category Requested:", categoryName); 

        if (!categoryName) {
            return res.status(400).json({ message: "Category name is required" });
        }

        
        const products = await Product.find({
            category: { $regex: new RegExp(`^${categoryName}$`, 'i') } 
        });

        if (!products.length) {
            return res.status(404).json({ message: "No products found for this category" });
        }

        res.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});

module.exports = router;
