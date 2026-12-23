[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)

# Design Specimens

品牌设计系统对比档案 — Claude · Kimi · Vercel · Apple

基于 [Next.js](https://nextjs.org)（App Router + TypeScript）构建。原静态 `index.html` 已拆分为组件化的 React 工程。

## 开发

```bash
npm install      # 安装依赖
npm run dev      # 启动开发服务器 http://localhost:3000
```

## 构建与部署

```bash
npm run build    # 生产构建
npm run start    # 本地预览生产构建
npm run lint     # ESLint 检查
npm run format   # Prettier 格式化
```

### 部署到 Vercel

1. 将本仓库推送到 GitHub
2. 登录 [vercel.com](https://vercel.com)，点击 **New Project** 并导入仓库
3. Vercel 自动识别为 Next.js 项目，点击 **Deploy** 即可

或使用 Vercel CLI：

```bash
npm i -g vercel
vercel          # 预览部署
vercel --prod   # 正式部署
```

`vercel.json` 已配置安全响应头（`X-Content-Type-Options` / `X-Frame-Options` / `Referrer-Policy`）。

## 项目结构

```
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 根布局：字体加载、全局样式
│   │   ├── page.tsx            # 主页入口
│   │   └── globals.css         # 全局样式（设计 tokens、品牌作用域、响应式）
│   ├── components/
│   │   ├── AppShell.tsx        # 客户端外壳：品牌切换状态 + 键盘导航
│   │   ├── Sidebar.tsx         # 侧边栏导航
│   │   └── sections/
│   │       ├── BrandSection.tsx     # 通用 section 外壳
│   │       ├── ClaudeSection.tsx
│   │       ├── KimiSection.tsx
│   │       ├── VercelSection.tsx
│   │       ├── AppleSection.tsx
│   │       └── CompareSection.tsx   # 横向对比
│   └── lib/
│       └── brands.ts           # 品牌元数据与导航目标类型
├── public/
│   ├── apple_design_style_guide.html   # 独立设计规范页（静态）
│   └── vercel_design_style_guide.html
├── vercel.json                 # Vercel 部署配置
└── next.config.ts / tsconfig.json
```

## 实现说明

- **样式**：保留原 CSS 变量体系（`--site-*` 站点级、`--d-*` 品牌作用域），通过 `#section-{brand}` 选择器隔离各品牌 token。未引入 Tailwind，因现有 CSS 变量与品牌作用域已足够，迁移收益低于风险。
- **字体**：站点字体（Fraunces / Inter / JetBrains Mono）通过 Google Fonts `<link>` 加载；品牌字体（Anthropic Sans、MiSans、Geist、SF Pro 等）保留 `@font-face` 从各品牌 CDN 加载。未用 `next/font`，因 section 内大量 inline `font-family` 直接引用字体名，哈希改名会致其失效。
- **交互**：侧边栏品牌切换与 `j`/`k`、方向键键盘导航由 `AppShell` 用 React state 管理，替代原 DOM 操作脚本。所有 section 始终渲染，通过 `active` class 控制 `display` 与淡入动画。
- **独立规范页**：`public/` 下两个 style guide 为自包含静态 HTML，与主站解耦，由 Next 原样服务（cleanUrls 下访问 `/apple_design_style_guide`）。

## 内容

网站包含四个品牌的设计系统档案，数据均从各品牌官网提取：

| 品牌 | 字体 | 品牌色 | 圆角策略 |
|------|------|--------|----------|
| Claude | Anthropic Sans / Serif / Mono | #D97757 (clay) | 统一 8px |
| Kimi | M PLUS 1 / MiSans | #FFFFFF (单色) | 6-24px + 胶囊 |
| Vercel | Geist / Geist Mono | #000000 (纯黑) | 极小 6px |
| Apple | SF Pro Display / Text | #0071E3 (blue) | 5-12px + 胶囊 |

侧边栏的「横向对比」页面可查看同一设计维度下四个品牌的实际渲染效果。
