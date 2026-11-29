# public/js/ — 前端模块

按 `index.html` 中的加载顺序排列。除 `api.js` / `ui.js` 外，每个模块都是一个立即执行函数，向全局暴露一个大写开头对象（如 `Trips`、`Detail`）。

| 文件 | 全局对象 | 职责 |
|---|---|---|
| `api.js` | `API` | 统一请求层：拼接 baseURL、注入 JWT、统一错误提示，按业务分组暴露方法（`API.trips.list()` 等） |
| `ui.js` | `UI` | 通用 UI 工具：HTML 转义、Toast 提示、Modal 弹窗、日期/金额格式化、空状态、加载态 |
| `theme.js` | `Theme` | 深色/浅色主题切换，写入 `localStorage`，首屏避免闪烁 |
| `sakura.js` | `Sakura` | Canvas 樱花飘落背景动画，尊重 `prefers-reduced-motion` |
| `auth.js` | `Auth` | 登录/注册弹窗、退出登录、顶栏用户区渲染、token 读写 |
| `trips.js` | `Trips` | 首页「发现」：行程卡片列表、分页、关键字搜索、目的地筛选、排序 |
| `editor.js` | `Editor` | 行程编辑器：基本信息表单 + 按天增删活动、时间/费用/类型录入、保存与发布 |
| `detail.js` | `Detail` | 行程详情：逐日时间轴、费用汇总、Leaflet 地图 + 天气、点赞/收藏、评论、分享海报 |
| `profile.js` | `Profile` | 个人中心：我的行程、我的收藏、账号信息 |
| `tools.js` | `Tools` | 工具箱三个 Tab：汇率换算、行前清单（本地持久化）、最佳季节 |
| `guides.js` | `Guides` | 城市指南：列表（搜索 + 国家筛选）、详情六大板块、上一篇/下一篇 |
| `app.js` | `App` | 启动器：Hash 路由表、页面挂载与销毁、导航高亮、全局搜索、回到顶部 |

## 新增模块步骤

1. 新建 `xxx.js`，定义 `const Xxx = (() => { ... return { render }; })();`
2. 在 `app.js` 的路由表里加一条 `'#/xxx': () => Xxx.render()`
3. 在 `index.html` 的脚本列表中，**放在 `app.js` 之前**引入

## 注意

- 模块之间不要互相直接调用渲染函数，通过 `location.hash` 跳转
- 离开页面时清理定时器、地图实例和事件监听，避免内存泄漏
- 详情页的地图实例需在重新渲染前 `map.remove()`
