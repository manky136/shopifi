import express from 'express';

const router = express.Router();

const products = [
  { id: 'p1', title: 'Classic T-Shirt', price: 19.99, description: 'Comfortable cotton tee' },
  { id: 'p2', title: 'Running Shoes', price: 79.99, description: 'Professional running shoes' },
  { id: 'p3', title: 'Coffee Mug', price: 9.5, description: 'Ceramic coffee mug' },
  { id: 'p4', title: 'Backpack', price: 49.99, description: 'Durable travel backpack' },
  { id: 'p5', title: 'Wireless Headphones', price: 89.99, description: 'Noise-cancelling headphones' },
  { id: 'p6', title: 'Smartwatch', price: 199.99, description: 'Smart fitness watch' },
  { id: 'p7', title: 'USB-C Cable', price: 12.99, description: 'Fast charging cable' },
  { id: 'p8', title: 'Phone Case', price: 24.99, description: 'Protective phone case' },
  { id: 'p9', title: 'Screen Protector', price: 14.99, description: 'Tempered glass protector' },
  { id: 'p10', title: 'Portable Charger', price: 34.99, description: '20000mAh power bank' },
  { id: 'p11', title: 'Wireless Mouse', price: 29.99, description: 'Ergonomic mouse' },
  { id: 'p12', title: 'USB Hub', price: 39.99, description: '7-port USB hub' }
];

router.get('/', (req, res) => {
  res.json(products);
});

router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

export default router;