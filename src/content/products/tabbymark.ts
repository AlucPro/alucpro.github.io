import type { ProductConfig } from './schema.ts';

export const tabbymark: ProductConfig = {
  slug: 'tabbymark',
  name: 'TabbyMark',
  tagline: 'Write Markdown like ink on warm paper.',
  description:
    'A lightweight native macOS Markdown editor built with Swift (AppKit + WKWebView)—no Electron, no cloud lock-in, no distractions.',
  canonicalUrl: 'https://tabbymark.aluc.me/',
  favicon: './icon-256.png',
  lang: 'en',
  ogImage: './showcase/hero-workflow.webp',
  ogImageAlt:
    'TabbyMark hero workflow: switching smoothly between Write, Source, and Read modes in a native macOS window',
  versionLabel: 'macOS 14.0+ · Apple Silicon · MIT',
  toolbar: {
    links: [
      { label: 'Download', href: '#install' },
      { label: 'GitHub', href: 'https://github.com/AlucPro/tabbymark', external: true },
      { label: 'Ming', href: 'https://aluc.me', external: true },
    ],
  },
  hero: {
    icon: './icon-256.png',
    iconAlt: 'TabbyMark pixel tabby-cat app icon',
    subtitle: 'Write Markdown like ink on warm paper.',
    primaryCta: {
      label: 'Download for macOS (Apple Silicon)',
      href: 'https://github.com/AlucPro/tabbymark/releases/latest',
      external: true,
    },
    secondaryCta: {
      label: 'View on GitHub',
      href: 'https://github.com/AlucPro/tabbymark',
      external: true,
    },
    metaItems: [
      'macOS 14.0+',
      'Apple Silicon',
      'Bundle ID: io.github.alucpro.tabbymark',
      'MIT',
    ],
  },
  media: [
    {
      id: 'workflow',
      label: 'Workflow',
      src: './showcase/hero-workflow.webp',
      alt: 'TabbyMark hero workflow: switching smoothly between Write, Source, and Read modes in a native macOS window',
      width: 1440,
      height: 1000,
      caption:
        'Write / Source / Read workflow — switch between live inline styling, CodeMirror 6 Markdown source, and cached reading view without rewriting your file.',
    },
    {
      id: 'themes',
      label: 'Themes',
      src: './showcase/theme-studio.webp',
      alt: 'TabbyMark live theme customization panel and Forest theme',
      width: 1440,
      height: 1000,
      caption:
        'Live theme studio & Forest theme — tune scale, weight, leading, paper tint, and paper grain with synced or split Write/Read profiles.',
    },
    {
      id: 'workspace',
      label: 'Workspace',
      src: './showcase/workspace-illustrated.webp',
      alt: 'TabbyMark local folder tree, multi-tab bar, and sandboxed inline images',
      width: 2280,
      height: 1769,
      caption:
        'Local folder tree, multi-tab bar & inline images — plain .md files inside ordinary folders with sandboxed sibling assets/.',
    },
    {
      id: 'export',
      label: 'Export',
      src: './showcase/export-gallery.webp',
      alt: 'TabbyMark export preview showing A4 PDF and 1240px paginated JPG outputs',
      width: 2280,
      height: 1220,
      caption:
        'A4 PDF & 1240px paginated JPG export — rendered from a frozen document and image-boundary snapshot with a searchable CJK text layer.',
    },
  ],
  features: [
    {
      meta: '01 · ⌘1 / ⌘2 / ⌘3',
      title: 'Three lossless writing modes',
      description:
        'Switch between Write (live inline syntax styling), Source (CodeMirror 6), and Read (cached layout) without rewriting Markdown or losing per-tab undo history.',
    },
    {
      meta: '02 · ⌘K',
      title: 'Plain local folders & Quick Open',
      description:
        'Keep ordinary .md files in regular macOS directories. Lazy tree loading, duplicate-filename disambiguation, overflow tabs, and Unicode NFC Quick Open stay fast.',
    },
    {
      meta: '03 · CJK + Latin',
      title: 'Warm paper & live theme studio',
      description:
        'LXGW WenKai Light, JetBrains Mono, and The Monospace Web pair with live scale, weight, leading, paper tint, subtle grain, and validated custom JSON themes.',
    },
    {
      meta: '04 · Snapshot',
      title: 'A4 PDF & 1240px JPG export',
      description:
        'Export searchable A4 paginated PDFs or fixed-width 1240px paginated JPG long images from a frozen document snapshot that never breaks if you switch tabs.',
    },
  ],
  specs: {
    heading: 'Performance & Specifications',
    caption:
      'Measured on Apple M1 Pro (16 GB RAM, -O -whole-module-optimization release build, isolated HOME).',
    headers: ['Metric', 'Measurement', 'Notes'],
    rows: [
      {
        metric: 'Cold start to interactive editor',
        value: '~516 ms',
        note: 'median',
        numeric: true,
      },
      {
        metric: 'App bundle / release ZIP',
        value: '~11.6 MB / ~10.6 MB',
        note: '~10.04 MB (~86.5%) is bundled wenkai.woff2',
        numeric: true,
      },
      {
        metric: 'Core app size (excl. font)',
        value: '~1.52 MB',
        note: 'native Swift binary + web core',
        numeric: true,
      },
      {
        metric: '100-doc / 10-level traversal',
        value: '~8.7 ms',
        note: 'root listing ~2.7 ms',
        numeric: true,
      },
      {
        metric: '20 KB tab switch',
        value: '~8 ms',
        note: '0 #tree / #tabs DOM rebuilds',
        numeric: true,
      },
      {
        metric: '20 KB Write → Read switch',
        value: '~26 ms / ~1 ms',
        note: 'first render / cached repeat',
        numeric: true,
      },
      {
        metric: '5 MB large document',
        value: '~476 ms',
        note: 'Write open (< 1 ms typing); 56–59 ms chunked Read',
        numeric: true,
      },
    ],
    requirementsHeading: 'System Requirements & Boundaries',
    requirements: [
      { label: 'Operating system', value: 'macOS 14.0 (Sonoma) or later' },
      { label: 'Release archive', value: 'Apple Silicon (arm64); Intel supported via source build' },
      { label: 'Install location', value: '~/Applications/TabbyMark.app (config in ~/.config/tabbymark)' },
      { label: 'Architecture', value: 'Native Swift (AppKit + WKWebView), zero third-party Swift dependencies' },
      { label: 'Privacy & security', value: 'Zero telemetry, zero cloud sync, sandboxed tabbymark-image: scheme' },
    ],
  },
  install: {
    heading: 'Install on macOS',
    lead: 'TabbyMark installs into your user Applications folder (~/Applications/TabbyMark.app). Preferences and custom themes in ~/.config/tabbymark are preserved across upgrades.',
    notice: {
      title: 'Gatekeeper notice (ad-hoc signed release)',
      message:
        'Open-source releases are currently ad-hoc signed and not notarized with an Apple Developer ID certificate. After downloading the ZIP from GitHub Releases, clear com.apple.quarantine before running install.command.',
      link: {
        label: 'Latest GitHub Release',
        href: 'https://github.com/AlucPro/tabbymark/releases/latest',
        external: true,
      },
    },
    code: {
      label: 'shell · install from release archive',
      language: 'bash',
      content: `# 1. Remove the quarantine attribute from the extracted TabbyMark folder
xattr -dr com.apple.quarantine /path/to/extracted/TabbyMark

# 2. Run the installer (installs to ~/Applications/TabbyMark.app)
/path/to/extracted/TabbyMark/install.command

# 3. If macOS still flags the installed app, clear quarantine on the target bundle
xattr -dr com.apple.quarantine ~/Applications/TabbyMark.app`,
    },
    alternative:
      'Alternative: double-click TabbyMark.app once, dismiss the prompt, then approve it under System Settings → Privacy & Security → Open Anyway.',
    disclosures: [
      {
        summary: 'Build from source (Apple Silicon & Intel Macs)',
        paragraphs: [
          'Intel (x86_64) Macs are fully supported by building natively from source (takes about a minute).',
          'Prerequisites: Xcode Command Line Tools (xcode-select --install), Node.js >= 20.19.0, and pnpm 10.7.1 (via corepack enable).',
        ],
        code: {
          label: 'shell · build from source',
          language: 'bash',
          content: `git clone https://github.com/AlucPro/tabbymark.git
cd tabbymark
pnpm install --frozen-lockfile
./build.sh
./install.command`,
        },
        note: 'During build, Tools/fetch-fonts.mjs downloads and verifies LXGWWenKai-Light.ttf (v1.522). For offline builds, pass WENKAI_TTF_PATH=/path/to/LXGWWenKai-Light.ttf ./build.sh.',
      },
      {
        summary: 'Upgrading & custom JSON themes',
        paragraphs: [
          'Repeat the installation steps with a newer release archive or local build. Existing files inside ~/.config/tabbymark remain untouched.',
          'Custom JSON themes (up to 64 KiB, strictly validated without arbitrary CSS) live in ~/.config/tabbymark/themes/.',
        ],
      },
    ],
  },
  footerLinks: [
    { label: 'GitHub', href: 'https://github.com/AlucPro/tabbymark', external: true },
    {
      label: 'Releases',
      href: 'https://github.com/AlucPro/tabbymark/releases/latest',
      external: true,
    },
    {
      label: 'License (MIT)',
      href: 'https://github.com/AlucPro/tabbymark/blob/main/LICENSE',
      external: true,
    },
    { label: 'Ming', href: 'https://aluc.me', external: true },
    { label: 'Projects', href: 'https://aluc.me/projects/', external: true },
  ],
  copyright: 'Copyright © 2026 AlucPro · Bundled fonts remain under SIL OFL 1.1.',
  locales: {
    'zh-CN': {
      tagline: '像在温润纸页上落墨一样写 Markdown。',
      description:
        '用 Swift（AppKit + WKWebView）写的轻量原生 macOS Markdown 编辑器。不塞 Electron，不绑云端，不打扰写作。',
      ogImageAlt: 'TabbyMark 主窗口：在原生 macOS 界面里切换写作、源码和阅读模式',
      versionLabel: 'macOS 14.0+ · Apple Silicon · MIT',
      ui: {
        showcaseHeading: '界面预览',
        highlightsHeading: '特点',
      },
      toolbar: {
        links: [
          { label: '下载', href: '#install' },
          { label: 'GitHub', href: 'https://github.com/AlucPro/tabbymark', external: true },
          { label: 'Ming', href: 'https://aluc.me', external: true },
        ],
      },
      hero: {
        iconAlt: 'TabbyMark 像素虎斑猫图标',
        subtitle: '像在温润纸页上落墨一样写 Markdown。',
        primaryCta: {
          label: '下载 macOS 版（Apple Silicon）',
          href: 'https://github.com/AlucPro/tabbymark/releases/latest',
          external: true,
        },
        secondaryCta: {
          label: '去 GitHub 看源码',
          href: 'https://github.com/AlucPro/tabbymark',
          external: true,
        },
        metaItems: [
          'macOS 14.0+',
          'Apple Silicon',
          'Bundle ID: io.github.alucpro.tabbymark',
          'MIT',
        ],
      },
      media: [
        {
          id: 'workflow',
          label: '写作流程',
          alt: 'TabbyMark 主窗口：在原生 macOS 界面里切换写作、源码和阅读模式',
          caption:
            '写作 / 源码 / 阅读 —— 在行内实时渲染、CodeMirror 6 源码和缓存阅读视图之间直接切换，不会改写你的原文件。',
        },
        {
          id: 'themes',
          label: '主题外观',
          alt: 'TabbyMark 实时主题调节面板与「林间」配色',
          caption:
            '实时主题与「林间」配色 —— 随手调字号、字重、行距、纸色和纸纹，写作与阅读可以同步，也可以分开各存一套。',
        },
        {
          id: 'workspace',
          label: '工作区',
          alt: 'TabbyMark 本地文件夹目录树、多标签栏和文内图片',
          caption:
            '本地文件夹、多标签与文内图片 —— 普通目录里的 .md 纯文本，图片放同级 assets/，在沙盒里按需加载。',
        },
        {
          id: 'export',
          label: '导出',
          alt: 'TabbyMark 导出预览：A4 PDF 与 1240px 分页 JPG',
          caption:
            'A4 PDF 与 1240px 分页 JPG —— 基于冻结的文稿和图片快照渲染，导出的中文 PDF 文本层可直接搜索。',
        },
      ],
      features: [
        {
          meta: '01 · ⌘1 / ⌘2 / ⌘3',
          title: '三种无损写作模式',
          description:
            '在写作（行内样式）、源码（CodeMirror 6）和阅读（缓存排版）间切换，原文件一字不改，每个标签页的撤销记录也各自保留。',
        },
        {
          meta: '02 · ⌘K',
          title: '本地文件夹与快速打开',
          description:
            '文件就是普通 macOS 目录里的 .md。侧边栏按需加载，重名文件自动补路径区分，标签多了会收进溢出菜单，⌘K 搜索支持 Unicode NFC。',
        },
        {
          meta: '03 · 中英文排版',
          title: '暖纸质感与实时主题',
          description:
            '霞鹜文楷 Light、JetBrains Mono 和 The Monospace Web 搭配使用；字号、字重、行距、纸色与纸纹都能实时调，也支持导入校验过的 JSON 主题。',
        },
        {
          meta: '04 · 快照导出',
          title: 'A4 PDF 与 1240px 长图导出',
          description:
            '从冻结快照导出可搜索的 A4 分页 PDF，或 1240px 固定宽度的分页 JPG；导出时切标签页也不会打断任务。',
        },
      ],
      specs: {
        heading: '性能与规格',
        caption:
          '测试环境：Apple M1 Pro（16 GB 内存，-O -whole-module-optimization 发布构建，独立 HOME 目录）。',
        headers: ['指标', '实测', '备注'],
        rows: [
          {
            metric: '冷启动到可编辑',
            value: '~516 ms',
            note: '中位数',
            numeric: true,
          },
          {
            metric: '应用包 / 发布 ZIP 体积',
            value: '~11.6 MB / ~10.6 MB',
            note: '内置 wenkai.woff2 约 10.04 MB（占 86.5%）',
            numeric: true,
          },
          {
            metric: '核心体积（不含字体）',
            value: '~1.52 MB',
            note: '原生 Swift 二进制 + Web 核心',
            numeric: true,
          },
          {
            metric: '100 篇文档 / 10 层目录遍历',
            value: '~8.7 ms',
            note: '根目录列表约 2.7 ms',
            numeric: true,
          },
          {
            metric: '20 KB 文档切标签',
            value: '~8 ms',
            note: '0 次 #tree / #tabs DOM 重建',
            numeric: true,
          },
          {
            metric: '20 KB 写作 → 阅读切换',
            value: '~26 ms / ~1 ms',
            note: '首次渲染 / 命中缓存',
            numeric: true,
          },
          {
            metric: '5 MB 大文档',
            value: '~476 ms',
            note: '写作模式打开（输入 < 1 ms）；阅读模式分块 56–59 ms',
            numeric: true,
          },
        ],
        requirementsHeading: '系统要求与边界',
        requirements: [
          { label: '操作系统', value: 'macOS 14.0（Sonoma）及更高版本' },
          { label: '发布包', value: 'Apple Silicon（arm64）；Intel 机型可从源码编译' },
          { label: '安装位置', value: '~/Applications/TabbyMark.app（配置在 ~/.config/tabbymark）' },
          { label: '技术架构', value: '原生 Swift（AppKit + WKWebView），零第三方 Swift 依赖' },
          { label: '隐私与安全', value: '无统计上报、无云同步，使用受限的 tabbymark-image: 协议' },
        ],
      },
      install: {
        heading: '在 macOS 上安装',
        lead: '默认装在 ~/Applications/TabbyMark.app。升级不会动 ~/.config/tabbymark 里的设置和自定义主题。',
        notice: {
          title: 'Gatekeeper 提示（本地 ad-hoc 签名）',
          message:
            '目前的开源发布包只做了 ad-hoc 签名，还没走 Apple Developer ID 公证。从 GitHub Releases 下载 ZIP 解压后，先去掉 com.apple.quarantine 隔离属性，再跑 install.command。',
          link: {
            label: '最新版 GitHub Release',
            href: 'https://github.com/AlucPro/tabbymark/releases/latest',
            external: true,
          },
        },
        code: {
          label: 'shell · 从发布包安装',
          language: 'bash',
          content: `# 1. 移除解压目录的隔离属性
xattr -dr com.apple.quarantine /path/to/extracted/TabbyMark

# 2. 运行安装脚本（装到 ~/Applications/TabbyMark.app）
/path/to/extracted/TabbyMark/install.command

# 3. 若启动时仍被拦截，再移除已安装包的隔离属性
xattr -dr com.apple.quarantine ~/Applications/TabbyMark.app`,
        },
        alternative:
          '也可以先双击打开一次 TabbyMark.app，关掉提示后去「系统设置 → 隐私与安全性 → 仍要打开」放行。',
        disclosures: [
          {
            summary: '从源码构建（Apple Silicon 和 Intel 都行）',
            paragraphs: [
              'Intel（x86_64）Mac 可以直接从源码原生编译，大概一分钟。',
              '依赖：Xcode Command Line Tools（xcode-select --install）、Node.js >= 20.19.0、pnpm 10.7.1（corepack enable）。',
            ],
            code: {
              label: 'shell · 从源码构建',
              language: 'bash',
              content: `git clone https://github.com/AlucPro/tabbymark.git
cd tabbymark
pnpm install --frozen-lockfile
./build.sh
./install.command`,
            },
            note: '构建时 Tools/fetch-fonts.mjs 会下载并校验 LXGWWenKai-Light.ttf（v1.522）。离线构建可传 WENKAI_TTF_PATH=/path/to/LXGWWenKai-Light.ttf ./build.sh。',
          },
          {
            summary: '升级与自定义 JSON 主题',
            paragraphs: [
              '下载新版压缩包或重新编译后，再跑一遍安装步骤就行。~/.config/tabbymark 里的文件会原样保留。',
              '自定义 JSON 主题放在 ~/.config/tabbymark/themes/（上限 64 KiB，会严格校验，不允许任意 CSS）。',
            ],
          },
        ],
      },
      footerLinks: [
        { label: 'GitHub', href: 'https://github.com/AlucPro/tabbymark', external: true },
        {
          label: '发布版本',
          href: 'https://github.com/AlucPro/tabbymark/releases/latest',
          external: true,
        },
        {
          label: '协议（MIT）',
          href: 'https://github.com/AlucPro/tabbymark/blob/main/LICENSE',
          external: true,
        },
        { label: 'Ming', href: 'https://aluc.me', external: true },
        { label: '项目', href: 'https://aluc.me/projects/', external: true },
      ],
      copyright: 'Copyright © 2026 AlucPro · 内置字体按 SIL OFL 1.1 协议分发。',
    },
  },
};
