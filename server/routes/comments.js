const express = require('express');
const pool = require('../db');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// 评论字段：统一使用 author_*，与详情页前端约定一致
const COMMENT_SELECT = `SELECT c.id, c.trip_id, c.content, c.parent_id, c.created_at,
  c.user_id AS author_id, u.nickname AS author_name, u.avatar AS author_avatar
  FROM comments c JOIN users u ON u.id=c.user_id`;

// 某行程的评论列表（跟随行程可见性：公开行程所有人可读，私密仅作者）
router.get('/trips/:id/comments', optionalAuth, async (req, res) => {
  try {
    const [t] = await pool.query('SELECT user_id, is_public FROM trips WHERE id=?', [req.params.id]);
    if (!t.length) return res.status(404).json({ error: '行程不存在' });
    const uid = req.user ? req.user.id : null;
    if (!t[0].is_public && t[0].user_id !== uid) {
      return res.status(403).json({ error: '该行程为私密，仅作者可见' });
    }
    const [rows] = await pool.query(
      `${COMMENT_SELECT} WHERE c.trip_id=? ORDER BY c.created_at ASC`, [req.params.id]);
    res.json({ list: rows });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '查询失败' });
  }
});

// 发表评论（需登录，且行程对当前用户可见：公开或本人是作者）
router.post('/trips/:id/comments', auth, async (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) return res.status(400).json({ error: '评论内容不能为空' });
  try {
    const [t] = await pool.query('SELECT user_id, is_public FROM trips WHERE id=?', [req.params.id]);
    if (!t.length) return res.status(404).json({ error: '行程不存在' });
    if (!t[0].is_public && t[0].user_id !== req.user.id) {
      return res.status(403).json({ error: '无权评论该私密行程' });
    }
    const [r] = await pool.query(
      'INSERT INTO comments (trip_id, user_id, content) VALUES (?,?,?)',
      [req.params.id, req.user.id, content.trim()]);
    const [rows] = await pool.query(`${COMMENT_SELECT} WHERE c.id=?`, [r.insertId]);
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '评论失败' });
  }
});

// 删除评论（本人）
router.delete('/comments/:id', auth, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT user_id FROM comments WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: '评论不存在' });
    if (rows[0].user_id !== req.user.id) return res.status(403).json({ error: '无权删除' });
    await pool.query('DELETE FROM comments WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '删除失败' });
  }
});

module.exports = router;
