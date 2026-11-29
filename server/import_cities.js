const mysql = require('mysql2/promise');
const crypto = require('crypto');
const data = require('./city_data.js');

const pad = n => String(n).padStart(2, '0');
const fmtYMD = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const money = n => (typeof n === 'number' ? n : 0).toFixed(2);

(async () => {
  const conn = await mysql.createConnection({
    host: 'localhost', port: 3306, user: 'root', password: 'root',
    database: 'travel_planner', charset: 'utf8mb4_unicode_ci'
  });

  // LFL 用户
  const [users] = await conn.query("SELECT id FROM users WHERE username='LFL'");
  if (!users.length) { console.error('用户 LFL 不存在'); process.exit(1); }
  const userId = users[0].id;
  console.log('LFL user_id =', userId);

  // 起点日期（按城错开，避免视觉重叠）
  let cursor = new Date(2027, 3, 10); // 2027-04-10
  let inserted = 0, skipped = 0;

  for (const c of data) {
    const n = c.tripDays.length;
    const startDate = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate());
    const endDate = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + n - 1);
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + n);

    // 幂等：同用户同标题已存在则跳过
    const [exist] = await conn.query('SELECT id FROM trips WHERE user_id=? AND title=?', [userId, c.title]);
    if (exist.length) { console.log(`SKIP (exists): ${c.title}`); skipped++; continue; }

    const destination = `中国·${c.name}`;
    const shareToken = crypto.randomBytes(12).toString('hex');

    await conn.beginTransaction();
    try {
      const [tripRes] = await conn.query(
        `INSERT INTO trips (user_id,title,description,cover,destination,start_date,end_date,budget,is_public,share_token)
         VALUES (?,?,?,?,?,?,?,?,?,?)`,
        [userId, c.title, c.description, c.cover, destination, fmtYMD(startDate), fmtYMD(endDate), money(c.budgetNum), 1, shareToken]
      );
      const tripId = tripRes.insertId;

      for (let i = 0; i < n; i++) {
        const d = c.tripDays[i];
        const dayDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
        const [dayRes] = await conn.query(
          'INSERT INTO days (trip_id,day_index,date,title,notes) VALUES (?,?,?,?,?)',
          [tripId, i, fmtYMD(dayDate), d.title, d.notes || null]
        );
        const dayId = dayRes.insertId;
        for (let j = 0; j < d.activities.length; j++) {
          const a = d.activities[j];
          await conn.query(
            `INSERT INTO activities (day_id,trip_id,title,type,location,lat,lng,start_time,end_time,cost,notes,sort_order)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
            [dayId, tripId, a.title, a.type, a.location || null, null, null,
             `${a.start}:00`, `${a.end}:00`, money(a.cost), a.note || null, j]
          );
        }
      }
      await conn.commit();
      inserted++;
      console.log(`INSERTED: ${c.title} (${n}天, ${c.tripDays.reduce((s,x)=>s+x.activities.length,0)}个活动) [${fmtYMD(startDate)} ~ ${fmtYMD(endDate)}]`);
    } catch (e) {
      await conn.rollback();
      console.error(`FAILED: ${c.title} ->`, e.message);
      process.exit(1);
    }
  }

  console.log(`\n完成：插入 ${inserted} 条，跳过 ${skipped} 条（已存在）。`);
  const [cnt] = await conn.query('SELECT COUNT(*) c FROM trips WHERE user_id=?', [userId]);
  console.log('LFL 当前总行程数:', cnt[0].c);
  await conn.end();
})().catch(e => { console.error('ERR', e); process.exit(1); });
