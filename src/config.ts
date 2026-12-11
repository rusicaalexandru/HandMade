/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE SETTINGS — the only file you usually need to touch.
 * ─────────────────────────────────────────────────────────────────────────
 *  Change your name, Instagram, theme, or how many latest photos show.
 *  Product data lives in src/data/products.json.
 */
export const siteConfig = {
  /** Shown in the header, footer and page titles. */
  brandName: 'HandMade',

  /**
   * Theme file to use (without the .css extension).
   * Files live in src/styles/themes/. Add your own by copying _template.css.
   * Options that ship with the site:
   *   'warm-rustic' | 'minimal-modern' | 'festive' | 'summer'
   */
  theme: 'warm-rustic',

  /** Number of latest-work photos visible before "Show more". */
  latestVisible: 6,

  /** Show sold pieces in the collection (they keep their status). */
  showSoldProducts: true,

  /** Show the "Sold" badge on product cards and latest-work photos. */
  showSoldBadge: true,

  /** Prices are stored in this currency; labels are formatted automatically. */
  currency: 'EUR',

  /**
   * Browser toolbar colour on mobile (the `<meta name="theme-color">` value).
   * Match it to the top of the active theme — e.g. '#13221b' for festive.
   */
  themeColor: '#f7f0e4',

  contact: {
    /**
     * Instagram is the main way to order. Replace both values when you are
     * ready — they are used for every "Message me" link on the site.
     */
    instagramHandle: 'your_instagram',
    instagramUrl: 'https://www.instagram.com/your_instagram/',

    /** Optional — leave empty to hide these buttons. */
    email: '',
    whatsapp: '',
  },

  /** Optional — e.g. "Lisbon, Portugal". Leave empty to hide. */
  location: '',
};

export type SiteConfig = typeof siteConfig;
