# 架构说明

## 1. 底座与改动边界

当前仓库的 HTML 展示直接以 **FireGuo1145/miuix-react**（提交 `559d646097804a074c1c8baf18fd5de8e5f7c58e`）为 React 源码底座，技术栈为 React 19 + TypeScript 5.7 + Vite 6：

- `src/miuix/` 保留上游的 Miuix React 实现，包括 `theme/`（语义色 token、文字样式、莫奈动态取色）、`basic/`（基础组件）、`extra/`（偏好项与浮层）、`icons/` 与 `styles/miuix.css`。
- `src/demo/` 在原 Home / Icon / Color / TextStyle / Settings 五个页面上修改，并新增了 About 页与 OOBE。
- 本轮按 **compose-miuix-ui/miuix**（提交 `7073c7f327e3cbc220f137ab2691fdcd34d76538`）的 `example/shared` 与 `example/web` 校准了 UI 外壳；对照的在线演示为 https://compose-miuix-ui.github.io/miuix-wasmJs/ 。
- OOBE 欢迎页参考 **HyperCeiler**（提交 `a4c8ccd1deea40d1c783695dd863a1f8616d5d73`）的 StartupFragment、布局、动效时序与 shader 配色；关于信息页参考 Miuix 官方 `AboutPage.kt` 与 **InstallerX-Revived** 的 `MiuixAboutPage.kt` 信息结构（提交 `4c51e23f168384750a591a14038b8961268db32f`）。
- 以上第三方来源的具体文件、许可证与“参考/复制”的边界见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。

## 2. 构建链路

<pre><code>npm install
npm run build      # tsc -b && vite build → site/
npm run preview    # 本地预览 site/
npm test           # 11 组 Playwright Core 端到端测试（自带临时静态服务器）
npm run test:links # 检查 Markdown 本地链接
npm run capture    # 重新生成 docs/screenshots</code></pre>

- `vite.config.ts`：`base: './'`，`build.outDir: 'site'`。相对 base 是 GitHub Pages 子路径部署所必需的。
- `public/` 的 `favicon.svg`、`manifest.webmanifest`、`.nojekyll` 由 Vite 原样复制到 `site/`。
- `site/` 是已提交的构建产物，Pages 静态托管它；源码在根目录 `src/`，不要直接手改 `site/`。
- 站点运行时不加载外部字体、脚本或图片，Canvas 与 CSS 动效也全部本地实现。

## 3. 主界面外壳（本轮的 UI 校准）

`src/demo/App.tsx` 中的 `DemoShell` 管理：`tab`（0–4）、`settings`、`aboutOpen`、`onboarding` 由上层 `AppContent` 管理。

- **宽屏判定**：与官方 `shouldShowSplitPane()` 同思路，`innerWidth >= 840`，或 `innerWidth >= 600` 且 `innerHeight / innerWidth < 1.2` 时显示桌面布局。监听 resize / orientationchange。
- **桌面外壳**：`aside.demo-sidebar` 放在页面左侧；`>=1200px` 展开为 248px 侧栏，低于 1200px 收起为 80px 图标栏。背景为半透明 surface + 玻璃模糊 + 圆角 28px，内容选项由同一组 Miuix 图标/标签生成。侧栏底部另有“偏好设置”“玻璃”两个章节跳转。
- **移动外壳**：不绘制手机边框、Android 状态栏或手势条；`Scaffold` 内用 Miuix `NavigationBar` 作为五项悬浮底部导航。`isWide` 时不渲染底部导航，而用侧栏的 `nav[aria-label="主导航"]`。
- **顶部应用栏**：改用 Miuix `TopAppBar`。移动端使用可折叠的大标题（大标题 32px）；宽屏传 `small`，显示 19px 居中紧凑标题。设置页在宽屏下通过新增的 `compactWithSubtitle` 支持把 `v0.1.0 (1)` 放在标题下方。
- **设置联动**：`DemoSettings` 只保留真正能作用于外壳的开关：`showTopAppBar`、`showNavigationBar`、`useFloatingNavigationBar`、`showNavigationBadge`、`navDisplayMode`、`showFloatingToolbar`、`showFloatingActionButton`。关闭“显示导航栏”会同时隐藏桌面侧栏或移动底部导航。
- **关于路由**：`SettingsPage` 的“关于 MiuixDesign”触发 `setAboutOpen(true)`；`DemoShell` 在同一 `demo-screen-body` 内改渲染 `<AboutPage>`，保留侧栏选中“设置”，移动端隐藏主标签栏。点击其他主导航会关闭关于页。
- 取消了旧版的 `demo-quick-controls`（右上“深色/全屏/重播引导”浮动按钮）与手机画框状态，主题通过设置中的下拉与 OOBE 外观步骤切换。

## 4. OOBE 欢迎页与四步引导

`src/demo/Onboarding.tsx` + `onboarding.css`：

<pre><code>stage = 'startup' | 0 | 1 | 2 | 3
startup → 0 外观 → 1 隐私与本地数据 → 2 偏好开关 → 3 一切就绪 → onComplete()</code></pre>

### 4.1 startup（HyperCeiler 风格欢迎页）

- DOM 按 `hco-space-top (flex 30)` / 90px Logo / `hco-middle (flex 40)` / `hco-space-bottom (flex 20)` 排列，对应 HyperCeiler 的加权布局；Logo 与字标居中。
- `StartupGlow` 是原创 Canvas-2D：渐变底 + 6 个移动的柔和径向色团（`source-over`），中心叠一层淡紫柔光保证白色字标可读；开场 1.2s 有一个从中心扩散并淡出的光环。混合逻辑按 30fps 限流，离开组件时 `cancelAnimationFrame` 并移除 resize 监听。
- 白色 M 标志为内联 SVG；1.14s `hcoLogoIn` / 0.06s 延迟的 `hcoMarkIn` 与 HyperCeiler 的 0.5→0.95→1 缩放节奏近似；底部 70px 毛玻璃圆形箭头 1.34s 后 `hcoNextIn`（450ms）。
- 欢迎页**不自动跳转**，需要点击“继续：开始设置”；系统 `prefers-reduced-motion: reduce` 时 Canvas 只画一次稳定态（time=2.8s，无光环），CSS 动画延迟归零/时长压到 0.01ms。
- 视觉参考只取了构图、时长与颜色方向；不使用 HyperCeiler 的 AGPL 源码、GLSL、图片或商标。

### 4.2 四步引导

- 第 1 步“外观”：浅色 / 深色真实调用 `useMiuixTheme().setColorMode`。
- 第 2 步“隐私与本地数据”：`role="checkbox"` 的确认项；未确认时“同意并继续”为 disabled。文案说明主题与完成状态存入 localStorage。
- 第 3 步“偏好设置”：3 个真实 `<Switch>`（触感反馈、更新提醒、减弱动效）。开关状态只作用于本次引导；第三项会添加 `ob-reduce-motion` 类压低本页过渡。
- 完成：`completeOnboarding()` 写入 `miuixdesign:onboarded = '1'` 并卸载 OOBE；颜色模式由 `App.onColorModeChange` 写入 `miuixdesign:color-mode`。
- 第 1–3 步右上角可关闭并跳过；第 1 步“上一步”返回欢迎页。设置页的“重新体验启动引导”会设 `showOnboarding = true` 重播整套流程。界面为简体中文，按钮/首页/设置均无横向溢出。

## 5. 关于信息页

`src/demo/AboutPage.tsx` + `about.css`：

- 外层 `section.about-page` 包含：全尺寸 `.about-bg` 渐变背景、绝对定位 `.about-topbar`、独立滚动容器 `.about-scroll`。
- 头部参照 Miuix `AboutPage.kt`：88px 白色 squircle 底 + 74px 我方 favicon；`MiuixDesign` 35px 紫色标题（深色主题为浅紫）；`v0.1.0 (1)` 说明文字。
- 内容由 2 组 Miuix `Card` + `ArrowPreference` 组成：源代码 / 上游 Miuix / miuix-react；MIT 许可 / 第三方组件与来源 / HyperCeiler OOBE 参考。每个外部链接 `window.open(..., '_blank', 'noopener,noreferrer')`。
- 滚动折叠：`onScroll` 读取 `scrollTop / hero.offsetHeight` 得 `progress`；`titleOpacity = clamp((progress - .35)/.2)`，`scrolled = progress >= .92`，`glowOpacity = 1 - progress * 1.15`。标题从透明变为固定居中显示，顶栏与返回按钮在接近折叠时出现毛玻璃底，背景淡出至 surface。
- 底部保留约 52vh（最多 480px）的 `about-tail-space`，保证移动端与桌面都能完成折叠动画；移动端隐藏主标签栏，通过左上角返回按钮回设置。
- “第三方组件与来源”打开已有 Miuix `OverlayBottomSheet`，列出 compose-miuix-ui/miuix、FireGuo1145/miuix-react、ReChronoRain/HyperCeiler、wxxsfxyzm/InstallerX-Revived 的用途与许可，并注明完整信息在 `THIRD_PARTY_NOTICES.md`。

## 6. 主题、字体与状态

- 上游 `MiuixTheme` 把 `MiuixColors` 映射为 `--miuix-*` 变量，并写入 `.miuix-theme-root` 和 `document.documentElement`。
- `App` 用 `useState` 管理受控 `colorMode`（默认读取 localStorage）；`onColorModeChange` 写回 `miuixdesign:color-mode`。设置页“主题设置”下拉与 OOBE 外观步骤都调用 `setColorMode`。
- 为避免上游主题根节点 `.miuix-theme-root button { color: inherit }` 的高优先级覆盖，`miuix.css` 末尾补充更明确的 `.miuix-theme-root .miuix-button*` 颜色规则。
- 上游 `MiuixTheme` 支持浅色、深色、莫奈浅色、莫奈深色；本页设置中可选择它们并即时改变全站主题（包括首页、图标、颜色、文字、设置、关于页、OOBE 后续页）。
- 本地持久化目前仅包含 `onboarded` 与 `color-mode`；设置页的布局开关、莫奈种子色、OOBE 内的触感/提醒/减弱动效均只保留在本次会话状态中。

## 7. 页面与组件

- `App.tsx`：响应式壳、侧栏、主内容区、tab 与设置、OOBE/关于页入口、`SnackbarProvider`。
- `HomePage.tsx`：25 类左右组件与 20+ 控件；本轮按官方 Home 首屏顺序把 RadioButton 移到进度指示附近，TabRow 结构改为 3 项 + 6 项 + 文本内容。
- `IconPage.tsx`：36 个上游图标按首字母分组、`demo-icon-grid` 在宽屏 8 列/手机 4 列；新增 20–40 的预览大小 Slider、搜索、点击复制。
- `ColorPage.tsx`：只用 `useMiuixTheme().colorScheme` 绘制当前主题的 48 个语义色块，不显示 hex 文字；点击仍复制 token 与色值。
- `TextStylePage.tsx`：四组 14 个文字样式，规格由 px 改为 sp 展示。
- `SettingsPage.tsx`：主题设置、布局开关、其他（重播引导、关于）。不再包含手机画框、状态栏与旧的关于对话框。
- `Onboarding.tsx` / `onboarding.css`：`hco-*` 欢迎页 + `ob-*` 四步 OOBE；`hco-glow` 是 Canvas。
- `AboutPage.tsx` / `about.css`：关于信息页与来源底部面板。
- `TopAppBar.tsx`：增加 `compactWithSubtitle` 支持。

## 8. 测试与截图

- `tests/smoke.mjs`：Node HTTP 临时服务器托管 `site/`，Playwright Core 驱动本机 Edge / Chrome（`BROWSER_PATH` 可覆盖）。11 组断言覆盖欢迎页 Canvas 帧间变化/Logo 动画/箭头时序/点击继续、4 步 OOBE、持久化、宽屏 248px 侧栏与紧凑顶栏、主题切换、首页组件、图标/颜色/文字页、关于页折叠与来源抽屉、设置对外壳的作用、重新体验与 390×844 移动端（含关于页）无溢出。
- `tests/check-links.mjs`：检查 README / docs / THIRD_PARTY_NOTICES 中本地 Markdown 链接与 HTML img 来源存在。
- `scripts/capture.mjs`：用同一套临时服务器，初始化已 onboarding / 指定主题状态，截取桌面 1440×960 与移动 390×844 的 27 张 JPEG 截图，包含 about / about-scrolled / about-notices / mobile-about / mobile-about-notices 与两套 OOBE。

## 9. 发布流程（GitHub Pages）

1. `npm run build` 更新 `site/`；
2. 运行 `npm test` 与 `npm run test:links`；
3. 推送源码与 `site/` 到 `main`；
4. GitHub Pages 托管站点并通过 https://xinya28.github.io/MiuixDesign/ 验证页面、启动欢迎页和关于页。

仓库当前没有原生 Release；Android / Windows 示例在 HTML 验收前保持暂缓。

## 10. 已知限制

- 授权：miuix-react 复制时没有许可证；Miuix 官方为 Apache-2.0；HyperCeiler/InstallerX-Revived 仅为视觉与结构参考（AGPL-3.0 / GPL-3.0）。详见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。
- 页面以中文为主，图标名、颜色 token、文字样式 key 保持英文作为组件 API 名称。
- 从 `file://` 直接打开 `site/index.html` 不支持标准 Vite ES Module；可用 `npm run preview` 或 Pages。
- UI 是 React 版 Miuix 移植与 CSS 复现，不等同于官方 Compose/Wasm 的逐像素渲染；图标库只移植了上游的 36 个矢量图标和固定字形，没有官方可变字重图标字体。
- 当前只有 HTML 展示，OOBE 是界面流程演示；Android / Windows 原生示例与 Release 尚未继续。