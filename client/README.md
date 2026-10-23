# client/ — NekoBox fork

Placeholder. Full fork instructions: see `../AGENTS.md`.

## Fork steps

    git clone https://github.com/MatsuriDayo/NekoBoxForAndroid.git client-src

1. Change `applicationId` in `app/build.gradle`.
2. Change `app_name` in `res/values/strings.xml`.
3. Replace launcher icons in `res/mipmap-*`.
4. Pre-provision profile (fetch `GET /api/client/config` on first launch,
   or hardcode a `vless://` string as MVP fallback).
5. Strip `Log.d`/`Log.i` calls that mention `PROXY_SECRET` or `EXIT_UUID`
   from release builds (ProGuard/R8 + manual review).
6. `./gradlew assembleRelease`, sign.
