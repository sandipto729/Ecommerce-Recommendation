const express=require('express');
const routes=express.Router();
const { addProduct, getProducts, getProductById, getRecommendedProducts } = require('../db_controller/product');

routes.post('/add', async (req, res) => {
  try {
    const { name, category, price, description, imageUrl, brand, rating } = req.body;
    
    if (!name || !category || !price) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name, category, and price are required' 
      });
    }

    const result = await addProduct(name, category, price, description, imageUrl, brand, rating);
    
    if (result.success) {
      res.status(201).json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

routes.get('/', async (req, res) => {
  const result = await getProducts();
  res.json(result);
});

routes.get('/:id', async (req, res) => {
  const result = await getProductById(req.params.id);
  res.json(result);
});

routes.get('/:id/recommendations', async (req, res) => {
  const result = await getRecommendedProducts(req.params.id);
  res.json(result);
});

module.exports = routes;