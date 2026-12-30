# BossPOS — mobile code (based on OrderRestro mobile v1.58.4)

Phone-only restaurant POS for Android/iOS (Capacitor). Based on the `mobile/`
folder of https://github.com/Raktim94/orderrestro (AGPL-3.0 — see LICENSE,
NOTICE and COPYRIGHT in this folder; if you share a changed version, its
source must stay open under the same license).

## Changes made for BossPOS (2026-12-30)
1. **Tables hidden from the bottom menu** — bottom tabs are now Sell, Menu,
   Sales, Sync (Kitchen/Shift only if already enabled). The setup checklist
   no longer asks to add tables.
2. **Help and feedback box removed** from the Sync screen (both phone-only
   and legacy connected views), including its Contact / Rate / Share links.
3. **Connect to a server removed everywhere** — the first-launch connect
   form, the Sync "Connect to a server" button, "I already have a server" on
   setup, "Sign in to a server instead" on unlock, the setup checklist step,
   the Servers card, "Open the full app", and "Change server" are all gone.
   The app always starts in phone-only mode; menu and sales stay on the phone.
4. **App renamed to BossPOS** — Android app name, iOS display name,
   Capacitor appName, page titles, backup folder (Download/BossPOS) and
   backup file names. The internal package id (`com.nodedr.orderrestro`)
   and storage keys were intentionally left unchanged so existing data and
   native plugins keep working; change them only if you publish BossPOS as
   a separate store listing.

## Build (Android)
Needs JDK 21 and the Android SDK (platform 35, build-tools 35).

```bash
npm ci
npx cap sync android
cd android
./gradlew assembleDebug   # app/build/outputs/apk/debug
```

## Tests
```bash
node --test www/pos/lib/*.test.mjs   # 177 passing at time of packaging
```
