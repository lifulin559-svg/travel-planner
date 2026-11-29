const express = require('express');

const router = express.Router();

// 简单内存缓存，避免频繁请求上游（汇率每日级别即可）
let cache = { at: 0, data: null };
const TTL = 6 * 3600 * 1000; // 6 小时

// 汇率代理：以人民币(CNY)为基准，返回各货币汇率
// 返回 rates[X] 表示 1 CNY 可兑换的 X 货币数量；1 X = 1/rates[X] CNY
router.get('/', async (req, res) => {
  try {
    if (cache.data && Date.now() - cache.at < TTL) return res.json(cache.data);
    const r = await fetch('https://open.er-api.com/v6/latest/CNY');
    if (!r.ok) return res.status(502).json({ error: '汇率服务返回异常' });
    const data = await r.json();
    if (data.result !== 'success' || !data.rates) return res.status(502).json({ error: '汇率数据不可用' });
    const payload = {
      base: 'CNY',
      rates: data.rates,
      updatedAt: data.time_last_update_utc || new Date().toISOString(),
      source: 'open.er-api.com',
    };
    cache = { at: Date.now(), data: payload };
    res.json(payload);
  } catch (e) {
    console.error(e);
    if (cache.data) return res.json(cache.data); // 上游失败时回退到旧缓存
    res.status(502).json({ error: '汇率服务暂时不可用' });
  }
});

module.exports = router;
