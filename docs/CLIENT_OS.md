# Product A — OS-level client (NekoBox fork)

## Goal

A minimal Android app that pre-provisions a single VLESS profile and lets the
user connect in one tap. Full-system VPN via Android `VpnService`. No profile
editing, no advanced settings, no subscriptions.

## Base

Fork of [NekoBox for Android](https://github.com/MatsuriDayo/NekoBoxForAndroid).

## What changes in the fork

### Branding
- `applicationId` → `com.<yourgame>.client`
- `app_name` → innocuous ("Notes", "Weather", "Terminal")
- Launcher icons replaced.

### Pre-provisioned profile
On first launch:
- If `localStorage`/prefs has no profile: fetch `GET /api/client/config` with a
  device-bound token, parse the returned `vless://` URL, create a `ProxyEntity`.
- If the fetch fails (offline): fall back to a hardcoded `vless://` string
  bundled in the APK (MVP only — rotate via update).

### UI stripped
- Remove: profile editor, routing, groups, subscriptions, advanced settings.
- Keep: main screen with a single "Connect" button + status.
- Auto-request VPN permission on first connect.

### Secrets hygiene
- Strip all `Log.d` / `Log.i` that reference `PROXY_SECRET` or `EXIT_UUID`
  in release builds (ProGuard/R8 + manual review).
- The hardcoded fallback profile in the APK must not be the production secret;
  use a dedicated `MVP_FALLBACK_UUID` that's rotated on every release.

## Distribution

- MVP: sideload APK (private).
- Later: Google Play (requires VPN disclosure per Play policy) or F-Droid.

## Not in scope for Product A

- Desktop (Windows/macOS/Linux) — separate fork later (Hiddify or v2rayN).
- iOS — separate implementation (Network Extension + Swift).