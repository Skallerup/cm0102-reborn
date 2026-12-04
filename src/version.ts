// Appens version (package.json via Vites define) – uden at hente hele ændringsloggen (ui/changelogData.ts, ~230 KB)
// i moduler, som forsiden bruger. tests/changelog.test.ts sikrer, at ændringsloggens nyeste version er den samme.
export const APP_VERSION: string = __APP_VERSION__;
/** commit'en, denne bygning er lavet af (Vercel; tom lokalt) – sammenlignes med /build.json (ui/versionCheck.ts) */
export const BUILD_SHA: string = typeof __BUILD_SHA__ === 'string' ? __BUILD_SHA__ : '';
