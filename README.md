# 🌸 旅途札记 · 旅行行程规划平台

一个以「二次元手账风」为视觉风格的旅行行程规划网站。支持创建/编辑多日行程、浏览 24 座城市攻略、使用汇率换算、行前清单、最佳季节等出行工具，并提供点赞、收藏、评论、分享链接等社区能力。

- **在线体验**：https://travel-planner-production-43245dc5.up.railway.app
- **技术栈**：原生 JavaScript（无框架、无打包）+ Express + MySQL 8
- **部署方式**：Docker 镜像，已接入 Railway 自动部署

---

## ✨ 功能一览

| 模块 | 说明 |
|---|---|
| 🏠 发现 | 首页瀑布流展示公开行程，支持关键字搜索、目的地筛选、点赞数排序 |
| 🗓 规划行程 | 可视化编辑器：按天添加活动，设置时间、地点、类型、费用、备注，支持拖拽排序 |
| 📖 行程详情 | 逐日时间轴、费用统计、地图定位与实时天气、评论区、分享海报 |
| 🧳 城市指南 | 24 座城市（21 座国内 + 曼谷/首尔/巴黎）亮点、必吃、住宿、交通、预算、贴士 |
| 🧰 工具箱 | 汇率换算（10 种货币）、行前清单（可勾选/自定义）、最佳季节查询 |
| 👤 我的 | 我的行程、收藏、点赞、个人资料与退出登录 |
| 🌙 主题 | 深色/浅色一键切换，樱花飘落背景，移动端自适应 |

---

## 🧱 技术栈

- **前端**：原生 HTML / CSS / ES6，Hash 路由 SPA，Leaflet 地图，无构建步骤
- **后端**：Node.js 18+、Express 4、mysql2、JWT（jsonwebtoken）、bcryptjs
- **数据库**：MySQL 8（utf8mb4），7 张表
- **外部服务**：高德地图瓦片、Open-Meteo 天气、Frankfurter 汇率、Nominatim 地理编码（服务端代理）

---

## 📁 目录结构

```
travel-planner/
├── Dockerfile                 # 生产镜像（前端静态 + 后端 API 同镜像）
├── public/                    # 前端（SPA，静态托管）
│   ├── index.html             # 唯一入口，按顺序加载各模块脚本
│   ├── css/style.css          # 全站样式（变量 / 深色模式 / 响应式）
│   ├── js/                    # 12 个功能模块
│   └── data/guides.json       # 城市指南数据（24 条）
├── server/                    # 后端
│   ├── server.js              # 入口：路由挂载 + 静态托管 + 健康检查
│   ├── db.js                  # MySQL 连接池
│   ├── init.sql               # 建库建表脚本
│   ├── seed.js                # 演示数据播种（SEED_DEMO=1 时执行）
│   ├── middleware/auth.js     # JWT 鉴权中间件
│   ├── routes/                # 6 个 API 路由文件
│   ├── city_data*.js          # 16 座新增城市的行程原始数据
│   ├── import_cities.js       # 幂等导入行程到数据库
│   └── build_guides.js        # 幂等追加城市指南到 guides.json
└── deploy/travel_planner.sql  # 含完整数据的数据库快照（备份/迁移用）
```

各目录内都有独立的 `README.md`，说明该目录的职责与约定。

---

## 🚀 本地运行

### 1. 环境要求

- Node.js ≥ 18（需内置 `fetch`）
- MySQL ≥ 8.0

### 2. 创建数据库

```bash
mysql -u root -p < server/init.sql
```

如需带演示数据（24 条公开行程 + 账号），二选一：

```bash
# 方式 A：导入完整快照
mysql -u root -p travel_planner < deploy/travel_planner.sql

# 方式 B：启动时自动播种
# 在 server/.env 中设置 SEED_DEMO=1
```

### 3. 配置环境变量

复制 `server/.env` 并按需修改：

| 变量 | 必填 | 默认值 | 说明 |
|---|---|---|---|
| `DB_HOST` | 否 | `localhost` | 数据库地址 |
| `DB_PORT` | 否 | `3306` | 数据库端口 |
| `DB_USER` | 否 | `root` | 数据库用户 |
| `DB_PASSWORD` | **是** | — | 数据库密码，缺失会直接退出 |
| `DB_NAME` | 否 | `travel_planner` | 数据库名 |
| `JWT_SECRET` | **是** | — | JWT 签名密钥，缺失会直接退出，请使用 32 位以上随机字符串 |
| `SEED_DEMO` | 否 | 不开启 | 设为 `1` 时启动会播种演示数据 |
| `PORT` | 否 | `3000` | 服务监听端口 |
| `NODE_ENV` | 否 | `development` | 运行环境 |

### 4. 启动

```bash
cd server
npm install
npm start
```

打开 http://localhost:3000 即可。

---

## 🗄 数据库设计

| 表 | 作用 |
|---|---|
| `users` | 用户账号（bcrypt 加密密码） |
| `trips` | 行程主表：标题、目的地、封面、日期、预算、是否公开、分享 token |
| `days` | 行程的第 N 天，含标题与备注 |
| `activities` | 每日活动：时间、地点、坐标、类型、费用、排序 |
| `comments` | 行程评论 |
| `likes` | 点赞关系（用户 × 行程） |
| `favorites` | 收藏关系（用户 × 行程） |

关键约定：

- `activities.type` 仅允许 `scenic` / `food` / `transport` / `hotel` / `shopping` / `other`，非法值回落到 `scenic`
- 连接池开启 `dateStrings`，避免纯日期因时区偏移一天
- 公开行程 `is_public=1` 才会出现在首页与分享链接

---

## 🔌 API 一览

| 方法 | 路径 | 鉴权 | 说明 |
|---|---|---|---|
| POST | `/api/auth/register` | — | 注册 |
| POST | `/api/auth/login` | — | 登录，返回 JWT |
| GET | `/api/trips` | 可选 | 公开行程列表（分页/搜索） |
| GET | `/api/trips/mine` | 需要 | 我的行程 |
| GET | `/api/trips/favorites` | 需要 | 我的收藏 |
| GET | `/api/trips/:id` | 可选 | 行程详情（含 days/activities） |
| POST | `/api/trips` | 需要 | 新建行程 |
| PUT | `/api/trips/:id` | 需要 | 更新行程（整体覆盖 days/activities） |
| DELETE | `/api/trips/:id` | 需要 | 删除行程 |
| POST | `/api/trips/:id/like` | 需要 | 点赞 / 取消点赞 |
| POST | `/api/trips/:id/favorite` | 需要 | 收藏 / 取消收藏 |
| POST | `/api/trips/:id/copy` | 需要 | 复制他人行程到我的 |
| POST | `/api/trips/:id/share` | 需要 | 生成/获取分享 token |
| DELETE | `/api/trips/:id/share` | 需要 | 取消分享 |
| GET | `/api/trips/:id/comments` | 可选 | 评论列表 |
| POST | `/api/trips/:id/comments` | 需要 | 发表评论 |
| DELETE | `/api/comments/:id` | 需要 | 删除自己的评论 |
| GET | `/api/share/:token` | 可选 | 通过分享 token 查看行程 |
| GET | `/api/weather?lat=&lng=` | — | 天气（也支持 `?city=`） |
| GET | `/api/geocode?q=` | — | 地理编码（内置 24 城坐标 + 代理兜底） |
| GET | `/api/fx` | — | 汇率数据 |
| GET | `/api/health` | — | 存活检查 |
| GET | `/api/ready` | — | 就绪检查（含数据库连通性） |

鉴权方式：请求头 `Authorization: Bearer <token>`。

---

## 🐳 部署

仓库根目录的 `Dockerfile` 会同时打包 `public/` 与 `server/`，构建后由 Express 统一提供静态资源与 API。

```bash
docker build -t travel-planner .
docker run -p 3000:3000 -e DB_HOST=... -e DB_PASSWORD=... travel-planner
```

Railway 部署要点：

1. 连接本仓库，自动识别 `Dockerfile`
2. 添加 MySQL 服务，把 `DB_HOST` / `DB_PORT` / `DB_USER` / `DB_PASSWORD` / `DB_NAME` 指向它
3. 设置随机 `JWT_SECRET`，`SEED_DEMO` 保持关闭
4. 首次部署后导入 `deploy/travel_planner.sql`
5. 在 `Networking` 中生成公网域名

健康检查建议指向 `/api/ready`，可区分「进程活着但数据库挂了」的情况。

---

## 🛠 数据维护脚本

```bash
cd server

# 把 city_data*.js 中的 16 座城市行程幂等导入数据库（按标题去重）
node import_cities.js

# 把城市指南幂等追加到 public/data/guides.json（按 slug 去重）
node build_guides.js
```

两个脚本都支持重复执行，不会产生重复数据。

---

## ⚠️ 已知限制

- 地图瓦片依赖高德公开接口，仅在国内网络稳定；境外访问可能变慢
- 地理编码的服务端兜底使用 Nominatim，有 8 秒超时与内存缓存，首次查询可能稍慢
- 前端脚本通过 `unpkg` 加载 Leaflet，弱网环境首屏可能受影响
- 汇率与天气数据来自第三方公开接口，仅作参考

---

## 📄 许可

本项目为课程实践项目，仅供学习交流使用。第三方地图、天气、汇率数据版权归各自服务方所有。
