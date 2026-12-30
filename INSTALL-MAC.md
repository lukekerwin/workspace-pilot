# Install the desktop pilot on Apple Silicon

This is an unofficial fork based on T3 Code 0.1.18. It is independent of T3 Tools, Inc. and has no affiliation, endorsement or support from them. Build locally for your own use. Retain the license and follow [the upstream trademark policy](TRADEMARK.md). Do not redistribute the branded app or installer.

## Before you start

Use your normal Mac account. You need an Apple Silicon Mac, Xcode Command Line Tools, Rust with Cargo and [Vite+](https://viteplus.dev/guide/). Run these checks from a native Terminal. If a tool is missing, install it from its official source or ask your IT team. Review the repository and dependency scripts before running them.

```sh
uname -m
xcode-select -p
rustc --version
cargo --version
vp --version
```

## Build

From a fresh checkout of this repository run the following. The project pins Node and pnpm. No personal configuration, cloud publishing keys or .env file is needed.

```sh
vp i --frozen-lockfile
T3CODE_DESKTOP_SIGNED=false vp run dist:desktop:dmg:arm64
```

## Install

Open the newly built arm64 DMG in the checkout's release folder. Drag **T3 Code (Unofficial)** to Applications. If that name already exists, stop and ask before replacing anything. Leave other apps and their data untouched. Eject the disk image and launch the new app from Applications.

This local build uses an ad hoc signature. It is not notarized. Keep Gatekeeper enabled. If macOS blocks the app, stop and report the exact message to IT or the repository owner. Do not change security policies or remove quarantine attributes.

## First run

Skip optional cloud sign-in if you prefer. Use your own Claude Code or Codex account. On a fresh local workspace the interview opens automatically when an agent is ready. If needed, start a No project chat and enter `/t3-onboarding`. Review the proposed workspace before approving changes. Integrations, financial actions and schedules need separate approval.

The desktop pilot uses `~/.workspace-pilot` for its server data. There are no automatic app updates. For updates, review changes first, then use a clean checkout and repeat the build. Do not send the installer to other people.
