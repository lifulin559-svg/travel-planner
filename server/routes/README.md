# server/routes/ — API 路由

每个文件导出一个 Express `Router`。鉴权通过 `middleware/auth.js` 的 `auth`（强制）与 `optionalAuth`（可选）中间件注入。

## auth.js — 账号

| 方法 | 路径 | 鉴权 | 说明 |
|---|---|---|---|
| POST | `/api/auth/register` | — | 注册，密码用 bcrypt 哈希 |
| POST | `/api/auth/login` | — | 登录，返回 JWT（有效期 7 天） |

## trips.js — 行程

| 方法 | 路径 | 鉴权 | 说明 |
|---|---|---|---|
| GET | `/api/trips` | 可选 | 公开行程列表，支持分页、关键字、目的地筛选 |
| GET | `/api/trips/mine` | 是 | 当前用户的全部行程 |
| GET | `/api/trips/favorites` | 是 | 当前用户收藏的行程 |
| GET | `/api/trips/:id` | 可选 | 详情，返回 days + activities 嵌套结构 |
| POST | `/api/trips` | 是 | 新建行程（一次性写入 days/activities） |
| PUT | `/api/trips/:id` | 是 | 更新行程，整体覆盖子表 |
| DELETE | `/api/trips/:id` | 是 | 删除行程及其子数据 |
| POST | `/api/trips/:id/like` | 是 | 点赞 / 取消点赞 |
| POST | `/api/trips/:id/favorite` | 是 | 收藏 / 取消收藏 |
| POST | `/api/trips/:id/copy` | 是 | 复制他人公开行程到自己的账号 |
| POST | `/api/trips/:id/share` | 是 | 生成或复用分享 token |
| DELETE | `/api/trips/:id/share` | 是 | 取消分享 |

**写入约定**：activity 的 `type` 必须在 `scenic / food / transport / hotel / shopping / other` 内，否则回落到 `scenic`；`sort_order` 决定同一天内的展示顺序。

## comments.js — 评论

| 方法 | 路径 | 鉴权 | 说明 |
|---|---|---|---|
| GET | `/api/trips/:id/comments` | 可选 | 评论列表，带作者名 |
| POST | `/api/trips/:id/comments` | 是 | 发表评论 |
| DELETE | `/api/comments/:id` | 是 | 仅作者本人可删 |

该文件挂载在 `/api` 根路径，所以路径里自带 `trips` / `comments` 前缀。

## weather.js — 天气

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/weather?lat=&lng=` | 按坐标查（Open-Meteo，主路径） |
| GET | `/api/weather?city=` | 按城市名查（wttr.in 兜底） |

结果做内存缓存，避免频繁打到第三方。

## geocode.js — 地理编码

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/geocode?q=` | 地名转经纬度 |

三级策略：内置 24 座城市坐标 → 内存缓存 → Nominatim 代理（8 秒超时）。内置坐标不依赖外网，是主路径最稳的一层。

## fx.js — 汇率

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/fx` | 以人民币为基准的汇率表（open.er-api.com），带缓存 |

## 新增路由

1. 新建 `xxx.js`，`const router = express.Router()` 并 `module.exports = router`
2. 在 `server.js` 中 `app.use('/api/xxx', require('./routes/xxx'))`
3. 需要登录的接口加上 `auth` 中间件，需要「登录则个性化、未登录也可访问」的加 `optionalAuth`
