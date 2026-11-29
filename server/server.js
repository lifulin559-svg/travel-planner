const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./db');
const seed = require('./seed');
const { getTripDetail } = require('./routes/trips');
const { optionalAuth } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// API 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/trips', require('./routes/trips').router);
app.use('/api', require('./routes/comments'));
app.use('/api/weather', require('./routes/weather'));
app.use('/api/geocode', require('./routes/geocode'));
app.use('/api/fx', require('./routes/fx'));

// 分享链接查看（公开）
app.get('/api/share/:token', optionalAuth, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id FROM trips WHERE share_token=?', [req.params.token]);
    if (!rows.length) return res.status(404).json({ error: '分享链接无效或已失效' });
    const trip = await getTripDetail(rows[0].id, req.user ? req.user.id : null);
    res.json(trip);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: '查询失败' });
  }
});

// 存活检查（进程是否运行）
app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));
// 就绪检查（数据库是否可用），供部署探针区分进程存活与依赖就绪
app.get('/api/ready', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, db: 'up' });
  } catch (e) {
    res.status(503).json({ ok: false, db: 'down' });
  }
});

// 前端静态资源
app.use(express.static(path.join(__dirname, '..', 'public')));
// SPA 回退（排除 /api）
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log('==========================================');
  console.log(` 🌸 旅行行程规划平台 已启动`);
  console.log(`    地址: http://localhost:${PORT}`);
  console.log('==========================================');
  // 演示数据播种仅在显式开启时执行（开发环境用 SEED_DEMO=1），避免生产/分享环境自动创建固定密码账号
  if (process.env.SEED_DEMO === '1') {
    try {
      await seed();
    } catch (e) {
      console.error('seed error:', e.message);
    }
  }
});
