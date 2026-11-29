const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');
const { sign } = require('../middleware/auth');

const router = express.Router();

// 注册
router.post('/register', async (req, res) => {
  const { username, password, nickname } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: '用户名和密码不能为空' });
  }
  if (username.length < 2 || username.length > 20) {
    return res.status(400).json({ error: '用户名长度需在 2-20 之间' });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: '密码至少 4 位' });
  }
  try {
    const [exists] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
    if (exists.length) {
      return res.status(409).json({ error: '用户名已被占用' });
    }
    const hash = await bcrypt.hash(password, 10);
    const [r] = await pool.query(
      'INSERT INTO users (username, password_hash, nickname) VALUES (?, ?, ?)',
      [username, hash, nickname || username]
    );
    const token = sign({ id: r.insertId, username });
    res.json({ token, user: { id: r.insertId, username, nickname: nickname || username } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '注册失败' });
  }
});

// 登录
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: '用户名和密码不能为空' });
  }
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    if (!rows.length) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }
    const token = sign(user);
    res.json({
      token,
      user: { id: user.id, username: user.username, nickname: user.nickname, avatar: user.avatar }
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '登录失败' });
  }
});

module.exports = router;
