import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { insertScore, getScoresByUserId } from '../db';

const router = Router();

router.use(authMiddleware);

router.post('/', (req: AuthRequest, res) => {
  const { score, treasureFound, boxesOpened } = req.body;

  if (score === undefined || treasureFound === undefined || boxesOpened === undefined) {
    res.status(400).json({ error: '缺少必要欄位' });
    return;
  }

  insertScore.run(req.userId!, score, treasureFound ? 1 : 0, boxesOpened);
  res.json({ success: true });
});

router.get('/', (req: AuthRequest, res) => {
  const scores = getScoresByUserId.all(req.userId!);
  res.json({ scores });
});

export default router;
