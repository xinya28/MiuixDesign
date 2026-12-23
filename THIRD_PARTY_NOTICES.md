# Third-party notices / 上游来源

## miuix-react — direct source base

- Repository: https://github.com/FireGuo1145/miuix-react
- Commit copied: `559d646097804a074c1c8baf18fd5de8e5f7c58e` (2026-12-08, "feat: initial Miuix React component library and Vite demo")
- License status at the time of copying: the repository API returned no license, there was no `LICENSE` file in its tree, and `package.json` had no `license` field. Its README describes it as a React + TypeScript recreation of Miuix.
- Included here: the upstream `src/miuix` component/theme/icon implementation and `src/demo` pages, with the base build configuration. We modified the demo UI into Simplified Chinese, fixed theme/button-color bugs, added the OOBE layer and changed the build output/layout.
- This use follows the task owner's explicit instruction to directly reuse another repository and modify it. The upstream code remains the property of its original author; this project does not claim copyright over those portions. Anyone redistributing this repository publicly or commercially should first clarify the upstream license with FireGuo1145 or replace the copied portions. If the upstream author requests it, remove or replace the relevant files.

## Miuix — design source referenced by miuix-react

- Repository: https://github.com/compose-miuix-ui/miuix
- License: Apache License 2.0 (declared by that project).
- miuix-react recreates the Miuix theme tokens (Colors.kt, TextStyles.kt) and component design in React. MiuixDesign adds its own UI layer on top of that port. No Miuix Kotlin source, APK or bundled brand artwork is included in this repository.
- Reference snapshots examined earlier in this task: commit `7073c7f327e3cbc220f137ab2691fdcd34d76538` and current upstream README / Colors.kt / Switch.kt.

## Other design references

- AndroidX / Jetpack Compose, AndroidLiquidGlass, HyperCeiler, InstallerX-Revived, KernelSU — research references for the earlier HTML exploration and for future native examples. They are not bundled in the current site.

## Original additions in this repository

- `src/demo/Onboarding.tsx`, `src/demo/onboarding.css` (opening animation and five-step OOBE), Chinese localization edits, tests, capture script, documentation and Pages build configuration are original additions by xinya28 and are offered under the MIT License in `LICENSE`, except for the upstream code portions described above.
