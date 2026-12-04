import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'ShopCore API is running',
    data: {
      status: 'ok',
    },
    meta: null,
  });
});

export default router;