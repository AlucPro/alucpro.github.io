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
};
