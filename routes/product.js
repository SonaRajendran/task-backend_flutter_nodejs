// routes/product.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const upload = require('../middlewares/upload');
const auth = require('../middlewares/auth');

// Create Product
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      image: req.file?.filename,
      createdBy: req.user.id
    });
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get All Products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
