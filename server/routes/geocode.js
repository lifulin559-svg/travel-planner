const express = require('express');

const router = express.Router();

// 已有目的地直接使用内置坐标，避免依赖境外地理编码服务；值为 [lat, lon]
const CITY_COORDS = {
  北京: [39.9042, 116.4074], 上海: [31.2304, 121.4737], 成都: [30.5728, 104.0668],
  西安: [34.3416, 108.9398], 桂林: [25.2742, 110.2900], 重庆: [29.5630, 106.5516],
  杭州: [30.2741, 120.1551], 广州: [23.1291, 113.2644], 张家界: [29.1170, 110.4790],
  苏州: [31.2989, 120.5853], 南京: [32.0603, 118.7969], 厦门: [24.4798, 118.0894],
  青岛: [36.0671, 120.3826], 哈尔滨: [45.8038, 126.5349], 三亚: [18.2528, 109.5119],
  丽江: [26.8721, 100.2299], 深圳: [22.5431, 114.0579], 长沙: [28.2282, 112.9388],
  大理: [25.6065, 100.2676], 黄山: [29.7147, 118.3376], 武汉: [30.5928, 114.3055],
  曼谷: [13.7563, 100.5018], 首尔: [37.5665, 126.9780], 巴黎: [48.8566, 2.3522],
};

const cache = new Map();

router.get('/', async (req, res) => {
  const query = String(req.query.q || '').trim().slice(0, 120);
  if (!query) return res.status(400).json({ error: '请提供地点名称' });

  const city = Object.keys(CITY_COORDS).find(name => query.includes(name));
  if (city) {
    const [lat, lon] = CITY_COORDS[city];
    return res.json({ lat, lon, display_name: query });
  }
  if (cache.has(query)) return res.json(cache.get(query));

  try {
    const url = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(query);
    const r = await fetch(url, {
      headers: { 'User-Agent': 'TravelNotes/1.0', 'Accept-Language': 'zh-CN,zh;q=0.9' },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return res.status(502).json({ error: '地理编码服务返回异常' });
    const data = await r.json();
    if (!Array.isArray(data) || !data.length) return res.status(404).json({ error: '未找到该地点的坐标' });

    const result = {
      lat: Number(data[0].lat),
      lon: Number(data[0].lon),
      display_name: data[0].display_name || query,
    };
    if (!Number.isFinite(result.lat) || !Number.isFinite(result.lon)) {
      return res.status(502).json({ error: '地理编码服务返回了无效坐标' });
    }
    if (cache.size >= 200) cache.delete(cache.keys().next().value);
    cache.set(query, result);
    res.json(result);
  } catch (e) {
    console.error('geocode error:', e.message);
    res.status(502).json({ error: '地理编码服务暂时不可用' });
  }
});

module.exports = router;
