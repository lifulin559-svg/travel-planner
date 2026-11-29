const express = require('express');
const crypto = require('crypto');
const pool = require('../db');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// 活动类型白名单（与前端一致），非法值一律回落，避免存储型 XSS 与异常 class 注入
const ACT_TYPES = ['scenic', 'food', 'transport', 'hotel', 'shopping', 'other'];

// 明确字段列表：绝不向客户端返回 share_token（分享令牌仅通过 /:id/share 接口发放给作者本人）
const TRIP_FIELDS = `t.id, t.user_id, t.title, t.description, t.cover, t.destination,
  t.start_date, t.end_date, t.budget, t.is_public, t.created_at, t.updated_at`;

function genToken() {
  return crypto.randomBytes(12).toString('hex');
}

// 行程对指定用户是否可见：公开，或本人即作者
function canView(trip, userId) {
  return !!trip.is_public || (userId != null && trip.user_id === userId);
}

// 行程卡片附加统计信息
async function attachStats(rows, userId) {
  if (!rows.length) return rows;
  const ids = rows.map(r => r.id);
  const placeholders = ids.map(() => '?').join(',');
  const [likes] = await pool.query(
    `SELECT trip_id, COUNT(*) c FROM likes WHERE trip_id IN (${placeholders}) GROUP BY trip_id`, ids);
  const [favs] = await pool.query(
    `SELECT trip_id, COUNT(*) c FROM favorites WHERE trip_id IN (${placeholders}) GROUP BY trip_id`, ids);
  const [cmts] = await pool.query(
    `SELECT trip_id, COUNT(*) c FROM comments WHERE trip_id IN (${placeholders}) GROUP BY trip_id`, ids);
  const likeMap = Object.fromEntries(likes.map(l => [l.trip_id, l.c]));
  const favMap = Object.fromEntries(favs.map(f => [f.trip_id, f.c]));
  const cmtMap = Object.fromEntries(cmts.map(c => [c.trip_id, c.c]));
  let myLikes = {}, myFavs = {};
  if (userId) {
    const [ml] = await pool.query(`SELECT trip_id FROM likes WHERE user_id=? AND trip_id IN (${placeholders})`, [userId, ...ids]);
    const [mf] = await pool.query(`SELECT trip_id FROM favorites WHERE user_id=? AND trip_id IN (${placeholders})`, [userId, ...ids]);
    ml.forEach(r => myLikes[r.trip_id] = true);
    mf.forEach(r => myFavs[r.trip_id] = true);
  }
  return rows.map(r => ({
    ...r,
    like_count: likeMap[r.id] || 0,
    favorite_count: favMap[r.id] || 0,
    comment_count: cmtMap[r.id] || 0,
    liked: !!myLikes[r.id],
    favorited: !!myFavs[r.id]
  }));
}

// 列表 + 搜索（公开行程）
router.get('/', optionalAuth, async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const pageSize = 12;
    const offset = (page - 1) * pageSize;
    let sql = `SELECT ${TRIP_FIELDS}, u.nickname AS author_name, u.avatar AS author_avatar
               FROM trips t JOIN users u ON u.id = t.user_id
               WHERE t.is_public = 1`;
    const params = [];
    if (search) {
      sql += ` AND (t.title LIKE ? OR t.description LIKE ? OR t.destination LIKE ?)`;
      const kw = `%${search}%`;
      params.push(kw, kw, kw);
    }
    sql += ` ORDER BY t.created_at DESC LIMIT ? OFFSET ?`;
    params.push(pageSize, offset);
    const [rows] = await pool.query(sql, params);
    const data = await attachStats(rows, req.user ? req.user.id : null);
    let countSql = `SELECT COUNT(*) c FROM trips t WHERE t.is_public = 1`;
    const countParams = [];
    if (search) {
      countSql += ` AND (t.title LIKE ? OR t.description LIKE ? OR t.destination LIKE ?)`;
      const kw = `%${search}%`;
      countParams.push(kw, kw, kw);
    }
    const [countRow] = await pool.query(countSql, countParams);
    res.json({ list: data, total: countRow[0].c, page, pageSize });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '查询失败' });
  }
});

// 我的行程（含自己的私密行程）
router.get('/mine', auth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT ${TRIP_FIELDS}, u.nickname AS author_name FROM trips t JOIN users u ON u.id=t.user_id
       WHERE t.user_id=? ORDER BY t.created_at DESC`, [req.user.id]);
    const data = await attachStats(rows, req.user.id);
    res.json({ list: data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '查询失败' });
  }
});

// 我的收藏（过滤掉他人已转为私密的行程）
router.get('/favorites', auth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT ${TRIP_FIELDS}, u.nickname AS author_name FROM favorites f
       JOIN trips t ON t.id=f.trip_id JOIN users u ON u.id=t.user_id
       WHERE f.user_id=? AND (t.is_public=1 OR t.user_id=?) ORDER BY f.created_at DESC`,
      [req.user.id, req.user.id]);
    const data = await attachStats(rows, req.user.id);
    res.json({ list: data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '查询失败' });
  }
});

// 详情
async function getTripDetail(id, userId) {
  const [rows] = await pool.query(
    `SELECT ${TRIP_FIELDS}, u.nickname AS author_name, u.avatar AS author_avatar, u.id AS author_id
     FROM trips t JOIN users u ON u.id=t.user_id WHERE t.id=?`, [id]);
  if (!rows.length) return null;
  const trip = rows[0];
  const [days] = await pool.query(
    `SELECT * FROM days WHERE trip_id=? ORDER BY day_index ASC`, [id]);
  const dayIds = days.map(d => d.id);
  let activities = [];
  if (dayIds.length) {
    const ph = dayIds.map(() => '?').join(',');
    [activities] = await pool.query(
      `SELECT *, TIME_FORMAT(start_time, '%H:%i') AS time, TIME_FORMAT(end_time, '%H:%i') AS end_time_text, notes AS note FROM activities WHERE day_id IN (${ph}) ORDER BY day_id, sort_order ASC`, dayIds);
  }
  const actByDay = {};
  activities.forEach(a => {
    (actByDay[a.day_id] = actByDay[a.day_id] || []).push(a);
  });
  const stats = await attachStats([trip], userId);
  return {
    ...stats[0],
    days: days.map(d => ({ ...d, activities: actByDay[d.id] || [] }))
  };
}

router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const trip = await getTripDetail(req.params.id, req.user ? req.user.id : null);
    if (!trip) return res.status(404).json({ error: '行程不存在' });
    if (!canView(trip, req.user ? req.user.id : null)) {
      return res.status(403).json({ error: '该行程为私密，仅作者可见' });
    }
    res.json(trip);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '查询失败' });
  }
});

// 保存 days + activities（事务内）。调用前需已校验 days 为数组。
async function saveItinerary(conn, tripId, days) {
  await conn.query('DELETE FROM activities WHERE trip_id=?', [tripId]);
  await conn.query('DELETE FROM days WHERE trip_id=?', [tripId]);
  for (let di = 0; di < days.length; di++) {
    const day = days[di];
    const [dr] = await conn.query(
      'INSERT INTO days (trip_id, day_index, date, title, notes) VALUES (?,?,?,?,?)',
      [tripId, di, day.date || null, day.title || null, day.notes || null]);
    const dayId = dr.insertId;
    const acts = Array.isArray(day.activities) ? day.activities : [];
    for (let i = 0; i < acts.length; i++) {
      const a = acts[i];
      await conn.query(
        `INSERT INTO activities (day_id, trip_id, title, type, location, lat, lng, start_time, end_time, cost, notes, sort_order)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
        [dayId, tripId, a.title || '未命名活动', ACT_TYPES.includes(a.type) ? a.type : 'scenic', a.location || null,
         a.lat || null, a.lng || null,
         (a.time != null && a.time !== '') ? a.time : (a.start_time || null),
         (a.end_time != null && a.end_time !== '') ? a.end_time : (a.end_time_text || null),
         Number(a.cost) || 0,
         (a.note != null && a.note !== '') ? a.note : (a.notes || null),
         a.sort_order != null ? a.sort_order : i]);
    }
  }
}

// 创建
router.post('/', auth, async (req, res) => {
  const { title, description, cover, destination, start_date, end_date, budget, is_public, days } = req.body;
  if (!title) return res.status(400).json({ error: '标题不能为空' });
  if (days !== undefined && !Array.isArray(days)) return res.status(400).json({ error: 'days 必须是数组' });
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.beginTransaction();
    const [r] = await conn.query(
      `INSERT INTO trips (user_id, title, description, cover, destination, start_date, end_date, budget, is_public, share_token)
       VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [req.user.id, title, description || '', cover || null, destination || null,
       start_date || null, end_date || null, (budget == null || budget === '') ? null : Number(budget),
       is_public ? 1 : 0, genToken()]);
    await saveItinerary(conn, r.insertId, Array.isArray(days) ? days : []);
    await conn.commit();
    res.json({ id: r.insertId });
  } catch (e) {
    if (conn) await conn.rollback();
    console.error(e);
    res.status(500).json({ error: '创建失败' });
  } finally {
    if (conn) conn.release();
  }
});

// 更新（整体）
router.put('/:id', auth, async (req, res) => {
  const { title, description, cover, destination, start_date, end_date, budget, is_public, days } = req.body;
  // 写入前先校验输入，避免误删已有子记录
  if (days !== undefined && !Array.isArray(days)) return res.status(400).json({ error: 'days 必须是数组' });
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.beginTransaction();
    const [own] = await conn.query('SELECT user_id FROM trips WHERE id=?', [req.params.id]);
    if (!own.length) { await conn.rollback(); return res.status(404).json({ error: '行程不存在' }); }
    if (own[0].user_id !== req.user.id) { await conn.rollback(); return res.status(403).json({ error: '无权修改' }); }
    await conn.query(
      `UPDATE trips SET title=?, description=?, cover=?, destination=?, start_date=?, end_date=?, budget=?, is_public=? WHERE id=?`,
      [title || '', description || '', cover || null, destination || null,
       start_date || null, end_date || null, (budget == null || budget === '') ? null : Number(budget),
       is_public ? 1 : 0, req.params.id]);
    await saveItinerary(conn, req.params.id, Array.isArray(days) ? days : []);
    await conn.commit();
    res.json({ ok: true });
  } catch (e) {
    if (conn) await conn.rollback();
    console.error(e);
    res.status(500).json({ error: '更新失败' });
  } finally {
    if (conn) conn.release();
  }
});

// 删除
router.delete('/:id', auth, async (req, res) => {
  try {
    const [own] = await pool.query('SELECT user_id FROM trips WHERE id=?', [req.params.id]);
    if (!own.length) return res.status(404).json({ error: '行程不存在' });
    if (own[0].user_id !== req.user.id) return res.status(403).json({ error: '无权删除' });
    await pool.query('DELETE FROM trips WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '删除失败' });
  }
});

// 点赞 / 取消（支持按期望状态幂等提交，返回最新计数）
router.post('/:id/like', auth, async (req, res) => {
  try {
    const [t] = await pool.query('SELECT user_id, is_public FROM trips WHERE id=?', [req.params.id]);
    if (!t.length) return res.status(404).json({ error: '行程不存在' });
    if (!canView(t[0], req.user.id)) return res.status(403).json({ error: '无权操作该私密行程' });
    const desired = typeof req.body.state === 'boolean' ? req.body.state : null;
    const [exists] = await pool.query('SELECT id FROM likes WHERE trip_id=? AND user_id=?', [req.params.id, req.user.id]);
    const has = exists.length > 0;
    const target = desired === null ? !has : desired;
    if (target && !has) {
      await pool.query('INSERT INTO likes (trip_id, user_id) VALUES (?,?)', [req.params.id, req.user.id]);
    } else if (!target && has) {
      await pool.query('DELETE FROM likes WHERE trip_id=? AND user_id=?', [req.params.id, req.user.id]);
    }
    const [c] = await pool.query('SELECT COUNT(*) c FROM likes WHERE trip_id=?', [req.params.id]);
    res.json({ liked: target, like_count: c[0].c });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '操作失败' });
  }
});

// 收藏 / 取消（支持按期望状态幂等提交，返回最新计数）
router.post('/:id/favorite', auth, async (req, res) => {
  try {
    const [t] = await pool.query('SELECT user_id, is_public FROM trips WHERE id=?', [req.params.id]);
    if (!t.length) return res.status(404).json({ error: '行程不存在' });
    if (!canView(t[0], req.user.id)) return res.status(403).json({ error: '无权操作该私密行程' });
    const desired = typeof req.body.state === 'boolean' ? req.body.state : null;
    const [exists] = await pool.query('SELECT id FROM favorites WHERE trip_id=? AND user_id=?', [req.params.id, req.user.id]);
    const has = exists.length > 0;
    const target = desired === null ? !has : desired;
    if (target && !has) {
      await pool.query('INSERT INTO favorites (trip_id, user_id) VALUES (?,?)', [req.params.id, req.user.id]);
    } else if (!target && has) {
      await pool.query('DELETE FROM favorites WHERE trip_id=? AND user_id=?', [req.params.id, req.user.id]);
    }
    const [c] = await pool.query('SELECT COUNT(*) c FROM favorites WHERE trip_id=?', [req.params.id]);
    res.json({ favorited: target, favorite_count: c[0].c });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '操作失败' });
  }
});

// 复制行程到我的
router.post('/:id/copy', auth, async (req, res) => {
  let conn;
  try {
    const src = await getTripDetail(req.params.id, req.user.id);
    if (!src) return res.status(404).json({ error: '行程不存在' });
    if (!canView(src, req.user.id)) return res.status(403).json({ error: '无权复制该私密行程' });
    conn = await pool.getConnection();
    await conn.beginTransaction();
    const [r] = await conn.query(
      `INSERT INTO trips (user_id, title, description, cover, destination, start_date, end_date, budget, is_public, share_token)
       VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [req.user.id, src.title + '（副本）', src.description || '', src.cover || null,
       src.destination || null, src.start_date || null, src.end_date || null,
       (src.budget == null) ? null : src.budget, 0, genToken()]);
    const newId = r.insertId;
    const dayMap = {};
    for (const day of src.days) {
      const [dr] = await conn.query(
        'INSERT INTO days (trip_id, day_index, date, title, notes) VALUES (?,?,?,?,?)',
        [newId, day.day_index, day.date, day.title, day.notes]);
      dayMap[day.id] = dr.insertId;
      for (const a of day.activities) {
        await conn.query(
          `INSERT INTO activities (day_id, trip_id, title, type, location, lat, lng, start_time, end_time, cost, notes, sort_order)
           VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
          [dayMap[day.id], newId, a.title, ACT_TYPES.includes(a.type) ? a.type : 'scenic', a.location, a.lat, a.lng,
           (a.time != null && a.time !== '') ? a.time : a.start_time,
           (a.end_time_text != null && a.end_time_text !== '') ? a.end_time_text : a.end_time,
           a.cost,
           (a.note != null && a.note !== '') ? a.note : a.notes, a.sort_order]);
      }
    }
    await conn.commit();
    res.json({ id: newId });
  } catch (e) {
    if (conn) await conn.rollback();
    console.error(e);
    res.status(500).json({ error: '复制失败' });
  } finally {
    if (conn) conn.release();
  }
});

// 获取/生成分享链接（仅作者）
router.post('/:id/share', auth, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT user_id, share_token FROM trips WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: '行程不存在' });
    if (rows[0].user_id !== req.user.id) return res.status(403).json({ error: '无权操作' });
    let token = rows[0].share_token;
    if (!token) {
      token = genToken();
      await pool.query('UPDATE trips SET share_token=? WHERE id=?', [token, req.params.id]);
    }
    res.json({ share_token: token });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '操作失败' });
  }
});

// 撤销分享链接（仅作者）：清空令牌，旧分享链接立即失效
router.delete('/:id/share', auth, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT user_id FROM trips WHERE id=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: '行程不存在' });
    if (rows[0].user_id !== req.user.id) return res.status(403).json({ error: '无权操作' });
    await pool.query('UPDATE trips SET share_token=NULL WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '操作失败' });
  }
});

module.exports = { router, getTripDetail };
