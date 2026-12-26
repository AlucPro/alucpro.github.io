# alucpro.github.io

## 目录

- [仓库定位](#仓库定位)
- [目录结构](#目录结构)
- [常用命令](#常用命令)
- [新增产品页](#新增产品页)

## 仓库定位

本仓库基于 **Astro 7.4.1**、**TypeScript** 与 **@alucpro/ming-ui-core 0.2.0**，同时维护两类静态产物：

1. **`alucpro.github.io` 根站**：保留原根首页（`index.html`），仅补充 Blog Favicon（`favicon.png`）、`.nojekyll` 与 `.well-known/atproto-did` 校验文件。
2. **独立自包含的产品展示页**：每个产品构建为独立的相对路径目录（`dist/<product>/`），通过自管子域对外发布，例如：
   - `dist/tabbymark/` → `https://tabbymark.aluc.me/`

## 目录结构

```text
.
├── index.html                        # 原 alucpro.github.io 根首页（保留）
├── favicon.png                       # 根站 Blog Favicon
├── .nojekyll                         # 禁用 GitHub Pages Jekyll 处理
├── .well-known/
│   └── atproto-did                   # AT Protocol 域名校验文件
├── .github/workflows/
│   └── deploy-pages.yml              # 可选：GitHub Actions 部署根站 dist/
├── astro.config.mjs                  # 静态输出、trailingSlash 与全内联样式配置
├── package.json                      # 依赖与构建脚本（pnpm@10.7.1）
├── scripts/
│   └── sync-dist.mjs                 # 同步根文件并校验产品资源与相对路径
├── public/
│   └── <product>/                    # 产品独立静态资源（图标、fonts/、showcase/）
├── src/
│   ├── layouts/ProductLayout.astro   # 接入 Ming UI 0.2.0 的产品通用布局
│   └── content/products/
│       ├── schema.ts                 # ProductConfig 类型定义与构建期校验
│       └── <product>.ts              # 各产品页面数据配置
└── docs/
    └── ADDING_A_PRODUCT.md           # 新增产品展示页与上线部署完整指南
```

## 常用命令

```bash
pnpm install   # 安装依赖（锁定版本）
pnpm dev       # 启动本地开发服务（astro dev）
pnpm check     # 执行 TypeScript 类型检查（tsc --noEmit）
pnpm build     # 执行 astro build && node scripts/sync-dist.mjs
```

`pnpm build` 会自动同步根文件与 `.well-known/atproto-did`，校验 `public/<product>/` 到 `dist/<product>/` 的资源完整性，并确认产品页 HTML 不含根相对路径（`/...`）或 `/_astro/` 引用。

## 新增产品页

完整架构说明、配置字段校验规则、部署方案（Cloudflare Pages / Workers Static Assets 与 GitHub Actions）、`aluc-web/apps/web/src/projects.ts` 主站联动及上线自检清单，请阅读：

- [docs/ADDING_A_PRODUCT.md](./docs/ADDING_A_PRODUCT.md)
