# Ouken Launcher

A fork of [Millida Launcher](https://github.com/millida/launcher) (GPL-3.0-only) with all of the original project's
closed services, telemetry and branding being removed. Nothing here is affiliated with or endorsed by Millida.

## Rules of this fork

- The launcher must never contact Millida servers (`*.millida.net`, `*.millida.trade`). Enforced at the DNS resolver
  (`engine/core/doh.rs`, `is_blocked_host`) and in the webview CSP, so leftovers cannot phone home while they are removed.
- No telemetry, no "online" pulse, no uninstall report, no remote error reports.
- Updates come only from this repository's releases. Until this fork has its own signing key (`pubkey` in
  `src-tauri/tauri.conf.json` is still the original project's), updates cannot install: that is intentional.
- Accounts: Microsoft sign-in (device code, direct to Microsoft/Mojang) and offline/Ely.by; no cloud account.
- Brand assets of the original (name, logo, icons, cape, background art) are being replaced; see `TRADEMARK.md`.

## Status

- [x] Stage 1: network kill-switch for Milida hosts, updater endpoints and CSP pointed away from them
- [ ] Stage 2: remove telemetry / heartbeat / uninstall report / error upload code
- [ ] Stage 3: remove Milida account, friends, chat, calls, store, cosmetics, hosting, cloud backups, mod, CDN mirror
- [ ] Stage 4: rebrand (name, identifier, icons, strings, deep-link scheme), own signing key, own CurseForge key
- [ ] Stage 5: CI for Windows/Linux/macOS builds
