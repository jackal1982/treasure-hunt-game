import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { createUser, findUserByUsername } from '../db';
import { signToken } from '../middleware/auth';

const router = Router();

router.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: '請輸入用戶名和密碼' });
    return;
  }
  if (username.length < 2 || username.length > 20) {
    res.status(400).json({ error: '用戶名長度需在 2-20 字之間' });
    return;
  }
  if (password.length < 4) {
    res.status(400).json({ error: '密碼至少需要 4 個字元' });
    return;
  }

  const existing = findUserByUsername.get(username);
  if (existing) {
    res.status(409).json({ error: '用戶名已被使用' });
    return;
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const result = createUser.run(username, passwordHash);
  const token = signToken(result.lastInsertRowid as number);

  res.json({
    token,
    user: { id: result.lastInsertRowid, username },
  });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: '請輸入用戶名和密碼' });
    return;
  }

  const user = findUserByUsername.get(username) as any;
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    res.status(401).json({ error: '用戶名或密碼錯誤' });
    return;
  }

  const token = signToken(user.id);
  res.json({
    token,
    user: { id: user.id, username: user.username },
  });
});

export default router;
