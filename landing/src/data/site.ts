// Addresses the landing site links to from more than one page.

export const SITE_URL = 'https://shellwing.app';
export const GITHUB_URL = 'https://github.com/hivepaas/shellwing';
export const HIVEPAAS_URL = 'https://hivepaas.com';

// Where to write about privacy, help, and the Terms: HivePaaS's one mailbox,
// as on hivepaas.com's legal pages.
export const SUPPORT_EMAIL = 'support@hivepaas.com';

// The portal sells Plus and starts its trial: the app's Settings › License
// opens the same page for Buy.
export const PORTAL_URL = 'https://portal.hivepaas.com';
export const PORTAL_PRICING_URL = `${PORTAL_URL}/pricing/shellwing`;

// Shellwing on the App Store: one record for iPhone, iPad and Mac (Universal
// Purchase), so one address. No storefront in it (no /vn/, no /us/), so Apple
// sends a visitor to their own store. The iOS app is there, and the iOS
// downloads link to it.
//
// SHOW_APP_STORE is about the Mac app alone, which Apple has not approved yet:
// until it does, the note in the macOS downloads and the FAQ entry beside it
// would promise a Mac app this page cannot deliver.
export const APP_STORE_URL = 'https://apps.apple.com/app/id6845932866';
export const SHOW_APP_STORE = false;

// The repository's docs.
export const PLATFORMS_DOC_URL = `${GITHUB_URL}/blob/main/docs/platforms.md`;
export const CONFIG_DOC_URL = `${GITHUB_URL}/blob/main/docs/configuration.md`;
export const LICENSE_URL = `${GITHUB_URL}/blob/main/LICENSE`;
export const CONTRIBUTING_URL = `${GITHUB_URL}/blob/main/CONTRIBUTING.md`;

// The hive's products, for the navbar's Products menu and the footer: this
// site's own app is left out of them, the rest link to their own sites.
// The icons are their app icons, in public/products/.
export const TRACEWING_URL = 'https://tracewing.app';
export const PACKWING_URL = 'https://packwing.app';

export interface Product {
  id: string;
  name: string;
  href: string;
  icon: string;
  tagline: string;
  description: string;
}

// This site's own app, so the menu can leave it out.
export const PRODUCT_ID = 'shellwing';

export const PRODUCTS: Product[] = [
  {
    id: 'shellwing',
    name: 'Shellwing',
    href: SITE_URL,
    icon: '/products/shellwing.svg',
    tagline: 'SSH client',
    description:
      'Tabs, split panes, SFTP and port forwarding in a GPU-rendered terminal, with an encrypted vault that syncs between your devices.',
  },
  {
    id: 'tracewing',
    name: 'Tracewing',
    href: TRACEWING_URL,
    icon: '/products/tracewing.svg',
    tagline: 'HTTP debugging proxy',
    description:
      'See, pause and change every request your mobile apps, desktop apps, servers and AI agents make — what DevTools cannot reach.',
  },
  {
    id: 'packwing',
    name: 'Packwing',
    href: PACKWING_URL,
    icon: '/products/packwing.svg',
    tagline: 'File archiver',
    description:
      'ZIP, 7z, tar.xz and tar.zst made and opened on all of your cores at once. RAR, disc images and age files, opened safely.',
  },
  {
    id: 'hivepaas',
    name: 'HivePaaS',
    href: HIVEPAAS_URL,
    icon: '/products/hivepaas.svg',
    tagline: 'Self-hosted PaaS',
    description:
      'Deploy your apps on your own servers: a lightweight platform on Docker Swarm, open source, with no vendor lock-in.',
  },
];
