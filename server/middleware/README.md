# server/middleware/ — 中间件

## auth.js

提供三个导出：

| 导出 | 用途 |
|---|---|
| `sign(user)` | 签发 JWT，载荷为 `{ id, username }`，有效期 7 天 |
| `auth` | 强制鉴权：无 token 或校验失败返回 `401` |
| `optionalAuth` | 可选鉴权：有 token 就解析到 `req.user`，没有或失效也放行 |

### 用法

```js
const { auth, optionalAuth } = require('../middleware/auth');

router.get('/mine', auth, handler);          // 必须登录
router.get('/:id', optionalAuth, handler);   // 登录后能看到「我是否点过赞」
```

### 约定

- 前端通过请求头 `Authorization: Bearer <token>` 传递
- 解析成功后用户信息挂在 `req.user`（`{ id, username, iat, exp }`）
- `optionalAuth` 刻意吞掉校验异常，未登录时 `req.user` 为 `undefined`，业务代码必须判空
- 模块加载时读取 `process.env.JWT_SECRET`，缺失会直接 `process.exit(1)`，所以 `dotenv` 必须在引入本模块之前完成加载

### 常见问题

- 改了 `JWT_SECRET` 会让所有已签发 token 立即失效，用户需要重新登录
- 跨域请求需同时允许 `Authorization` 头，`server.js` 已全局启用 `cors()`
