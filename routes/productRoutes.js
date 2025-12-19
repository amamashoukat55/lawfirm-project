const express = require('express');
const multer = require('multer');
const Product = require('../models/Product');
const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Create product with image
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const product = new Product({
            ...req.body,
            image: req.file ? req.file.filename : null
        });
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;
const fs = require('fs');
const path = require('path');

router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        // Optional cleanup: delete image file
        if (product.image) {
            const filePath = path.join(__dirname, '../uploads/', product.image);
            fs.unlink(filePath, err => {
                if (err) console.error('Failed to delete image:', err);
            });
        }

        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
