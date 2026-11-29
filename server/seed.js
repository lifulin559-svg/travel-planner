const bcrypt = require('bcryptjs');
const pool = require('./db');

// 幂等播种：仅当 users 表为空时插入演示数据
async function seed() {
  const [rows] = await pool.query('SELECT COUNT(*) c FROM users');
  if (rows[0].c > 0) {
    console.log('[seed] 数据已存在，跳过播种');
    return;
  }
  console.log('[seed] 开始播种演示数据...');
  const hash = await bcrypt.hash('123456', 10);
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [u] = await conn.query(
      'INSERT INTO users (username, password_hash, nickname, avatar, bio) VALUES (?,?,?,?,?)',
      ['sakura', hash, '小樱', '🌸', '喜欢旅行和二次元的规划师～']);
    const [u2] = await conn.query(
      'INSERT INTO users (username, password_hash, nickname, avatar, bio) VALUES (?,?,?,?,?)',
      ['yuki', hash, '雪乃', '❄️', '冬日旅行爱好者']);
    const sakuraId = u.insertId, yukiId = u2.insertId;

    const trips = [
      {
        user_id: sakuraId, title: '京都樱花七日物语', destination: '日本·京都',
        description: '春日京都，沿着鸭川走到哲学之道，在樱花树下开启一段温柔的旅程。',
        cover: 'https://picsum.photos/seed/kyoto-sakura/800/450',
        start_date: '2026-04-01', end_date: '2026-04-07', is_public: 1,
        days: [
          { day_index: 1, date: '2026-04-01', title: '抵达京都·初见樱花', notes: '从关西机场乘 HARUKA 到京都站',
            activities: [
              { title: '关西机场 → 京都站', type: 'transport', location: '京都站', lat: 34.9856, lng: 135.7586, start_time: '10:00', end_time: '12:00', cost: 2850, notes: 'HARUKA 特急', sort_order: 0 },
              { title: '锦市场觅食', type: 'food', location: '锦市场', lat: 35.0044, lng: 135.7646, start_time: '13:00', end_time: '14:30', cost: 1500, notes: '京都厨房', sort_order: 1 },
              { title: '八坂神社 & 花间小路', type: 'scenic', location: '八坂神社', lat: 35.0037, lng: 135.7785, start_time: '15:30', end_time: '18:00', cost: 0, notes: '傍晚艺伎偶遇', sort_order: 2 },
            ]},
          { day_index: 2, date: '2026-04-02', title: '哲学之道与银阁寺', notes: '樱花隧道',
            activities: [
              { title: '银阁寺', type: 'scenic', location: '银阁寺', lat: 35.0271, lng: 135.7983, start_time: '09:00', end_time: '10:30', cost: 500, notes: '门票 500 円', sort_order: 0 },
              { title: '哲学之道散步', type: 'scenic', location: '哲学之道', lat: 35.0256, lng: 135.7929, start_time: '10:45', end_time: '12:00', cost: 0, notes: '樱花盛开的小溪', sort_order: 1 },
              { title: '南禅寺附近午餐', type: 'food', location: '南禅寺', lat: 35.0093, lng: 135.7908, start_time: '12:15', end_time: '13:30', cost: 2000, notes: '汤豆腐', sort_order: 2 },
            ]},
          { day_index: 3, date: '2026-04-03', title: '岚山竹林与小火车', notes: '自然风光',
            activities: [
              { title: '嵯峨野小火车', type: 'transport', location: '嵯峨野', lat: 35.0136, lng: 135.6786, start_time: '09:30', end_time: '10:30', cost: 880, notes: '保津峡', sort_order: 0 },
              { title: '竹林小径', type: 'scenic', location: '岚山竹林', lat: 35.0170, lng: 135.6713, start_time: '10:45', end_time: '12:00', cost: 0, notes: '野宫神社旁', sort_order: 1 },
            ]},
        ]
      },
      {
        user_id: yukiId, title: '东京秋叶原二次元巡礼', destination: '日本·东京',
        description: '从 Akihabara 到中野 Broadway，一场属于二次元的东京打卡。',
        cover: 'https://picsum.photos/seed/tokyo-akiba/800/450',
        start_date: '2026-05-02', end_date: '2026-05-04', is_public: 1,
        days: [
          { day_index: 1, date: '2026-05-02', title: '秋叶原电器街', notes: '动漫圣地',
            activities: [
              { title: '秋叶原综合免税店', type: 'shopping', location: '秋叶原', lat: 35.6983, lng: 139.7731, start_time: '10:00', end_time: '12:00', cost: 5000, notes: '手办周边', sort_order: 0 },
              { title: '女仆咖啡体验', type: 'food', location: '秋叶原', lat: 35.6983, lng: 139.7731, start_time: '13:00', end_time: '14:00', cost: 1500, notes: '萌之体验', sort_order: 1 },
            ]},
          { day_index: 2, date: '2026-05-03', title: '中野 Broadway & 涩谷', notes: '二手与夜景',
            activities: [
              { title: '中野 Broadway', type: 'shopping', location: '中野', lat: 35.7059, lng: 139.6661, start_time: '11:00', end_time: '14:00', cost: 3000, notes: '中古宝藏', sort_order: 0 },
              { title: '涩谷十字路口 & Sky', type: 'scenic', location: '涩谷', lat: 35.6595, lng: 139.7004, start_time: '17:00', end_time: '20:00', cost: 2000, notes: '夜景', sort_order: 1 },
            ]},
        ]
      },
      {
        user_id: sakuraId, title: '北海道冬日雪国之旅', destination: '日本·北海道',
        description: '札幌的雪、小樽的运河、登别的温泉，冬日北国的浪漫。',
        cover: 'https://picsum.photos/seed/hokkaido-snow/800/450',
        start_date: '2026-02-08', end_date: '2026-02-12', is_public: 1,
        days: [
          { day_index: 1, date: '2026-02-08', title: '札幌冰雪节', notes: '大通公园',
            activities: [
              { title: '大通公园雪祭', type: 'scenic', location: '大通公园', lat: 43.0578, lng: 141.3440, start_time: '18:00', end_time: '21:00', cost: 0, notes: '冰雕夜景', sort_order: 0 },
              { title: '札幌拉面', type: 'food', location: '札幌', lat: 43.0618, lng: 141.3545, start_time: '19:00', end_time: '20:00', cost: 900, notes: '味增拉面', sort_order: 1 },
            ]},
          { day_index: 2, date: '2026-02-09', title: '小樽运河一日游', notes: '玻璃与音乐盒',
            activities: [
              { title: '小樽运河', type: 'scenic', location: '小樽', lat: 43.2044, lng: 140.9926, start_time: '10:00', end_time: '12:00', cost: 0, notes: '雪中运河', sort_order: 0 },
              { title: '小樽音乐盒堂', type: 'shopping', location: '小樽', lat: 43.2055, lng: 140.9957, start_time: '13:00', end_time: '14:30', cost: 2500, notes: '伴手礼', sort_order: 1 },
              { title: '返回札幌酒店', type: 'hotel', location: '札幌', lat: 43.0618, lng: 141.3545, start_time: '16:00', end_time: '22:00', cost: 6000, notes: '含早餐', sort_order: 2 },
            ]},
        ]
      },
    ];

    const crypto = require('crypto');
    for (const t of trips) {
      const [tr] = await conn.query(
        `INSERT INTO trips (user_id, title, description, cover, destination, start_date, end_date, is_public, share_token)
         VALUES (?,?,?,?,?,?,?,?,?)`,
        [t.user_id, t.title, t.description, t.cover, t.destination, t.start_date, t.end_date, t.is_public, crypto.randomBytes(12).toString('hex')]);
      const tripId = tr.insertId;
      for (const d of t.days) {
        const [dr] = await conn.query(
          'INSERT INTO days (trip_id, day_index, date, title, notes) VALUES (?,?,?,?,?)',
          [tripId, d.day_index, d.date, d.title, d.notes]);
        for (const a of d.activities) {
          await conn.query(
            `INSERT INTO activities (day_id, trip_id, title, type, location, lat, lng, start_time, end_time, cost, notes, sort_order)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
            [dr.insertId, tripId, a.title, a.type, a.location, a.lat, a.lng, a.start_time, a.end_time, a.cost, a.notes, a.sort_order]);
        }
      }
    }

    // 给第一个行程几条评论点赞
    const [tripIds] = await conn.query('SELECT id FROM trips ORDER BY id LIMIT 1');
    const firstTripId = tripIds[0].id;
    await conn.query('INSERT INTO likes (trip_id, user_id) VALUES (?,?)', [firstTripId, yukiId]);
    await conn.query('INSERT INTO favorites (trip_id, user_id) VALUES (?,?)', [firstTripId, yukiId]);
    await conn.query('INSERT INTO comments (trip_id, user_id, content) VALUES (?,?,?)',
      [firstTripId, yukiId, '樱花季的京都太美了，收藏！']);
    await conn.query('INSERT INTO comments (trip_id, user_id, content) VALUES (?,?,?)',
      [firstTripId, sakuraId, '谢谢喜欢～哲学之道一定要去！']);

    await conn.commit();
    console.log('[seed] 播种完成。演示账号: sakura / 123456, yuki / 123456');
  } catch (e) {
    await conn.rollback();
    console.error('[seed] 播种失败:', e.message);
  } finally {
    conn.release();
  }
}

module.exports = seed;
