# 新增产品展示页接入指南

## 目录

1. [架构说明](#1-架构说明)
2. [新增一个产品页的标准步骤](#2-新增一个产品页的标准步骤)
   - [2.1 准备静态素材到 `public/<product>/`](#21-准备静态素材到-publicproduct)
   - [2.2 新增产品配置并注册](#22-新增产品配置并注册)
   - [2.3 本地校验与构建](#23-本地校验与构建)
   - [2.4 部署上线](#24-部署上线)
   - [2.5 同步更新主站项目列表](#25-同步更新主站项目列表)
3. [macOS 产品 Bundle ID 命名说明](#3-macos-产品-bundle-id-命名说明)
4. [Ming UI 0.2.0 接入规范速查](#4-ming-ui-020-接入规范速查)
5. [上线前自检清单](#5-上线前自检清单)

---

## 1. 架构说明

本仓库同时承载两类静态产物：

- **根站首页与校验文件**：保留原 `alucpro.github.io` 根首页（`index.html`），仅补充 Blog Favicon（`favicon.png`）、`.nojekyll` 与 `.well-known/atproto-did` 校验文件。
- **独立自包含的产品展示页目录**：每个产品输出到 `dist/<product>/`，最终挂载到 `https://<product>.aluc.me/`（例如 `dist/tabbymark/` → `https://tabbymark.aluc.me/`）。

### 为什么采用 `https://<product>.aluc.me/`

1. **GitHub Pages 通配符证书不支持四级子域名**：`*.alucpro.github.io` 无法获得有效的 GitHub Pages 自动 TLS 证书，直接挂载会触发证书错误。
2. **单仓库仅支持一个自定义域名**：GitHub Pages 每个仓库只能绑定一个 Custom Domain，无法在同一个仓库下直接为多个产品分别绑定不同子域。
3. **域名解耦**：统一使用自管域名 `aluc.me` 下的三级子域 `https://<product>.aluc.me/`，既能独立配置 HTTPS、缓存与部署目标（如 Cloudflare Pages / Workers Static Assets），又不会影响 `alucpro.github.io` 根站及 `.well-known/atproto-did` 校验。

### 为什么要求 `dist/<product>/` 100% 自包含

在 `astro.config.mjs` 中已启用静态输出与样式全内联：

```js
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
});
```

- **相对路径（`./...`）**：产品页内所有资源（图标、字体 CSS、图片等）均使用 `./` 开头，不依赖 `/_astro/` 或任何根绝对路径 `/...`。
- **样式内联（`inlineStylesheets: 'always'`）**：构建时将样式直接内联进 HTML，避免生成共享 `/_astro/*.css` 外部资源。
- **一次构建，双端可用**：同一份 `dist/<product>/` 既可作为独立子域根路径（`https://<product>.aluc.me/`）部署，也可在 `alucpro.github.io/<product>/` 下正常访问。

---

## 2. 新增一个产品页的标准步骤

假设新产品的 slug 为 `example-app`，线上域名为 `https://example-app.aluc.me/`。

### 2.1 准备静态素材到 `public/<product>/`

将产品专属资源放入 `public/example-app/`，构建时会原样同步到 `dist/example-app/`。参考现有产品 `tabbymark`（见 `scripts/sync-dist.mjs` 中的 `REQUIRED_PRODUCT_FILES`）推荐目录结构如下：

```text
public/example-app/
├── icon-256.png                  # 产品独立 Tab Icon（PNG，推荐 256×256）
├── fonts/
│   ├── mono.css                  # ProductLayout.astro 固定引用 ./fonts/mono.css
│   ├── jetbrains-mono.woff2      # 等宽字体文件（或产品所需字体）
│   └── JetBrainsMono-OFL.txt     # 对应字体开源协议文件
└── showcase/
    ├── hero-workflow.webp        # 首屏主视觉（建议 16:10 或 16:9，宽 1600px–2400px）
    ├── feature-detail.webp       # 功能展示图（建议统一宽高比，避免排版跳动）
    └── export-gallery.webp       # 更多展示图
```

素材规范建议：

- **Tab Icon**：每个产品必须使用独立图标（如 `./icon-256.png`），与根站 Blog Favicon（`/favicon.png`）隔离；`ProductLayout.astro` 会输出 `<link rel="icon" type="image/png" href={product.favicon} />`。
- **字体**：`ProductLayout.astro` 固定加载 `<link rel="stylesheet" href="./fonts/mono.css" />`，请确保 `public/<product>/fonts/mono.css` 存在，且其内部字体 `url(...)` 使用同目录相对路径。
- **演示图（`showcase/*.webp`）**：优先使用 WebP 控制体积，推荐宽 1600px–2400px（兼顾 2× 高清屏与加载速度），同一模块保持统一宽高比（如 16:10）。`ProductConfig.media` 要求 `width` 与 `height` 为真实正整数，以防止页面布局偏移（CLS）。
- **Open Graph 分享图**：若配置 `ogImage`，推荐 1200×630（约 1.91:1）或复用首屏主图；填 `./...` 相对路径时，`ProductLayout.astro` 会通过 `new URL(product.ogImage, product.canonicalUrl).toString()` 自动解析为完整的 `https://` URL。
- **可选强校验**：若需在构建期强制锁定新产品的必备文件清单，可在 `scripts/sync-dist.mjs` 的 `REQUIRED_PRODUCT_FILES` 中增加对应 `<slug>` 键。即使不修改该常量，脚本也会自动遍历 `public/<slug>/` 校验文件是否已同步到 `dist/<slug>/`。

### 2.2 新增产品配置并注册

在 `src/content/products/example-app.ts` 新建配置文件，类型须符合 `src/content/products/schema.ts` 导出的 `ProductConfig` 接口，并在 `src/content/products/index.ts` 中注册（纳入 `validateProducts` 校验流程）。

#### `schema.ts` 字段与校验规则明细

**`ProductConfig`**

| 字段名 | 类型 | 必填 | 校验规则（`validateProducts`） |
| --- | --- | --- | --- |
| `slug` | `string` | 是 | 非空；须匹配 `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`；全局唯一；禁止使用保留字 `_astro`、`assets`、`favicon`、`well-known`（`RESERVED_SLUGS`） |
| `name` | `string` | 是 | 非空字符串 |
| `tagline` | `string` | 是 | 非空字符串（默认拼入 `<title>`：`${product.name} — ${product.tagline}`） |
| `description` | `string` | 是 | 非空字符串（用于 `<meta name="description">`、`og:description`、`twitter:description`） |
| `canonicalUrl` | `string` | 是 | 非空；必须是合法的 `https://` URL |
| `favicon` | `string` | 是 | 非空；必须以 `./` 开头，且路径段不得包含 `..` |
| `lang` | `string` | 否 | 写入 `<html lang={lang}>`；未填时 `ProductLayout.astro` 默认为 `"en"` |
| `ogImage` | `string` | 否 | 若提供须非空；以 `./` 开头时路径段不得包含 `..`，否则必须是合法的 `https://` URL |
| `ogImageAlt` | `string` | 否 | 若提供且存在 `ogImageUrl`，输出 `og:image:alt` |
| `links` | `ProductLink[]` | 否 | 每项通过 `assertValidLink` 校验，见下表 |
| `media` | `ProductMedia[]` | 否 | 见下表 |
| `versionLabel` | `string` | 否 | 可选状态/版本短标签（如 `"macOS · 0.2.0"`） |
| `toolbar` | `ProductToolbarConfig` | 否 | 可选顶部工具栏导航链接 |
| `hero` | `ProductHeroConfig` | 否 | 可选首屏 Hero 区块配置 |
| `features` | `ProductFeature[]` | 否 | 可选核心特性网格条目 |
| `specs` | `ProductSpecsConfig` | 否 | 可选实测性能规格与系统要求 |
| `install` | `ProductInstallConfig` | 否 | 可选安装说明、提示、命令片段与折叠项 |
| `footerLinks` | `ProductLink[]` | 否 | 可选页脚导航链接；每项通过 `assertValidLink` 校验 |
| `copyright` | `string` | 否 | 可选页脚版权信息（无额外运行时断言） |

**`ProductLink`**（由 `assertValidLink` 统一校验）

| 字段名 | 类型 | 必填 | 校验规则 |
| --- | --- | --- | --- |
| `label` | `string` | 是 | 非空字符串 |
| `href` | `string` | 是 | 非空字符串；当 `external` 为真时必须是 `https://` URL；否则允许 `#` 页内锚点、`./` 相对路径（禁止 `..`）或 `https://` URL |
| `external` | `boolean` | 否 | 为真时强制校验 `href` 为 `https://` URL |

**`ProductMedia`**

| 字段名 | 类型 | 必填 | 校验规则 |
| --- | --- | --- | --- |
| `id` | `string` | 否 | 若提供须非空，匹配 `SLUG_RE`（`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`），且同一产品 `media` 数组内唯一 |
| `label` | `string` | 否 | 若提供须为非空字符串（展示页筛选标签短文案） |
| `src` | `string` | 是 | 非空字符串；必须以 `./` 开头且路径段不得包含 `..` |
| `alt` | `string` | 是 | 非空字符串 |
| `width` | `number` | 是 | 必须是正整数（`Number.isInteger(width) && width > 0`） |
| `height` | `number` | 是 | 必须是正整数（`Number.isInteger(height) && height > 0`） |
| `caption` | `string` | 否 | 可选图注 |

**页面区块子接口速查**

| 接口 | 字段与类型 | 校验规则（`validateProducts`） |
| --- | --- | --- |
| `ProductToolbarConfig` | `links?: ProductLink[]` | 每项通过 `assertValidLink` 校验 |
| `ProductHeroConfig` | `icon?: string`、`iconAlt?: string`、`subtitle?: string`、`primaryCta?: ProductLink`、`secondaryCta?: ProductLink`、`metaItems?: string[]` | `icon` 若提供须非空且为 `./` 相对路径（禁止 `..`）；`iconAlt`、`subtitle` 若提供须非空；`primaryCta`、`secondaryCta` 若提供通过 `assertValidLink` 校验；`metaItems` 每项须非空 |
| `ProductFeature` | `meta?: string`、`title: string`、`description: string` | `meta` 若提供须非空；`title`、`description` 必填且非空 |
| `ProductSpecsConfig` | `heading?: string`、`caption?: string`、`note?: string`、`headers?: [string, string, string] \| [string, string]`、`rows?: ProductSpecRow[]`、`requirementsHeading?: string`、`requirements?: ProductRequirement[]` | 校验 `rows` 与 `requirements` 内条目（见下）；其余可选字段无额外运行时断言 |
| `ProductSpecRow` | `metric: string`、`value: string`、`note?: string`、`numeric?: boolean` | `metric`、`value` 必填且非空 |
| `ProductRequirement` | `label: string`、`value: string` | `label`、`value` 必填且非空 |
| `ProductInstallConfig` | `heading?: string`、`lead?: string`、`notice?: ProductInstallNotice`、`code?: ProductCodeSnippet`、`alternative?: string`、`disclosures?: ProductDisclosure[]` | 若提供 `notice`、`code`、`disclosures`，分别按对应子接口规则校验；其余可选字段无额外运行时断言 |
| `ProductInstallNotice` | `title?: string`、`message: string`、`link?: ProductLink` | `message` 必填且非空；`link` 若提供通过 `assertValidLink` 校验 |
| `ProductCodeSnippet` | `label: string`、`language?: string`、`content: string` | 由 `assertValidCodeSnippet` 统一校验：`label`、`content` 必填且非空；`language` 若提供须非空 |
| `ProductDisclosure` | `summary: string`、`paragraphs?: string[]`、`code?: ProductCodeSnippet`、`note?: string` | `summary` 必填且非空；`code` 若提供通过 `assertValidCodeSnippet` 校验 |

#### 可直接照抄的配置示例

```ts
// src/content/products/example-app.ts
import type { ProductConfig } from './schema.ts';

export const exampleApp: ProductConfig = {
  slug: 'example-app',
  name: 'Example App',
  tagline: 'A concise one-line positioning statement.',
  description: 'SEO and social meta description for Example App.',
  canonicalUrl: 'https://example-app.aluc.me/',
  favicon: './icon-256.png',
  lang: 'en',
  ogImage: './showcase/hero-workflow.webp',
  ogImageAlt: 'Example App workspace overview',
  versionLabel: 'macOS · 0.1.0',
  links: [
    {
      label: 'Download (macOS)',
      href: 'https://github.com/AlucPro/example-app/releases/latest',
      external: true,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/AlucPro/example-app',
      external: true,
    },
    {
      label: 'Features',
      href: '#features',
    },
  ],
  media: [
    {
      src: './showcase/hero-workflow.webp',
      alt: 'Main workflow view of Example App',
      width: 1600,
      height: 1000,
      caption: 'Main workflow overview',
    },
  ],
};
```

完成配置文件后，将其注册到 `src/content/products/index.ts`（确保经过 `validateProducts` 校验），并使用 `ProductLayout.astro` 创建对应产品页面以生成 `dist/<slug>/index.html`。

### 2.3 本地校验与构建

执行类型检查与完整构建：

```bash
pnpm check && pnpm build
```

`package.json` 中的脚本说明：

- `pnpm dev`：运行 `astro dev` 本地开发预览。
- `pnpm check`：运行 `tsc --noEmit` 做 TypeScript 类型检查。
- `pnpm build`：依次执行 `astro build && node scripts/sync-dist.mjs`。

`scripts/sync-dist.mjs` 在 `astro build` 后自动执行以下检查与同步：

1. **同步并校验根文件（不触碰 `dist/<product>/`）**：复制 `index.html`、`favicon.png`、`.nojekyll` 至 `dist/`，并逐字节校验源文件与产物完全一致。
2. **同步并校验根元数据目录**：递归复制 `.well-known/` 至 `dist/.well-known/`，逐文件字节比对，并显式二次校验 `.well-known/atproto-did`。
3. **验证所有产品资源目录**：收集 `Object.keys(REQUIRED_PRODUCT_FILES)` 与 `public/` 下所有子目录作为产品 slug 集合，逐个确认：
   - `dist/<slug>/` 目录存在；
   - `REQUIRED_PRODUCT_FILES[slug]` 中的每个必填文件存在（若已配置）；
   - `public/<slug>/` 下的所有文件均已同步至 `dist/<slug>/`。
4. **验证产品 HTML 自包含相对路径**：若存在 `dist/<slug>/index.html`，`assertRelativeProductHtml` 会检查：
   - 禁止任何 `src="/..."` 或 `href="/..."` 根相对路径引用（协议相对 URL `//...` 除外）；
   - 禁止出现 `/_astro/` 引用。

### 2.4 部署上线

#### 方案 A：Cloudflare Pages（推荐）

将 `dist/<product>/` 挂载到 `https://<product>.aluc.me/`：

1. 在 Cloudflare Dashboard → **Workers & Pages** → 创建 Pages 项目并关联本仓库。
2. 构建配置：
   - **Framework preset**：`None`
   - **Build command**：`pnpm build`
   - **Build output directory**：`dist/<product>`（例如 `dist/tabbymark`）
   - 若使用多产品单仓构建，确保环境变量提供匹配仓库 `packageManager` 的 `pnpm@10.7.1` 及 Node.js `22`。
3. 在项目 **Custom domains** 中绑定 `<product>.aluc.me`，确认 DNS 与 HTTPS 证书状态为 Active。
4. 访问 `https://<product>.aluc.me/`，检查 favicon、字体与展示图是否均以 `./...` 正常返回 200。

#### 方案 B：Cloudflare Workers Static Assets

若使用 Workers Static Assets 直接托管静态目录，在产品部署配置（`wrangler.jsonc` 或 `wrangler.toml`）中指向对应产物目录并绑定自定义域：

```jsonc
{
  "name": "example-app-site",
  "compatibility_date": "2026-01-01",
  "assets": {
    "directory": "./dist/example-app"
  },
  "routes": [
    {
      "pattern": "example-app.aluc.me",
      "custom_domain": true
    }
  ]
}
```

先运行 `pnpm build` 生成 `dist/<product>/`，再按授权流程发布（本仓本地开发阶段请勿擅自执行线上发布）。

#### 可选：`alucpro.github.io` 根站 GitHub Actions 部署

仓库已提供 `.github/workflows/deploy-pages.yml`（名称：`Deploy GitHub Pages`）：

- **触发条件**：`push` 到 `main` 分支，或手动触发 `workflow_dispatch`。
- **权限**：`contents: read`、`pages: write`、`id-token: write`。
- **主要步骤**：检出代码 → `pnpm/action-setup@v4` → `actions/setup-node@v4`（Node.js `22`，`cache: pnpm`）→ `pnpm install --frozen-lockfile` → `pnpm build` → `actions/upload-pages-artifact@v3`（上传 `dist`）→ `actions/deploy-pages@v4`（部署到 `github-pages` 环境）。

该工作流会同时发布根站（含 `favicon.png` 与 `.well-known/atproto-did`）以及所有已构建的 `dist/<product>/` 子目录。

### 2.5 同步更新主站项目列表

产品上线后，同步更新 `aluc-web/apps/web/src/projects.ts`：

- 文件内已注释约定：`Keep the primary link first: the homepage reuses links[0] for its selected title.`
- 因此必须把 `{ label: 'Website', href: 'https://<product>.aluc.me/' }` 放在 `links` 数组的**第一项（`links[0]`）**，以联动主页 `Selected Work` 的标题跳转。
- `validateProjects(projectList, selectedIds)` 会强制校验：
  - `id` 匹配 `/^[a-z0-9]+(?:-[a-z0-9]+)*$/` 且唯一；
  - `name`、`summary` 为非空字符串；
  - `links` 至少包含 1 项，且每项 `label` 非空、`href` 必须以 `https://` 开头；
  - `selectedProjectIds` 长度为 1–4，且全部存在于 `projects` 中且不重复。

参考 `tabbymark` 的现有条目格式：

```ts
{
  id: 'tabbymark',
  name: 'TabbyMark',
  summary: 'Write and export local Markdown notes in a lightweight native macOS editor.',
  links: [
    { label: 'Website', href: 'https://tabbymark.aluc.me/' },
    { label: 'GitHub', href: 'https://github.com/AlucPro/tabbymark' },
    { label: 'Download (macOS)', href: 'https://github.com/AlucPro/tabbymark/releases/latest' },
  ],
},
```

如需让新产品出现在 `aluc.me` 主页 `Selected Work` 区块，将其 `id` 加入 `selectedProjectIds`（上限 4 项）。

---

## 3. macOS 产品 Bundle ID 命名说明

本系列 macOS 原生应用的 Bundle Identifier 统一采用反向 GitHub Pages 域名约定：

```text
io.github.alucpro.<product>
```

示例：TabbyMark 使用 **`io.github.alucpro.tabbymark`**。

约定说明：

- **末段 `<product>`** 尽量与本仓库的 `slug`、目录名及产品子域保持一致（全小写、不含空格）。
- **为什么不跟随 `aluc.me` 域名变动**：Bundle ID 绑定 macOS 的偏好设置域、沙盒容器、钥匙串条目、代码签名与更新识别。将其固定在 `io.github.alucpro.<product>` 可避免未来网站域名调整导致应用身份变更或用户本地数据隔离。

---

## 4. Ming UI 0.2.0 接入规范速查

本仓库通过 `package.json` 固定依赖 `"@alucpro/ming-ui-core": "0.2.0"`，并在 `src/layouts/ProductLayout.astro` 中引入基础样式表：

```ts
import '@alucpro/ming-ui-core/theme.css';
import '@alucpro/ming-ui-core/controls.css';
import '@alucpro/ming-ui-core/prose.css';
```

核心接入约束：

1. **根节点主题声明**：页面 `<html>` 必须显式声明 `data-ming-ui="light"`（`ProductLayout.astro` 已内置 `<html lang={lang} data-ming-ui="light">`）。
2. **禁止裸写主题色**：背景、文字、边框、强调色等一律使用 `--ming-*` 设计令牌（例如 `ProductLayout.astro` 中已使用的 `--ming-surface`、`--ming-text`、`--ming-font-ui`、`--ming-leading-en`），禁止在组件样式中硬编码浅色/深色十六进制色值。
3. **禁止 `<a>` 与 `<button>` 嵌套**：页面跳转（下载链接、GitHub、文档、锚点）使用 `<a>`；页内状态切换或交互触发使用 `<button>`；二者严禁相互嵌套。
4. **`<=660px` 响应式适配**：在 `max-width: 660px` 窄屏断点下确保无横向滚动溢出，按钮组、导航与图片画廊可平滑折叠为单列或自适应缩放布局。

---

## 5. 上线前自检清单

- [ ] **素材完备**：`public/<product>/` 已包含独立 Tab Icon、`fonts/mono.css` 及对应字体文件、以及所有 `showcase/*.webp` 展示图。
- [ ] **配置合规**：`src/content/products/<product>.ts` 已符合 `ProductConfig` 全部字段与校验规则，且已在 `src/content/products/index.ts` 注册。
- [ ] **本地构建通过**：执行 `pnpm check && pnpm build` 无报错，`scripts/sync-dist.mjs` 输出 `[sync-dist] OK`。
- [ ] **产物自包含**：`dist/<product>/index.html` 中不存在 `src="/..."`、`href="/..."` 根相对引用，也不包含 `/_astro/`。
- [ ] **根站未被破坏**：`dist/index.html`、`dist/favicon.png`、`dist/.nojekyll`、`dist/.well-known/atproto-did` 均与源文件逐字节一致。
- [ ] **Ming UI 规范**：根节点包含 `data-ming-ui="light"`，无裸写主题色，无 `<a>`/`<button>` 嵌套。
- [ ] **响应式检查**：桌面端与 `<=660px` 窄屏下均无横向溢出，图片宽高比正确无抖动。
- [ ] **部署与元信息**：`https://<product>.aluc.me/` 已启用 HTTPS，`canonical`、`og:image` 与独立 Tab Icon 可正常访问。
- [ ] **主站联动**：`aluc-web/apps/web/src/projects.ts` 已新增或更新对应项目，`Website` 链接位于 `links[0]` 且通过 `validateProjects`。
- [ ] **Bundle ID 一致**（仅 macOS 产品）：应用 Bundle ID 遵循 `io.github.alucpro.<product>` 命名规范。
