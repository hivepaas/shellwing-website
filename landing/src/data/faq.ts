// The home page's questions: shown by FAQ.astro, and given to search engines
// as a FAQPage (index.astro). Plain text, as JSON-LD needs.

import { SHOW_APP_STORE } from './site';

export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: 'Is Shellwing free?',
    answer:
      'Yes. Shellwing is free software under the GPL-3.0. Every feature on this page works without an account, and syncing through storage of your own (a synced folder, WebDAV, S3 or a Git repository) is free and has no limits.',
  },
  {
    question: 'How do AI agents use my servers through Shellwing?',
    answer:
      "In Settings › AI, add your client (Claude Code, Claude Desktop, Codex CLI, Cursor, VS Code, Windsurf, Zed, Gemini CLI, Cline, or any that speaks MCP) and paste the config Shellwing shows into it. Then give it hosts, or this computer's own terminal: for how long, and what it may do there (run commands, read or write files, read and add to your notes, use your snippets). Shellwing signs in for the agent with what you saved, so it never sees a key, a password or a passphrase. Commands on your risky list wait until you allow them, AI activity keeps everything it ran, and you can pause it or take a host back at any time.",
  },
  {
    question: 'How do I install it, and how does it update?',
    answer:
      'Download it for your system above: a .dmg for macOS (or brew install --cask hivepaas/tap/shellwing), an installer for Windows, an AppImage, a .deb or an .rpm for Linux; on iPhone and iPad it comes from the App Store, which updates it. The app tells you when a newer version is out. The .dmg app, the Windows installer and the AppImage update themselves when you say so; for a .deb or an .rpm, the app shows the commands. The macOS app is signed and notarized by Apple, so macOS only asks once whether to open an app from the internet. The Windows installer is not signed yet, so SmartScreen asks you to allow it the first time.',
  },
  ...(SHOW_APP_STORE
    ? [
        {
          question: 'The Mac App Store, or the .dmg?',
          answer:
            'Both are Shellwing, with the same SSH, SFTP, port forwarding, vault, sync and AI. The App Store’s runs in Apple’s sandbox: the App Store updates it, Plus there is a monthly or yearly subscription bought in the app — though a key bought on this site counts in it too — it asks once for ~/.ssh, it has no local terminal, no ssh-agent (1Password’s included), ProxyCommand or X11 forwarding, and it syncs through Git with its built-in engine only. The .dmg has none of these limits, and updates itself when you say so.',
        },
      ]
    : []),
  {
    question: 'Why Rust and Zig?',
    answer:
      'The app is Rust, drawn with GPUI, the GPU UI framework Zed is built on. The terminal itself is libghostty-vt, the core of the Ghostty terminal, written in Zig: it parses on its own thread, so heavy output never stalls the window. No browser engine, no Electron.',
  },
  {
    question: 'Can it replace my terminal app?',
    answer:
      'Yes. A local terminal opens beside the SSH tabs with your own shell ($SHELL, or PowerShell on Windows), or set local_shell to fish or anything else. Splitting, find, snippets and typing into every pane work the same as over SSH.',
  },
  {
    question: 'Do I have to move my hosts over?',
    answer:
      'No. Shellwing reads ~/.ssh/config as OpenSSH does: aliases, Match blocks, ProxyJump, ProxyCommand, forwards, identity files, known_hosts, agents such as 1Password or Secretive, and certificates. Saved hosts in hosts.toml add groups, colors, tags and more on top.',
  },
  {
    question: 'Where are my passwords and keys kept?',
    answer:
      'In the vault, an encrypted file on your device, unlocked through the system keychain, Windows Hello, Touch ID or a passphrase. When it syncs, it is encrypted end to end before it leaves the device: the storage it syncs through sees only ciphertext. A recovery key always opens it. You can also have Shellwing hide its windows when you are away, until your system says it is you.',
  },
  {
    question: 'Are environments safe to load on a server?',
    answer:
      'Nothing is loaded unless you choose it. Values are sent with the terminal echo off and the command kept out of the shell history, and a snippet that needs an environment runs in a subshell that drops it when done. While loaded, root on that server can read them, so load them on servers you trust and unload them when done.',
  },
  {
    question: 'Is there a mobile app?',
    answer:
      'Shellwing for iPhone and iPad is on the App Store, free, and needs iOS 17 or later: the same core as the desktop app, with your hosts, vault and sync, and Face ID to lock it. Plus there is a monthly or yearly subscription bought in the app. Android is coming soon.',
  },
];
