# Third-party notices / 上游来源与授权

## 1. miuix-react — direct React source base

- Repository: https://github.com/FireGuo1145/miuix-react
- Commit copied: `559d646097804a074c1c8baf18fd5de8e5f7c58e` (2026-12-08, "feat: initial Miuix React component library and Vite demo").
- License status at the time of copying: GitHub API reported no license, there was no `LICENSE` file in the repository tree, and `package.json` had no `license` field. Its README describes the project as a React + TypeScript recreation of Miuix.
- Included here: the `src/miuix` component/theme/icon implementation and the base of the five `src/demo` pages. We changed the demo shell and pages, fixed theme/button-color bugs, added the OOBE and About pages, localised the interface and changed the build output.
- This use follows the task owner's explicit instruction to directly reuse an existing repository and modify it. The upstream code remains the property of its original author; this project does not claim copyright over those portions. Anyone redistributing the repository publicly or commercially should confirm the upstream license with FireGuo1145 or replace the copied portions.

## 2. Miuix official repository — UI and About-page reference (Apache-2.0)

- Repository: https://github.com/compose-miuix-ui/miuix
- License: Apache License 2.0.
- Inspected commit: `7073c7f327e3cbc220f137ab2691fdcd34d76538` (2026-12-22).
- Live demo used for visual comparison: https://compose-miuix-ui.github.io/miuix-wasmJs/ (its deployment workflow builds `:example:web:wasmJsBrowserDistribution`).
- What was used: `example/shared` / `example/web` source and rendered pages were inspected to align the app shell (responsive rail, top app bar, navigation), Home, Icon, Color, TextStyle, Settings and the `AboutPage.kt` hero/glass-card layout. The permissive licence also covers the Miuix design/component ideas recreated in the React port. No Kotlin source, compiled Wasm bundle or Miuix brand artwork is bundled in this repository.
- The original miuix-react port already reproduces Miuix colours/components; its license status is separate and is described above.

## 3. HyperCeiler — startup OOBE visual reference (AGPL-3.0)

- Repository: https://github.com/ReChronoRain/HyperCeiler
- License: GNU Affero General Public License v3.0.
- Inspected commit: `a4c8ccd1deea40d1c783695dd863a1f8616d5d73` (2026-12-17).
- What was inspected: `library/provision/.../StartupFragment.java`, `StartupState.java`, `GlowPainter.java`, `GlowController.java`, `AnimHelper.java`, `provision_startup_layout.xml`, drawables/logo vectors, `values/colors.xml`, `dimens.xml`, `glow.glsl` and Chinese strings.
- What was used: the full-screen welcome composition (weighted vertical layout, 90dp mark above the wordmark, 70dp circular next button at the bottom), overall palette family from the shader parameters, entrance timing (≈0.06s fade, 1.14s logo scale, 1.34s + 450ms next-button reveal) and the principle of an animated halo over flowing colour.
- No HyperCeiler code, shader source, images, logo artwork or strings are copied into this repository. The web welcome layer uses our own mark/name, a dependency-free Canvas-2D glow (written for this project), our own CSS animations and MiuixDesign copy. The visual reference is described here to keep the boundary explicit; if someone later copies HyperCeiler code or assets, the AGPL-3.0 obligations would need to be evaluated for the combined work.

## 4. InstallerX-Revived — About information architecture reference (GPL-3.0)

- Repository: https://github.com/wxxsfxyzm/InstallerX-Revived
- License: GNU General Public License v3.0.
- Inspected commit: `4c51e23f168384750a591a14038b8961268db32f` (2026-12-15).
- What was inspected: `MiuixAboutPage.kt` and `AboutState.kt` for the About page structure: prominent app mark/name/version, scroll-collapsing header, source/license/update information rows.
- What was used: only that arrangement and interaction idea. The implemented React About page is based on the Miuix official `AboutPage.kt` layout and uses components from this repository's miuix-react base. No InstallerX Java/Kotlin source, drawable or text asset is included.

## 5. Other design references

- AndroidX / Jetpack Compose, AndroidLiquidGlass, KernelSU and other sources from the original brief were researched earlier for component/animation principles and future native examples. They are not bundled in the current HTML site.

## 6. Original additions in this repository

- The responsive React shell in `src/demo/App.tsx` and `demo.css`, the revised Home/Icon/Color/TextStyle/Settings layouts, `src/demo/AboutPage.tsx` + `about.css`, the Canvas welcome layer and four-step OOBE in `Onboarding.tsx` + `onboarding.css`, Chinese copy changes, tests, capture script, documentation and build configuration are original additions by xinya28, offered under the MIT License in `LICENSE` except for upstream code described above.

## 7. Practical redistribution note

- The site dependencies (React, React DOM, Vite, TypeScript and Playwright Core for tests) are separately licensed packages from npm and are not vendored into `site/` except the compiled React runtime.
- The miuix-react base has no confirmed upstream licence. Before publishing a new public distribution, confirm that point with its author or replace that portion. The AGPL/GPL projects in sections 3–4 were inspected only as visual/layout references; no code from them is bundled.