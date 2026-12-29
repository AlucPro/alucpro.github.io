export interface ProductLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProductMedia {
  /** Optional stable identifier used for showcase tabs and anchors. */
  id?: string;
  /** Short tab label displayed inside the showcase filter bar. */
  label?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProductHeroConfig {
  /** Relative product icon path (must start with ./ and omit ..). */
  icon?: string;
  iconAlt?: string;
  /** Italicized display subtitle shown beneath the product heading. */
  subtitle?: string;
  primaryCta?: ProductLink;
  secondaryCta?: ProductLink;
  /** Short metadata items separated by dots beneath the CTAs. */
  metaItems?: string[];
}

export interface ProductToolbarConfig {
  links?: ProductLink[];
}

export interface ProductFeature {
  /** Optional concise kicker (e.g. shortcut hint or index). */
  meta?: string;
  title: string;
  description: string;
}

export interface ProductSpecRow {
  metric: string;
  value: string;
  note?: string;
  numeric?: boolean;
}

export interface ProductRequirement {
  label: string;
  value: string;
}

export interface ProductSpecsConfig {
  heading?: string;
  caption?: string;
  note?: string;
  headers?: [string, string, string] | [string, string];
  rows?: ProductSpecRow[];
  requirementsHeading?: string;
  requirements?: ProductRequirement[];
}

export interface ProductCodeSnippet {
  label: string;
  language?: string;
  content: string;
}

export interface ProductInstallNotice {
  title?: string;
  message: string;
  link?: ProductLink;
}

export interface ProductDisclosure {
  summary: string;
  paragraphs?: string[];
  code?: ProductCodeSnippet;
  note?: string;
}

export interface ProductInstallConfig {
  heading?: string;
  lead?: string;
  notice?: ProductInstallNotice;
  code?: ProductCodeSnippet;
  alternative?: string;
  disclosures?: ProductDisclosure[];
}

export interface ProductUiOverride {
  showcaseHeading?: string;
  highlightsHeading?: string;
}

export interface ProductLocalizedCopy {
  tagline?: string;
  description?: string;
  ogImageAlt?: string;
  versionLabel?: string;
  toolbar?: ProductToolbarConfig;
  hero?: ProductHeroConfig;
  media?: Array<Pick<ProductMedia, 'id' | 'label' | 'alt' | 'caption'>>;
  features?: ProductFeature[];
  specs?: ProductSpecsConfig;
  install?: ProductInstallConfig;
  footerLinks?: ProductLink[];
  copyright?: string;
  ui?: ProductUiOverride;
}

export interface ProductConfig {
  /** URL-safe slug matching /^[a-z0-9]+(?:-[a-z0-9]+)*$/ (used for dist/<slug>/). */
  slug: string;
  /** Display name of the product. */
  name: string;
  /** Short one-line positioning statement. */
  tagline: string;
  /** SEO & social meta description. */
  description: string;
  /** Canonical production URL (must use https://). */
  canonicalUrl: string;
  /** Relative favicon path within the product bundle (must start with ./ and omit ..). */
  favicon: string;
  /** Document language attribute (defaults to "en"). */
  lang?: string;
  /** Relative (./...) or https:// Open Graph image path. */
  ogImage?: string;
  /** Optional alt text for Open Graph image. */
  ogImageAlt?: string;
  /** Optional primary call-to-action links (external links must use https://). */
  links?: ProductLink[];
  /** Optional showcase media entries (local paths must start with ./ and omit ..). */
  media?: ProductMedia[];
  /** Optional short status/version label (e.g. "macOS · 0.2.0"). */
  versionLabel?: string;
  /** Optional toolbar navigation links. */
  toolbar?: ProductToolbarConfig;
  /** Optional hero section configuration. */
  hero?: ProductHeroConfig;
  /** Optional core feature grid entries. */
  features?: ProductFeature[];
  /** Optional measured performance specs and system requirements. */
  specs?: ProductSpecsConfig;
  /** Optional installation guide, notices, commands, and disclosures. */
  install?: ProductInstallConfig;
  /** Optional footer navigation links. */
  footerLinks?: ProductLink[];
  /** Optional copyright line shown in the footer. */
  copyright?: string;
  /** Optional localized copy overrides (e.g. "zh-CN") for client-side language switching. */
  locales?: Partial<Record<'en' | 'zh-CN', ProductLocalizedCopy>>;
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_SLUGS = new Set(['_astro', 'assets', 'favicon', 'well-known']);

function assertNonEmptyString(value: unknown, field: string, context: string): void {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`[products] ${context}: "${field}" must be a non-empty string`);
  }
}

function assertLocalRelativePath(value: string, field: string, context: string): void {
  if (!value.startsWith('./')) {
    throw new Error(
      `[products] ${context}: "${field}" must be a relative path starting with "./" (got "${value}")`,
    );
  }
  if (value.split('/').includes('..')) {
    throw new Error(
      `[products] ${context}: "${field}" must not contain parent traversal ".." (got "${value}")`,
    );
  }
}

function assertHttpsUrl(value: string, field: string, context: string): void {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(
      `[products] ${context}: "${field}" must be a valid https:// URL (got "${value}")`,
    );
  }
  if (parsed.protocol !== 'https:') {
    throw new Error(
      `[products] ${context}: "${field}" must use https:// protocol (got "${value}")`,
    );
  }
}

function assertLinkHref(value: string, field: string, context: string): void {
  if (value.startsWith('#')) {
    return;
  }
  if (value.startsWith('./')) {
    assertLocalRelativePath(value, field, context);
    return;
  }
  assertHttpsUrl(value, field, context);
}

function assertValidLink(link: ProductLink, context: string): void {
  assertNonEmptyString(link.label, 'label', context);
  assertNonEmptyString(link.href, 'href', context);
  if (link.external) {
    assertHttpsUrl(link.href, 'href', context);
  } else {
    assertLinkHref(link.href, 'href', context);
  }
}

function assertValidCodeSnippet(snippet: ProductCodeSnippet, context: string): void {
  assertNonEmptyString(snippet.label, 'label', context);
  assertNonEmptyString(snippet.content, 'content', context);
  if (snippet.language !== undefined) {
    assertNonEmptyString(snippet.language, 'language', context);
  }
}

/**
 * Validates product metadata at build time to guarantee self-contained
 * relative asset paths and HTTPS-only external URLs.
 */
export function validateProducts(products: readonly ProductConfig[]): ProductConfig[] {
  const seenSlugs = new Set<string>();

  return products.map((product, index) => {
    const context = product?.slug ? `product "${product.slug}"` : `product[${index}]`;

    assertNonEmptyString(product.slug, 'slug', context);
    if (!SLUG_RE.test(product.slug)) {
      throw new Error(
        `[products] ${context}: "slug" must match ${SLUG_RE} (got "${product.slug}")`,
      );
    }
    if (RESERVED_SLUGS.has(product.slug)) {
      throw new Error(`[products] ${context}: "slug" "${product.slug}" is reserved`);
    }
    if (seenSlugs.has(product.slug)) {
      throw new Error(`[products] ${context}: duplicate slug "${product.slug}"`);
    }
    seenSlugs.add(product.slug);

    assertNonEmptyString(product.name, 'name', context);
    assertNonEmptyString(product.tagline, 'tagline', context);
    assertNonEmptyString(product.description, 'description', context);
    assertNonEmptyString(product.canonicalUrl, 'canonicalUrl', context);
    assertNonEmptyString(product.favicon, 'favicon', context);

    assertHttpsUrl(product.canonicalUrl, 'canonicalUrl', context);
    assertLocalRelativePath(product.favicon, 'favicon', context);

    if (product.ogImage !== undefined) {
      assertNonEmptyString(product.ogImage, 'ogImage', context);
      if (product.ogImage.startsWith('./')) {
        assertLocalRelativePath(product.ogImage, 'ogImage', context);
      } else {
        assertHttpsUrl(product.ogImage, 'ogImage', context);
      }
    }

    if (product.links) {
      product.links.forEach((link, linkIndex) => {
        assertValidLink(link, `${context}.links[${linkIndex}]`);
      });
    }

    if (product.media) {
      const seenMediaIds = new Set<string>();
      product.media.forEach((item, mediaIndex) => {
        const mediaContext = `${context}.media[${mediaIndex}]`;
        if (item.id !== undefined) {
          assertNonEmptyString(item.id, 'id', mediaContext);
          if (!SLUG_RE.test(item.id)) {
            throw new Error(
              `[products] ${mediaContext}: "id" must match ${SLUG_RE} (got "${item.id}")`,
            );
          }
          if (seenMediaIds.has(item.id)) {
            throw new Error(`[products] ${mediaContext}: duplicate id "${item.id}"`);
          }
          seenMediaIds.add(item.id);
        }
        if (item.label !== undefined) {
          assertNonEmptyString(item.label, 'label', mediaContext);
        }
        assertNonEmptyString(item.src, 'src', mediaContext);
        assertNonEmptyString(item.alt, 'alt', mediaContext);
        assertLocalRelativePath(item.src, 'src', mediaContext);
        if (!Number.isInteger(item.width) || item.width <= 0) {
          throw new Error(`[products] ${mediaContext}: "width" must be a positive integer`);
        }
        if (!Number.isInteger(item.height) || item.height <= 0) {
          throw new Error(`[products] ${mediaContext}: "height" must be a positive integer`);
        }
      });
    }

    if (product.toolbar?.links) {
      product.toolbar.links.forEach((link, linkIndex) => {
        assertValidLink(link, `${context}.toolbar.links[${linkIndex}]`);
      });
    }

    if (product.hero) {
      const heroContext = `${context}.hero`;
      if (product.hero.icon !== undefined) {
        assertNonEmptyString(product.hero.icon, 'icon', heroContext);
        assertLocalRelativePath(product.hero.icon, 'icon', heroContext);
      }
      if (product.hero.iconAlt !== undefined) {
        assertNonEmptyString(product.hero.iconAlt, 'iconAlt', heroContext);
      }
      if (product.hero.subtitle !== undefined) {
        assertNonEmptyString(product.hero.subtitle, 'subtitle', heroContext);
      }
      if (product.hero.primaryCta) {
        assertValidLink(product.hero.primaryCta, `${heroContext}.primaryCta`);
      }
      if (product.hero.secondaryCta) {
        assertValidLink(product.hero.secondaryCta, `${heroContext}.secondaryCta`);
      }
      if (product.hero.metaItems) {
        product.hero.metaItems.forEach((item, itemIndex) => {
          assertNonEmptyString(item, `metaItems[${itemIndex}]`, heroContext);
        });
      }
    }

    if (product.features) {
      product.features.forEach((feature, featureIndex) => {
        const featureContext = `${context}.features[${featureIndex}]`;
        if (feature.meta !== undefined) {
          assertNonEmptyString(feature.meta, 'meta', featureContext);
        }
        assertNonEmptyString(feature.title, 'title', featureContext);
        assertNonEmptyString(feature.description, 'description', featureContext);
      });
    }

    if (product.specs) {
      const specsContext = `${context}.specs`;
      if (product.specs.rows) {
        product.specs.rows.forEach((row, rowIndex) => {
          const rowContext = `${specsContext}.rows[${rowIndex}]`;
          assertNonEmptyString(row.metric, 'metric', rowContext);
          assertNonEmptyString(row.value, 'value', rowContext);
        });
      }
      if (product.specs.requirements) {
        product.specs.requirements.forEach((req, reqIndex) => {
          const reqContext = `${specsContext}.requirements[${reqIndex}]`;
          assertNonEmptyString(req.label, 'label', reqContext);
          assertNonEmptyString(req.value, 'value', reqContext);
        });
      }
    }

    if (product.install) {
      const installContext = `${context}.install`;
      if (product.install.notice) {
        const noticeContext = `${installContext}.notice`;
        assertNonEmptyString(product.install.notice.message, 'message', noticeContext);
        if (product.install.notice.link) {
          assertValidLink(product.install.notice.link, `${noticeContext}.link`);
        }
      }
      if (product.install.code) {
        assertValidCodeSnippet(product.install.code, `${installContext}.code`);
      }
      if (product.install.disclosures) {
        product.install.disclosures.forEach((disclosure, disclosureIndex) => {
          const disclosureContext = `${installContext}.disclosures[${disclosureIndex}]`;
          assertNonEmptyString(disclosure.summary, 'summary', disclosureContext);
          if (disclosure.code) {
            assertValidCodeSnippet(disclosure.code, `${disclosureContext}.code`);
          }
        });
      }
    }

    if (product.footerLinks) {
      product.footerLinks.forEach((link, linkIndex) => {
        assertValidLink(link, `${context}.footerLinks[${linkIndex}]`);
      });
    }

    return product;
  });
}
