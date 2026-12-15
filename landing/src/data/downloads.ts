// The release the download section offers, and its files: named as Shellwing's
// scripts/package_*.sh name them. A new release changes VERSION only.
//
// The App Store's app is not one of these files and has its own version there,
// which its page says: VERSION is the desktop release alone, and storeApps
// names no version at all.

import { APP_STORE_URL, GITHUB_URL } from './site';

export const VERSION = '1.0.2';
export const RELEASE_URL = `${GITHUB_URL}/releases/tag/v${VERSION}`;
export const RELEASES_URL = `${GITHUB_URL}/releases`;

const file = (name: string) =>
  `${GITHUB_URL}/releases/download/v${VERSION}/${name}`;
const v = VERSION;

export type OsId = 'macos' | 'windows' | 'linux' | 'ios' | 'android';

export interface Download {
  label: string;
  /** What it is, beside the label: the file's kind or the machine. */
  note: string;
  href: string;
  /** The one the big button offers for this system. */
  primary?: boolean;
}

export interface Os {
  id: OsId;
  name: string;
  requires: string;
  downloads: Download[];
  /** How to install it, in a few steps. */
  steps: string[];
  /** The first launch: what the system asks. */
  firstRun: string;
  /** Commands to paste, if any. */
  commands?: string;
  /** How its Mac App Store app differs from these files, when the site offers it
   * (SHOW_APP_STORE). */
  appStore?: string;
}

/** A system whose app comes from a store, with no file to download here. */
export interface StoreApp {
  id: OsId;
  name: string;
  requires: string;
  /** The store's page for the app. */
  href: string;
  /** The row that leads there: its label, and what it says beside it. */
  label: string;
  note: string;
  /** How to install it, in a few steps. */
  steps: string[];
  /** The first launch: what the system asks. */
  firstRun: string;
}

/** A system with an app on the way: a tab that says so, and no files. */
export interface ComingSoon {
  id: OsId;
  name: string;
  text: string;
}

export const systems: Os[] = [
  {
    id: 'macos',
    name: 'macOS',
    requires: 'macOS 13 Ventura or later',
    downloads: [
      {
        label: 'Apple silicon',
        note: 'M1 and later · .dmg',
        href: file(`shellwing_${v}_macos_aarch64.dmg`),
        primary: true,
      },
      {
        label: 'Intel',
        note: '.dmg',
        href: file(`shellwing_${v}_macos_x86_64.dmg`),
      },
    ],
    steps: [
      'Open the .dmg.',
      'Drag Shellwing into Applications.',
      'Open it from Applications or Spotlight.',
    ],
    firstRun:
      'Signed and notarized by Apple. macOS asks once whether to open an app downloaded from the internet: choose Open.',
    commands: `# Or with Homebrew
brew install --cask hivepaas/tap/shellwing`,
    appStore:
      'Also on the Mac App Store, in Apple’s sandbox, updated by the App Store. Plus there is a monthly or yearly subscription bought in the app, shared with the iPhone and iPad app, and a key bought here counts too. It has no local terminal, no ssh-agent, ProxyCommand or X11 forwarding, asks once for ~/.ssh, and syncs through Git with its built-in engine only. The .dmg has none of these limits.',
  },
  {
    id: 'windows',
    name: 'Windows',
    requires: 'Windows 10 or 11, x64',
    downloads: [
      {
        label: 'Installer',
        note: 'x64 · .exe, no admin rights',
        href: file(`shellwing_${v}_windows_x86_64-setup.exe`),
        primary: true,
      },
      {
        label: 'Portable',
        note: 'x64 · .zip',
        href: file(`shellwing_${v}_windows_x86_64.zip`),
      },
    ],
    steps: [
      'Run the installer: it installs for you, without admin rights.',
      'Start Shellwing from the Start menu.',
      'Updates install themselves when you say so.',
    ],
    firstRun:
      'Not signed yet: SmartScreen may say "Windows protected your PC". Choose More info › Run anyway.',
  },
  {
    id: 'linux',
    name: 'Linux',
    requires:
      'glibc 2.35+ (Ubuntu 22.04, Debian 12, Fedora, openSUSE Leap 15.6 or newer), Wayland or X11',
    downloads: [
      {
        label: 'AppImage',
        note: 'x86_64 · any distribution, updates itself',
        href: file(`shellwing_${v}_linux_x86_64.AppImage`),
        primary: true,
      },
      {
        label: 'AppImage',
        note: 'aarch64',
        href: file(`shellwing_${v}_linux_aarch64.AppImage`),
      },
      {
        label: 'Debian / Ubuntu',
        note: 'amd64 · .deb',
        href: file(`shellwing_${v}_amd64.deb`),
      },
      {
        label: 'Debian / Ubuntu',
        note: 'arm64 · .deb',
        href: file(`shellwing_${v}_arm64.deb`),
      },
      {
        label: 'Fedora / openSUSE',
        note: 'x86_64 · .rpm',
        href: file(`shellwing_${v}_x86_64.rpm`),
      },
      {
        label: 'Fedora / openSUSE',
        note: 'aarch64 · .rpm',
        href: file(`shellwing_${v}_aarch64.rpm`),
      },
      {
        label: 'Tarball',
        note: 'x86_64 · .tar.gz',
        href: file(`shellwing_${v}_linux_x86_64.tar.gz`),
      },
      {
        label: 'Tarball',
        note: 'aarch64 · .tar.gz',
        href: file(`shellwing_${v}_linux_aarch64.tar.gz`),
      },
    ],
    steps: [
      'AppImage: make it executable and run it. It updates itself.',
      'Debian or Ubuntu: install the .deb with apt.',
      'Fedora: install the .rpm with dnf. openSUSE: with zypper.',
      'The .deb and .rpm do not update themselves: the app shows the commands that do.',
    ],
    firstRun:
      'Where FUSE is missing, run the AppImage with --appimage-extract-and-run. The .rpm is not signed: dnf warns and goes on, and zypper needs --no-gpg-checks.',
    commands: `# AppImage
chmod +x shellwing_${v}_linux_x86_64.AppImage
./shellwing_${v}_linux_x86_64.AppImage

# Debian / Ubuntu
curl -LO ${file(`shellwing_${v}_amd64.deb`)}
sudo apt install ./shellwing_${v}_amd64.deb

# Fedora
curl -LO ${file(`shellwing_${v}_x86_64.rpm`)}
sudo dnf install ./shellwing_${v}_x86_64.rpm

# openSUSE
curl -LO ${file(`shellwing_${v}_x86_64.rpm`)}
sudo zypper --no-gpg-checks install ./shellwing_${v}_x86_64.rpm`,
  },
];

// Shellwing for iPhone and iPad, on the App Store since December 2026. The Mac
// app of the same record is not approved yet: that one is SHOW_APP_STORE.
export const storeApps: StoreApp[] = [
  {
    id: 'ios',
    name: 'iOS',
    requires: 'iOS 17 or iPadOS 17 or later, on iPhone and iPad',
    href: APP_STORE_URL,
    label: 'App Store',
    note: 'iPhone and iPad · free, with Plus in the app',
    steps: [
      'Open the App Store page and install it, as you would any app.',
      'Add your hosts, or sync your vault to bring them from your computer, with their keys and passwords.',
      'Plus is a monthly or yearly subscription bought in the app, on every iPhone and iPad signed in to your Apple Account.',
      'The App Store updates it.',
    ],
    firstRun:
      'Installed by the App Store, so iOS asks nothing the first time. It needs iOS 17, and an iPhone or iPad on an older system cannot run it.',
  },
];

export const comingSoon: ComingSoon[] = [
  {
    id: 'android',
    name: 'Android',
    text: 'Shellwing for Android is coming soon, with your hosts, vault and sync.',
  },
];
