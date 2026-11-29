# public/ — 前端

整个前端是**无构建的 Hash 路由 SPA**：只有 `index.html` 一个页面入口，所有视图由 `js/` 下的模块在运行时渲染进 `#app` 容器。

## 文件说明

| 路径 | 作用 |
|---|---|
| `index.html` | 页面骨架：顶栏、导航、`#app` 容器、Toast/Modal 挂载点，按依赖顺序引入所有脚本 |
| `css/style.css` | 全站唯一样式文件，含设计变量、深色模式、响应式断点 |
| `js/` | 12 个功能模块，见 [js/README.md](js/README.md) |
| `data/guides.json` | 城市指南数据，前端懒加载，见 [data/README.md](data/README.md) |
| `assets/` | 图片等静态资源目录（当前为空，可放 logo、插画） |

## 页面路由

| Hash 路由 | 页面 |
|---|---|
| `#/` | 发现（公开行程列表，支持 `?search=`） |
| `#/login` / `#/register` | 登录 / 注册 |
| `#/editor` | 新建行程（需登录） |
| `#/editor/:id` | 编辑已有行程（需登录） |
| `#/trip/:id` | 行程详情 |
| `#/share/:token` | 分享链接查看 |
| `#/guides` | 城市指南列表（支持 `?q=`） |
| `#/guides/:slug` | 城市指南详情 |
| `#/tools` | 旅行工具箱 |
| `#/profile` | 个人中心（需登录） |

## 开发约定

- 新增页面：在 `js/` 建模块 → 暴露 `render(params)` → 在 `app.js` 注册路由 → 在 `index.html` 末尾按依赖顺序加 `<script>`
- 所有 API 调用统一走 `js/api.js`，不要在业务模块里直接写 `fetch`
- 用户输入渲染前必须经 `UI.escapeHtml()` 转义
- 颜色、圆角、阴影优先使用 `style.css` 顶部的 CSS 变量，不要在 JS 里写死色值
- 外部依赖只有 Leaflet（CDN 引入），不引入其他运行时库

## 本地预览

由 Express 直接托管本目录，无需额外静态服务器：

```bash
cd ../server && npm start   # 访问 http://localhost:3000
```
