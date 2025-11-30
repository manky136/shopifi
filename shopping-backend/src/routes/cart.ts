import express from 'express';

const router = express.Router();

const carts: any = {};

router.post('/:userId', (req, res) => {
  const { userId } = req.params;
  const { productId, quantity } = req.body;

  if (!carts[userId]) carts[userId] = [];
  const item = carts[userId].find((i: any) => i.productId === productId);

  if (item) {
    item.quantity += quantity;
  } else {
    carts[userId].push({ productId, quantity });
  }

  res.json({ message: 'Item added', cart: carts[userId] });
});

router.get('/:userId', (req, res) => {
  res.json({ cart: carts[req.params.userId] || [] });
});

router.delete('/:userId/:productId', (req, res) => {
  const { userId, productId } = req.params;
  if (carts[userId]) {
    carts[userId] = carts[userId].filter((i: any) => i.productId !== productId);
  }
  res.json({ message: 'Item removed', cart: carts[userId] || [] });
});

export default router;