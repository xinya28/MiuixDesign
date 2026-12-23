# 架构说明

## 1. 底座与改动边界

当前仓库的 HTML 展示以 **FireGuo1145/miuix-react**（提交 <code>559d646097804a074c1c8baf18fd5de8e5f7c58e</code>）为底座，技术栈为 React 19 + TypeScript 5.7 + Vite 6。它不是从零重写的组件库：

- <code>src/miuix/</code> 保留上游的 Miuix React 实现，包括 <code>theme/</code>（53 个颜色 token、14 个文字样式、莫奈动态取色）、<code>basic/</code>（基础组件）、<code>extra/</code>（偏好项与浮层）、<code>icons/</code> 与 <code>styles/miuix.css</code>。
- <code>src/demo/</code> 保留上游的 Home / Icon / Color / TextStyle / Settings 演示页面，所有可见文案被改为中文，并在 App 外壳里接入 OOBE。
- 本项目新增：<code>Onboarding.tsx</code>、<code>onboarding.css</code>、中文文案、主题状态持久化、按钮文字颜色修正、OOBE 重播入口、测试、截图脚本、文档与 Pages 构建。
- 来源与授权提示见根目录 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。

## 2. 构建链路

<pre><code>npm install
npm run build      # tsc -b && vite build → site/
npm run preview    # 本地预览 site/
npm test           # Playwright Core 端到端测试（测试自带临时静态服务器）
npm run test:links # 检查 Markdown 本地链接
npm run capture    # 重新生成 docs/screenshots</code></pre>

- <code>vite.config.ts</code>：<code>base: './'</code>，<code>build.outDir: 'site'</code>。相对 base 是 GitHub Pages 子路径部署所必需的。
- <code>public/</code> 中的 <code>favicon.svg</code>、<code>manifest.webmanifest</code>、<code>.nojekyll</code> 由 Vite 原样复制到 <code>site/</code>。
- <code>site/</code> 是已提交的构建产物，Pages 静态托管它；源码在根目录 <code>src/</code>。不要直接手改 <code>site/</code>，修改源码后重新 <code>npm run build</code>。
- 构建产物没有外部字体、脚本或图片请求；类型校验与 Vite 打包在构建时完成。

## 3. OOBE 状态与开屏动画

新增的 <code>src/demo/Onboarding.tsx</code> 由 <code>AppContent</code> 在首次打开时渲染：

<pre><code>localStorage['miuixdesign:onboarded'] !== '1' → &lt;Onboarding onComplete={...} /&gt;
Onboarding 内部：stage = 'intro' | 0 | 1 | 2 | 3 | 4</code></pre>

- <code>intro</code>：粉彩全屏开屏。CSS 动画包含 <code>obSweep</code>（斜向流光）、<code>obLogoIn</code>（图标缩放入场）、三层 <code>obRing</code>（圆角扩散环）、<code>obTitleIn</code> 与 <code>obProgress</code>（底部进度）。
- 自动过渡：<code>useEffect</code> 在 <code>intro</code> 时设置定时器，正常动效 <strong>2900ms</strong>，系统 <code>prefers-reduced-motion</code> 或本步骤中开启“减弱动效”时 <strong>1100ms</strong>；离开 / 跳过后清理定时器。
- 点击“跳过动画”直接进入第 1 步；完成后将 <code>miuixdesign:onboarded = '1'</code> 并卸载 OOBE，显示 <code>DemoShell</code>。
- 五步：欢迎 → 选择浅色 / 深色 → 隐私与本地数据确认（未勾选时按钮禁用）→ 偏好开关 → 一切就绪。主题切换调用上游 <code>useMiuixTheme().setColorMode</code>，是实际的主题状态变化。
- 重播：设置页最下面的“重新体验开屏引导”和桌面右上角“重播引导”都会把 <code>showOnboarding</code> 设回 true，因此会重新播放开屏。
- “跳过”欢迎页也会将完成标记写入 localStorage，之后可在设置中重播或再次体验。
- CSS 在 <code>@media (prefers-reduced-motion: reduce)</code> 下将动画压到 0.01ms，并隐藏流动光带；计时器仍走 1.1s 的短路径。

## 4. 主题、字体与状态

- 上游 <code>MiuixTheme</code> 把 <code>MiuixColors</code> 映射为 <code>--miuix-*</code> 变量，并写入 <code>.miuix-theme-root</code> 和 <code>document.documentElement</code>。
- 上游 <code>App.tsx</code> 之前固定 <code>&lt;MiuixTheme colorMode="light"&gt;</code>，受控模式让“深色 / 浅色”按钮不生效。现改为：<code>App</code> 用 <code>useState</code> 管理 <code>colorMode</code>（默认读取 localStorage），<code>onColorModeChange</code> 写回 localStorage（key <code>miuixdesign:color-mode</code>）；<code>MiuixTheme</code> 保持受控。
- 为避免上游主题根节点 <code>.miuix-theme-root button { color: inherit }</code> 的高优先级覆盖，<code>miuix.css</code> 末尾补充了更明确的 <code>.miuix-theme-root .miuix-button*</code> 颜色规则（主按钮 / 次按钮 / 危险按钮 / 禁用态）。
- 中文标题、按钮、提示、对话框和 OOBE 文案已本地化；组件名、token key、图标 API 标识保持英文作为代码 API。
- 上游的 <code>MiuixTheme</code> 支持浅色、深色、莫奈浅色、莫奈深色四种模式，并可根据种子色计算莫奈配色；本页设置中可选择它们并实时预览。
- 上游 Demo 的 <code>settings</code>（布局开关等）仅在组件内 state 中，不持久化；<code>onboarded</code> 与 <code>color-mode</code> 持久化。

## 5. 页面与组件

- <code>src/demo/App.tsx</code>：设置应用外壳。底部 5 项 Miuix <code>NavigationBar</code>（首页 / 图标 / 颜色 / 文字样式 / 设置），顶部 <code>TopAppBar</code>、手机预览外框与 Android 状态栏、快捷按钮（深色/浅色、手机/全屏、重播引导）、<code>SnackbarProvider</code>。
- <code>HomePage.tsx</code>：约 25 类组件与 20+ 交互控件（搜索建议、开关 / 复选 / 单选、按钮计数、Tab、面包屑、滑块、输入、数字选择器、偏好项、下拉 / 选择器、对话框、底部面板、Snackbar、取色器、玻璃表面）。
- <code>IconPage.tsx</code>：上游图标目录、搜索过滤与点击复制代码片段。
- <code>ColorPage.tsx</code>：当前主题、静态浅色 / 深色、动态浅色 / 深色五组色卡。
- <code>TextStylePage.tsx</code>：四组 14 个文字样式层级与中英数样例。
- <code>SettingsPage.tsx</code>：颜色模式、莫奈种子取色器、顶部应用栏、底部导航栏、悬浮导航 / 角标 / 显示方式、悬浮工具栏 / 操作按钮、手机画框 / 状态栏、重新体验开屏引导、关于 MiuixDesign 对话框。
- <code>onboarding.css</code> 的类名均以 <code>ob-</code> 开头，避免与上游样式冲突。

## 6. 测试与截图

- [tests/smoke.mjs](../tests/smoke.mjs)：用 Node <code>http</code> 启动临时静态服务器托管 <code>site/</code>，用 Playwright Core 启动本机 Edge / Chrome（<code>BROWSER_PATH</code> 可覆盖）。8 组断言覆盖开屏动画、外观切换、隐私门槛、偏好、完成 OOBE、持久化、重播、首页主要控件、五个导航页面、移动端 390px 布局；上下文设置 <code>reducedMotion:'reduce'</code> 以稳定测试短计时路径，且检查动画名称存在。
- [tests/check-links.mjs](../tests/check-links.mjs)：检查 README / docs 中本地 Markdown 链接与图片目标存在。
- [scripts/capture.mjs](../scripts/capture.mjs)：用同一套临时静态服务器，通过 localStorage 初始化已 onboarding / 指定主题的状态，截取桌面 1440×960 与移动 390×844 的 JPEG 文档截图。

## 7. 发布流程（GitHub Pages）

1. <code>npm run build</code> 更新 <code>site/</code>；
2. 推送 <code>site/</code> 与源码到 <code>main</code>；
3. 将 <code>site/</code> 内容发布为 <code>gh-pages</code> 分支并启用 GitHub Pages（<code>https://xinya28.github.io/MiuixDesign/</code>）；
4. 验证线上页面的标题、OOBE 开屏动画和主要交互。

仓库当前没有原生 Release；Android / Windows 示例在 HTML 验收前保持暂缓。

## 8. 已知限制

- 复用上游 miuix-react 的授权情况见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。其复制时无 LICENSE 文件；作为公开仓库再分发前，建议取得作者许可或替换为已明确授权的实现。
- 页面以中文为主，但图标名、颜色 token、文字样式的 key 保持英文，因为它们是组件 API 名称。
- 从 <code>file://</code> 直接打开 <code>site/index.html</code> 不再支持（标准 Vite ES Module 需要 HTTP 服务器）；可用 <code>npm run preview</code> 或 Pages。
- 只保留上游的五个 Demo 页面和新增的 OOBE，没有移植此前手写版的 Installer、应用图标缓存、独立关于页等实验页面；它们不是本次“直接使用上游仓库”的范围。
