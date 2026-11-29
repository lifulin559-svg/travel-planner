# public/data/ — 前端数据

存放不经过数据库、随代码一起发布的静态数据。目前只有城市指南。

## guides.json

一个数组，每项代表一座城市，前端在进入「指南」页时懒加载（`fetch('/data/guides.json')`）。

| 字段 | 类型 | 说明 |
|---|---|---|
| `slug` | string | 唯一标识，用于 `#/guides/:slug`，也是去重键 |
| `name` | string | 城市名 |
| `icon` | string | Emoji 图标 |
| `country` | string | 国家，用于列表页筛选 |
| `days` | string | 建议停留天数 |
| `season` | string | 最佳季节 |
| `cover` | string | 封面图地址 |
| `intro` | string | 一句话简介 |
| `highlights` | array | 亮点：`{ name, ticket, desc }`，`ticket` 为门票信息 |
| `foods` | array | 必吃：`{ name, price }` |
| `stays` | array | 住宿区域：`{ area, desc }` |
| `transport` | string[] | 交通提示 |
| `budget` | object | 预算：`{ range, note }`（三档区间 + 说明） |
| `tips` | string[] | 避坑贴士 |

详情页固定渲染六个板块：亮点、美食、住宿、交通、预算、贴士。

## 新增一座城市

```bash
cd ../../server
node build_guides.js   # 从 city_data*.js 幂等追加，已存在的 slug 会跳过
```

也可以直接手工往数组里加一条，但要注意：

- `slug` 不能重复
- 字段缺省会导致详情页对应板块为空，`highlights` / `foods` / `stays` 至少给一项
- JSON 必须是 UTF-8 且格式合法（不要留尾逗号）

## 注意

这个文件和数据库是**两套独立数据**：行程在 `trips` 表，指南在这里。新增城市通常两边都要加，否则首页有行程但指南页没有对应条目。
