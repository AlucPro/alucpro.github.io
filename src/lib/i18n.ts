import type { ProductConfig, ProductLocalizedCopy } from '../content/products/schema.ts';

export type ProductLocale = 'en' | 'zh-CN';

export interface ProductUiLabels {
  switcherLabel: string;
  switcherAriaLabel: string;
  toolbarAriaLabel: string;
  heroMetaAriaLabel: string;
  showcaseHeading: string;
  showcaseAriaLabel: string;
  highlightsHeading: string;
  specsHeading: string;
  installHeading: string;
  noticeAriaLabel: string;
  copyLabel: string;
  copiedLabel: string;
  copiedStatus: string;
  copyFailedLabel: string;
  copyFailedStatus: string;
  footerAriaLabel: string;
}

export interface ProductI18nBundle {
  locale: ProductLocale;
  pageTitle: string;
  metaDescription: string;
  ogImageAlt: string;
  ui: ProductUiLabels;
  texts: Record<string, string>;
  attrs: Record<string, Record<string, string>>;
}

export function buildLocaleBundle(
  product: ProductConfig,
  locale: ProductLocale,
  override?: ProductLocalizedCopy,
): ProductI18nBundle {
  const defaults = DEFAULT_UI_LABELS[locale];
  const ui: ProductUiLabels = {
    ...defaults,
    showcaseHeading: override?.ui?.showcaseHeading ?? defaults.showcaseHeading,
    highlightsHeading: override?.ui?.highlightsHeading ?? defaults.highlightsHeading,
    specsHeading: override?.specs?.heading ?? product.specs?.heading ?? defaults.specsHeading,
    installHeading: override?.install?.heading ?? product.install?.heading ?? defaults.installHeading,
  };

  const tagline = override?.tagline ?? product.tagline;
  const description = override?.description ?? product.description;
  const ogImageAlt = override?.ogImageAlt ?? product.ogImageAlt ?? '';
  const texts: Record<string, string> = {};
  const attrs: Record<string, Record<string, string>> = {};

  const setAttr = (key: string, name: string, value: string) => {
    attrs[key] ??= {};
    attrs[key][name] = value;
  };

  // Toolbar
  setAttr('toolbar.nav', 'aria-label', interpolateLabel(ui.toolbarAriaLabel, product.name));
  const toolbarLinks = override?.toolbar?.links ?? product.toolbar?.links ?? [];
  toolbarLinks.forEach((link, i) => {
    texts[`toolbar.links.${i}`] = link.label;
  });

  // Switcher
  texts['switcher.label'] = ui.switcherLabel;
  setAttr('switcher.btn', 'aria-label', ui.switcherAriaLabel);
  setAttr('switcher.btn', 'lang', locale === 'en' ? 'zh-CN' : 'en');

  // Hero
  const hero = product.hero;
  const heroOv = override?.hero;
  setAttr('hero.icon', 'alt', heroOv?.iconAlt ?? hero?.iconAlt ?? `${product.name} icon`);
  texts['hero.subtitle'] = heroOv?.subtitle ?? hero?.subtitle ?? tagline;
  texts['hero.description'] = description;
  if (hero?.primaryCta || heroOv?.primaryCta) {
    texts['hero.primaryCta'] = heroOv?.primaryCta?.label ?? hero?.primaryCta?.label ?? '';
  }
  if (hero?.secondaryCta || heroOv?.secondaryCta) {
    texts['hero.secondaryCta'] = heroOv?.secondaryCta?.label ?? hero?.secondaryCta?.label ?? '';
  }
  setAttr('hero.meta', 'aria-label', ui.heroMetaAriaLabel);
  const metaItems = heroOv?.metaItems ?? hero?.metaItems ?? (product.versionLabel ? [product.versionLabel] : []);
  metaItems.forEach((item, i) => {
    texts[`hero.meta.${i}`] = item;
  });

  // Showcase
  texts['showcase.heading'] = ui.showcaseHeading;
  setAttr('showcase.controls', 'aria-label', interpolateLabel(ui.showcaseAriaLabel, product.name));
  const media = product.media ?? [];
  const mediaOv = override?.media ?? [];
  media.forEach((item, i) => {
    const ov = (item.id ? mediaOv.find((m) => m.id === item.id) : undefined) ?? mediaOv[i];
    texts[`media.${i}.label`] = ov?.label ?? item.label ?? `View ${i + 1}`;
    setAttr(`media.${i}.img`, 'alt', ov?.alt ?? item.alt);
    if (ov?.caption ?? item.caption) {
      texts[`media.${i}.caption`] = ov?.caption ?? item.caption ?? '';
    }
  });

  // Features
  texts['highlights.heading'] = ui.highlightsHeading;
  const features = product.features ?? [];
  const featuresOv = override?.features ?? [];
  features.forEach((feature, i) => {
    const ov = featuresOv[i];
    if (ov?.meta ?? feature.meta) {
      texts[`features.${i}.meta`] = ov?.meta ?? feature.meta ?? '';
    }
    texts[`features.${i}.title`] = ov?.title ?? feature.title;
    texts[`features.${i}.description`] = ov?.description ?? feature.description;
  });

  // Specs
  if (product.specs) {
    const specs = product.specs;
    const specsOv = override?.specs;
    texts['specs.heading'] = specsOv?.heading ?? specs.heading ?? ui.specsHeading;
    if (specsOv?.caption ?? specs.caption) {
      texts['specs.caption'] = specsOv?.caption ?? specs.caption ?? '';
    }
    const headers = specsOv?.headers ?? specs.headers ?? ['Metric', 'Measurement'];
    headers.forEach((h, i) => {
      texts[`specs.headers.${i}`] = h;
    });
    (specs.rows ?? []).forEach((row, i) => {
      const ov = specsOv?.rows?.[i];
      texts[`specs.rows.${i}.metric`] = ov?.metric ?? row.metric;
      texts[`specs.rows.${i}.value`] = ov?.value ?? row.value;
      if (ov?.note ?? row.note) {
        texts[`specs.rows.${i}.note`] = ov?.note ?? row.note ?? '';
      }
    });
    if (specsOv?.requirementsHeading ?? specs.requirementsHeading) {
      texts['specs.requirementsHeading'] =
        specsOv?.requirementsHeading ?? specs.requirementsHeading ?? '';
    }
    (specs.requirements ?? []).forEach((req, i) => {
      const ov = specsOv?.requirements?.[i];
      texts[`specs.requirements.${i}.label`] = ov?.label ?? req.label;
      texts[`specs.requirements.${i}.value`] = ov?.value ?? req.value;
    });
  }

  // Install
  if (product.install) {
    const inst = product.install;
    const instOv = override?.install;
    texts['install.heading'] = instOv?.heading ?? inst.heading ?? ui.installHeading;
    if (instOv?.lead ?? inst.lead) {
      texts['install.lead'] = instOv?.lead ?? inst.lead ?? '';
    }
    if (inst.notice) {
      const nOv = instOv?.notice;
      const nTitle = nOv?.title ?? inst.notice.title ?? '';
      if (nTitle) texts['install.notice.title'] = nTitle;
      setAttr('install.notice', 'aria-label', nTitle || ui.noticeAriaLabel);
      texts['install.notice.message'] = nOv?.message ?? inst.notice.message;
      if (inst.notice.link) {
        texts['install.notice.link'] = nOv?.link?.label ?? inst.notice.link.label;
      }
    }
    if (inst.code) {
      texts['install.code.label'] = instOv?.code?.label ?? inst.code.label;
      texts['install.code.content'] = instOv?.code?.content ?? inst.code.content;
      texts['install.copy'] = ui.copyLabel;
    }
    if (instOv?.alternative ?? inst.alternative) {
      texts['install.alternative'] = instOv?.alternative ?? inst.alternative ?? '';
    }
    (inst.disclosures ?? []).forEach((disc, i) => {
      const dOv = instOv?.disclosures?.[i];
      texts[`install.disclosures.${i}.summary`] = dOv?.summary ?? disc.summary;
      (disc.paragraphs ?? []).forEach((p, j) => {
        texts[`install.disclosures.${i}.p.${j}`] = dOv?.paragraphs?.[j] ?? p;
      });
      if (disc.code) {
        texts[`install.disclosures.${i}.code.label`] = dOv?.code?.label ?? disc.code.label;
        texts[`install.disclosures.${i}.code.content`] = dOv?.code?.content ?? disc.code.content;
      }
      if (dOv?.note ?? disc.note) {
        texts[`install.disclosures.${i}.note`] = dOv?.note ?? disc.note ?? '';
      }
    });
  }

  // Footer
  setAttr('footer.nav', 'aria-label', interpolateLabel(ui.footerAriaLabel, product.name));
  const footerLinks = override?.footerLinks ?? product.footerLinks ?? [];
  footerLinks.forEach((link, i) => {
    texts[`footer.links.${i}`] = link.label;
  });
  if (override?.copyright ?? product.copyright) {
    texts['footer.copyright'] = override?.copyright ?? product.copyright ?? '';
  }

  return {
    locale,
    pageTitle: `${product.name} — ${tagline}`,
    metaDescription: description,
    ogImageAlt,
    ui,
    texts,
    attrs,
  };
}

export function buildProductI18nBundles(
  product: ProductConfig,
): Partial<Record<ProductLocale, ProductI18nBundle>> | null {
  if (!product.locales || Object.keys(product.locales).length === 0) return null;
  const baseLocale: ProductLocale = product.lang === 'zh-CN' ? 'zh-CN' : 'en';
  const result: Partial<Record<ProductLocale, ProductI18nBundle>> = {
    [baseLocale]: buildLocaleBundle(product, baseLocale, product.locales[baseLocale]),
  };
  for (const [loc, override] of Object.entries(product.locales) as Array<[ProductLocale, ProductLocalizedCopy]>) {
    if (loc === baseLocale || !override) continue;
    result[loc] = buildLocaleBundle(product, loc, override);
  }
  return result;
}

export const DEFAULT_UI_LABELS: Record<ProductLocale, ProductUiLabels> = {
  en: {
    switcherLabel: '中文',
    switcherAriaLabel: 'Switch language to Chinese',
    toolbarAriaLabel: '{name} navigation',
    heroMetaAriaLabel: 'Release details',
    showcaseHeading: 'Screenshots',
    showcaseAriaLabel: '{name} screenshot views',
    highlightsHeading: 'Highlights',
    specsHeading: 'Performance & Specifications',
    installHeading: 'Install',
    noticeAriaLabel: 'Notice',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    copiedStatus: 'Copied to clipboard',
    copyFailedLabel: 'Copy failed',
    copyFailedStatus: 'Copy failed — please select and copy manually',
    footerAriaLabel: '{name} footer links',
  },
  'zh-CN': {
    switcherLabel: 'EN',
    switcherAriaLabel: 'Switch language to English',
    toolbarAriaLabel: '{name} 导航',
    heroMetaAriaLabel: '版本信息',
    showcaseHeading: '界面预览',
    showcaseAriaLabel: '{name} 界面截图切换',
    highlightsHeading: '特点',
    specsHeading: '性能与规格',
    installHeading: '安装',
    noticeAriaLabel: '说明',
    copyLabel: '复制',
    copiedLabel: '已复制',
    copiedStatus: '已复制到剪贴板',
    copyFailedLabel: '复制失败',
    copyFailedStatus: '复制失败，请手动选中复制',
    footerAriaLabel: '{name} 页脚链接',
  },
};

export function interpolateLabel(template: string, name: string): string {
  return template.replace('{name}', name);
}

/**
 * Safely escape JSON text before embedding inside a <script type="application/json"> tag.
 */
export function serializeJsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029');
}
