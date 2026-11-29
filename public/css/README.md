# public/css/ — 样式

全站只有一个 `style.css`，按「变量 → 基础 → 布局 → 组件 → 页面 → 响应式」的顺序组织。

## 结构

| 区块 | 内容 |
|---|---|
| `:root` 变量 | 主色、辅助色、文字色、背景、圆角、阴影、间距 |
| 深色模式 | `[data-theme="dark"]` 覆盖同名变量，组件无需重复写深色样式 |
| 基础层 | reset、字体、滚动条、`:focus-visible` 焦点样式 |
| 布局 | 顶栏 `.topbar`、容器 `.container`、栅格 `.grid` |
| 组件 | 按钮、标签 `.tag`、卡片 `.card`、表单、Toast、Modal、空状态 |
| 页面 | `.hero`、行程时间轴、指南板块、工具箱 Tab |
| 响应式 | `max-width: 900px` / `600px` 两个断点 |

## 约定

- **颜色一律用变量**（`var(--ink)`、`var(--accent)`），禁止在组件里写十六进制色值
- 深浅色差异只通过变量覆盖实现，不写两套组件样式
- 命名采用 BEM 简化风格：`.card`、`.card-title`、`.card--mine`
- 移动端优先保证可点区域 ≥ 40px；导航在窄屏横向滚动
- 重要交互必须提供 `:focus-visible` 样式，不要用 `outline: none` 抹掉焦点

## 调试

深色模式手动验证：

```js
document.documentElement.dataset.theme = 'dark'
```
