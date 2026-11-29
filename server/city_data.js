// 16 城数据总入口：合并 6 个分片
const a = require('./city_data_a.js');
const b = require('./city_data_b.js');
const c = require('./city_data_c.js');
const d = require('./city_data_d.js');
const e = require('./city_data_e.js');
const f = require('./city_data_f.js');
module.exports = [...a, ...b, ...c, ...d, ...e, ...f];
