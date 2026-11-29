# server/ — 后端服务

Express 单进程服务：提供 REST API，同时把 `../public` 作为静态资源目录托管，并在非 `/api` 路径上回退到 `index.html`（SPA 路由）。

## 文件说明

| 文件 | 作用 |
|---|---|
| `server.js` | 入口。挂载路由、静态托管、SPA 回退、健康检查、按需播种 |
| `db.js` | mysql2 连接池（`dateStrings: true` 防止日期时区偏移） |
| `init.sql` | 建库建表脚本，7 张表 |
| `seed.js` | 演示数据播种，仅在 `SEED_DEMO=1` 时执行 |
| `middleware/auth.js` | JWT 签发与校验，见 [middleware/README.md](middleware/README.md) |
| `routes/` | 6 个路由文件，见 [routes/README.md](routes/README.md) |
| `city_data*.js` | 16 座新增城市的行程原始数据（`city_data.js` 汇总其余分片） |
| `import_cities.js` | 幂等导入行程：按标题去重，重复执行安全 |
| `build_guides.js` | 幂等追加城市指南到 `public/data/guides.json`：按 `slug` 去重 |

## 启动

```bash
npm install
npm start          # 等价于 node server.js
```

启动前必须存在 `server/.env`，且至少包含 `DB_PASSWORD` 与 `JWT_SECRET`；缺任意一个进程会直接退出并提示。

## 环境变量

`DB_HOST`、`DB_PORT`、`DB_USER`、`DB_PASSWORD`、`DB_NAME`、`JWT_SECRET`、`SEED_DEMO`、`PORT`、`NODE_ENV`。完整说明见根目录 README。

## 路由挂载顺序

```js
/api/auth      -> routes/auth.js
/api/trips     -> routes/trips.js
/api           -> routes/comments.js   // /api/trips/:id/comments、/api/comments/:id
/api/weather   -> routes/weather.js
/api/geocode   -> routes/geocode.js
/api/fx        -> routes/fx.js
/api/share/:token, /api/health, /api/ready  -> server.js 内直接定义
```

注意 `comments` 挂载在 `/api` 根上，新增路由时避免与已有前缀冲突。

## 健康检查

- `/api/health`：进程存活即返回 200
- `/api/ready`：额外执行 `SELECT 1`，数据库不可用时返回 503

部署平台的探针应使用 `/api/ready`。

## 数据脚本用法

```bash
node import_cities.js   # 写入 trips / days / activities
node build_guides.js    # 只改 public/data/guides.json，不碰数据库
```

两个脚本都读取 `city_data*.js`，改完数据直接重跑即可。
