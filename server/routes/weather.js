const express = require('express');

const router = express.Router();

// wttr.in 天气码 -> WMO(Open-Meteo) 近似映射，统一两种上游到同一渲染结构
const WTTR_TO_WMO = {
  113: 0, 116: 1, 119: 2, 122: 3, 143: 45, 248: 45, 260: 45,
  176: 51, 263: 51, 266: 51, 281: 51, 293: 61, 296: 61,
  299: 63, 302: 63, 305: 65, 308: 65,
  353: 80, 356: 80, 359: 82,
  323: 71, 326: 71, 329: 73, 332: 73, 335: 75, 338: 75, 371: 75,
  386: 95, 389: 95, 200: 95,
};
const wmo = (code) => (WTTR_TO_WMO[code] != null ? WTTR_TO_WMO[code] : 3);

// 天气查询代理（避免前端 CORS），统一返回：
// { current:{temperature,weather_code,humidity,wind}, daily:{time[],weather_code[],temperature_2m_max[],temperature_2m_min[]} }
// 支持 ?lat=&lng=（Open-Meteo，精确）或 ?city=（wttr.in）
router.get('/', async (req, res) => {
  const { lat, lng, city } = req.query;
  try {
    if (lat && lng) {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lng)}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=3`;
      const r = await fetch(url);
      if (!r.ok) return res.status(502).json({ error: '天气服务返回异常' });
      const data = await r.json();
      const c = data.current || {};
      const d = data.daily || {};
      return res.json({
        current: {
          temperature: c.temperature_2m != null ? c.temperature_2m : null,
          weather_code: c.weather_code,
          humidity: c.relative_humidity_2m,
          wind: c.wind_speed_10m,
        },
        daily: {
          time: d.time || [],
          weather_code: d.weather_code || [],
          temperature_2m_max: d.temperature_2m_max || [],
          temperature_2m_min: d.temperature_2m_min || [],
        },
      });
    }
    if (city) {
      const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
      const r = await fetch(url);
      if (!r.ok) return res.status(502).json({ error: '天气服务返回异常' });
      const data = await r.json();
      const cc = (data.current_condition && data.current_condition[0]) || {};
      const days = data.weather || [];
      return res.json({
        current: {
          temperature: cc.temp_C != null ? Number(cc.temp_C) : null,
          weather_code: wmo(cc.weatherCode),
          humidity: cc.humidity != null ? Number(cc.humidity) : null,
          wind: cc.windspeedKmph != null ? Number(cc.windspeedKmph) : null,
        },
        daily: {
          time: days.map(d => d.date),
          weather_code: days.map(d => {
            const h = d.hourly && d.hourly.length ? d.hourly[Math.floor(d.hourly.length / 2)] : null;
            return h ? wmo(h.weatherCode) : 3;
          }),
          temperature_2m_max: days.map(d => Number(d.maxtempC)),
          temperature_2m_min: days.map(d => Number(d.mintempC)),
        },
      });
    }
    res.status(400).json({ error: '请提供 city 或 lat/lng' });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: '天气服务暂时不可用' });
  }
});

module.exports = router;
