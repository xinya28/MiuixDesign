# 架构说明

MiuixDesign 当前是一个 **Miuix-first 的纯静态 HTML 展示**：没有打包步骤、没有运行时依赖、没有外部网络请求。原生平台工作已按用户要求暂缓，不在这个阶段的仓库中。

## 1. 文件地图

| 路径 | 作用 |
|---|---|
| [site/index.html](../site/index.html) | 唯一入口；首屏主题防闪、manifest、两套 CSS 与两个脚本 |
| [site/assets/css/miuix.css](../site/assets/css/miuix.css) | Miuix 色板（浅 / 深）、reset、页面基础、卡片、列表行、按钮、开关、复选、搜索条、滑块、底部悬浮导航、Dialog / Sheet / Snackbar |
| [site/assets/css/miuix-pages.css](../site/assets/css/miuix-pages.css) | Home、Settings、Theme Settings、About、OOBE、Installer、App Icons 的页面排版与响应式 |
| [site/assets/js/icons.js](../site/assets/js/icons.js) | 原创图标集（SVG symbol）；底部导航的 home / sparkles / box / apps / settings 为填充式，其余为统一线性图标 |
| [site/assets/js/app.js](../site/assets/js/app.js) | 状态、主题、localStorage、视图函数、hash 路由、事件委托、浮层、OOBE、安装模拟、LRU、FPS 与辅助效果 |
| [site/manifest.webmanifest](../site/manifest.webmanifest) | PWA 名称、主题色与图标（无 Service Worker） |
| [scripts/capture.mjs](../scripts/capture.mjs) | 生成 README 与文档所需的桌面 / 移动 / 深色 / OOBE 截图 |
| [tests/smoke.mjs](../tests/smoke.mjs) | 11 组 Playwright Core 端到端断言 |
| [tests/check-links.mjs](../tests/check-links.mjs) | 本地 Markdown 相对链接检查 |

两个脚本是普通 <code>&lt;script defer&gt;</code>，不是 ES Module。这样直接双击 <code>site/index.html</code>（<code>file://</code>）也能工作，不需要服务器或打包器。

## 2. Miuix 设计参数

数值来自 Miuix 公开源码 <code>miuix-ui/src/commonMain/kotlin/top/yukonga/miuix/kmp/theme/Colors.kt</code> 以及 <code>basic/Switch.kt</code>，并与官方浅 / 深色截图逐项对照。

### 颜色 token（节选）

<pre><code>light:
  primary #3482FF, onPrimary #FFFFFF
  background #FFFFFF, onBackground #000000, onBackgroundVariant #8C93B0
  surface #F7F7F7, onSurface #000000, surfaceContainer #FFFFFF
  surfaceContainerHigh #F0F0F0, surfaceContainerHighest #E8E8E8
  outline #D9D9D9, divider #E0E0E0
  disabledPrimary #C2D9FF, disabledOnPrimary #F3F8FF
  secondary #E6E6E6, secondaryContainer #F0F0F0, onSecondaryContainer #A9A9A9

dark:
  primary #277AF7, onPrimary #FFFFFF
  background #242424, surface #000000, surfaceContainer #242424
  onSurface #F2F2F2, onBackground rgba(255,255,255,.90)
  onBackgroundVariant #787E96, onSurfaceSummary rgba(255,255,255,.52)
  surfaceContainerHigh #292929, surfaceContainerHighest #2D2D2D
  outline #404040, divider #393939
  disabledPrimary #253E64, disabledOnPrimary #677993</code></pre>

CSS 中的可读别名（如 <code>--on-surface-summary</code>、<code>--surface-container-high</code>）在 [miuix.css](../site/assets/css/miuix.css) 顶部统一映射。页面主体使用 <code>--surface</code>（浅色 #F7F7F7 / 深色 #000），卡片使用 <code>--surface-container</code>（白 / #242424）。

### 开关几何

- 轨道：宽 49px、高 28px、圆角 99px。
- 滑块：20×20px，浅色白色，距左 4px，行程 21px（开时左缘 25px）。
- 关闭轨道：浅色 <code>surfaceContainerHighest</code>；深色 <code>secondaryContainer</code>。
- 开启：浅色 <code>#3482FF</code>，深色 <code>#277AF7</code>。
- 禁用关：轨道与滑块降低对比；禁用开：浅色 <code>#C2D9FF</code> + <code>#AECDFF</code>，深色 <code>#253E64</code> + <code>#677993</code>。

### 形状与排版

- 卡片圆角默认 28px；关闭 Squircle Shapes 后为 16px，同时按钮圆角改为 15px（CSS <code>html[data-squircle="off"]</code>）。
- 页面标题 36–42px、字重 560、负字距；分组标题 15px、<code>#8C93B0</code>；列表主文字 19px / 500，辅助文字 15px / 灰色；按钮 17.5px、500、高 56px、圆角 22px。
- 页面内容列宽上限 790px，水平居中；Home / Settings / Installer / Apps 保留底部悬浮胶囊导航；OOBE / Theme Settings / About 隐藏导航（后两者左上角返回 Settings）。
- About 与 OOBE 首尾页使用粉彩渐变：浅色 <code>linear-gradient(135deg,#DDE9FF,#F3E8FB,#FFE8EE,#EEE8FF)</code>，深色对应深蓝渐变。没有额外的霓虹光晕或装饰性模糊层。

## 3. 路由与页面

Hash 路由，默认 <code>#/home</code>：

| 路由 | 页面 | 底部导航 | 说明 |
|---|---|---|---|
| <code>#/home</code> | Home | 是 | Miuix 组件总览与交互实验室 |
| <code>#/oobe</code> | OOBE | 否 | 5 步流程；完成后从底部导航再次进入会重置到 1 / 5 |
| <code>#/installer</code> | Installer | 是 | Aurora Notes 模拟安装 |
| <code>#/apps</code> | App Icons | 是 | 异步 LRU 图标缓存实验 |
| <code>#/settings</code> | Settings | 是 | Layout 与 More 设置 |
| <code>#/theme</code> | Theme Settings | 否 | 从 Settings / Home 图标 / Explore sheet 进入 |
| <code>#/about</code> | About | 否 | 从 Settings → About MiuixDesign 进入 |

主要交互：

- Home 搜索只筛选 <code>.home-block[data-search]</code>，不隐藏顶部 SearchBar；无匹配时显示 <code>#homeNoResults</code>。
- Settings 的 <code>Show Page Titles</code>、<code>Title Style</code>、<code>Show Navigation Bar</code>、<code>Show Navigation Badge</code>、<code>Use Floating Navigation Bar</code>、<code>Navigation Bar Style</code> 均映射到真实 CSS 属性 / 重渲染结果。
- Theme Settings 的模式卡切换 Light / Dark；Follow System 使用 <code>prefers-color-scheme</code> 并在系统配色变化时重新渲染；Dynamic Color 将主色切到略亮的同色系；Squircle / Blur / Reduced Motion 通过 <code>html</code> 的 data 属性驱动 CSS。
- About 的四个入口打开真正的模态对话框；点击遮罩（<code>event.target === overlay</code>）、Escape 或 Close 可关闭；焦点在打开后进入浮层内第一个可操作控件，打开期间 <code>body</code> 禁止滚动。

## 4. 状态模型

单个可 JSON 序列化的 <code>state</code> 存于 <code>window.Miuix.state</code>，localStorage key 为 <code>miuixdesign:miuix:v1</code>：

<pre><code>{
  "theme": "light",             // light | dark | auto（followSystem 时）
  "followSystem": false,
  "dynamicColor": false,
  "squircle": true,
  "blur": true,
  "scrollHaptic": true,
  "haptics": true,
  "reduceMotion": false,
  "settings": {
    "showFps": false, "showTitles": true, "titleStyle": "large",
    "showNav": true, "navBadge": true, "floatingNav": true, "navStyle": "glass"
  },
  "home": { "search": "", "sw1": false, "sw2": true,
            "checks": { "c1": false, "c2": true, "c3": "mixed" }, "slider": 60 },
  "oobe": { "step": 0, "accepted": false, "haptics": true, "reminders": true, "completed": false },
  "installer": { "status": "idle", "progress": 0, "option": "recommended" },
  "ui": { "dialog": null, "sheet": null, "appsBatch": false }
}</code></pre>

- <code>persist()</code> 只写 localStorage；<code>applyTheme()</code> 同步 HTML data 属性；<code>App.render()</code> 重建当前路由的 DOM 并重新挂载效果。
- 打开浮层、路由变化、重新渲染后由 <code>renderPortal()</code> 重建 <code>#portal</code>。关闭浮层直接清空 portal 与 <code>ui.dialog</code>/<code>ui.sheet</code>，不重绘页面。
- 所有点击通过 document 上的单一事件委托处理 <code>data-action</code>：<code>toggle-path</code>、<code>toggle-follow</code>、<code>cycle-check</code>、<code>cycle</code>、<code>set-theme</code>、<code>set-path</code>、<code>oobe-*</code>、<code>install-*</code>、<code>cache-*</code>、<code>open-dialog</code>、<code>open-sheet</code>、<code>close-overlay</code>、<code>confirm-reset</code> 等。
- 输入框与滑块使用 <code>input</code> 事件局部更新：Home 搜索不重绘整页以保留焦点；滑块更新 <code>--fill</code>、百分比与 Progress 条宽度并持久化。

## 5. OOBE 状态机

<pre><code>step 0  Welcome（粉彩封面） → Next / Skip
step 1  Appearance：Light/Dark 预览卡与 Follow System → Next
step 2  Privacy：三项本地数据说明 + 圆形复选确认 → 未确认时 Next 禁用；点击事件里仍有校验
step 3  Preferences：Haptic Feedback / Update Reminders / Reduce Motion 开关 → Finish Setup
step 4  All set（粉彩完成页）：主题、隐私确认与版本摘要 → Go to Home / Back</code></pre>

顶部 <code>oobe-progress-label</code> 显示 <code>n / 5</code>；顶部 <code>oobe-prev</code> 在 step 1–4 可用。完成后点击底部 OOBE 导航会把 <code>step / accepted / completed</code> 重置，重新从 1 / 5 开始。OOBE 状态与主题选择写入 localStorage。

## 6. 安装模拟

- <code>startInstallSimulation()</code>：把 <code>installer.status</code> 设为 <code>running</code>，每约 170ms 增加 3–8.5%，重绘 Installer 页。达到 100 后清计时器、标记 <code>done</code> 并弹出 Snackbar。
- 四步状态由 <code>progress</code> 推导（&lt;25、&lt;50、&lt;85、≥85 / done），完成时四个步骤全部为 done。
- 运行中离开 Installer 会清计时器并把状态复位；<code>Reset</code> 也会复位到 0%。
- 安装选项是 <code>role="radio"</code> 的真实按钮；运行中禁用。

## 7. AsyncIconCache

<pre><code>load(key, loader):
  entries.has(key) → touch(key) → hits++ → Promise.resolve(entry)
  inflight.has(key) → dedupes++ → inflight.get(key)
  misses++ → loader() → inflight.set(key, p)
  resolve → inflight.delete(key) → entries.set(key, value) → loads++
            while entries.size > 12: delete oldest → evictions++
  reject → inflight.delete(key) → reject</code></pre>

- 实例是 <code>window.Miuix.iconCache</code>，容量 12。<code>viewApps</code> 初始列 8 个 App；<code>Load all 30</code> 扩展为全部 30 个，必然触发淘汰。
- 图标由本地 <code>appIconUrl(app)</code> 生成 SVG data URL：渐变圆角方形 + 项目原创图标。loader 在 60–148ms 后 resolve，模拟异步读取。
- <code>hydrateAppIcons()</code> 用 <code>appId + ':icon'</code> 作为 key；加载完成后设置真实 <code>&lt;img&gt;</code> 的 <code>src</code>/<code>data-loaded</code>，并更新统计 DOM。
- 与 KernelSU 原实现的差别：以条目数而不是 Bitmap 字节数为容量；key 不含 UID / APK 路径 / 尺寸。

## 8. FPS 监控与辅助

- Settings → Show FPS Monitor 打开后，Home 顶部出现 <code>#fpsPill</code>；<code>startFpsMeter()</code> 用 <code>requestAnimationFrame</code> 统计 500ms 窗口的帧数并更新文字。离开 Home 或关闭设置时取消帧循环。
- Scroll End Haptic：滚动停止 230ms 后，如果 <code>scrollHaptic</code> 与 <code>haptics</code> 都开启，尝试 <code>navigator.vibrate(6–8)</code>（浏览器 / 设备支持时）。
- Snackbar 区域是独立 <code>#snackbar-region</code>，aria-live，最多同时保留 2 条。

## 9. 可访问性与响应式

- 语义：真正的 <code>button</code>、<code>a</code>、<code>input type="range"</code>、<code>search</code>；开关 <code>role="switch"</code> 与 <code>aria-checked</code>；复选 <code>role="checkbox"</code> 且带 <code>mixed</code>；Dialog/Sheet 使用 <code>role="dialog" aria-modal="true"</code> 与标题关联；底部导航 <code>aria-current</code>。
- Focus-visible 统一 2.5px 主题蓝描边；开关 / 复选有单独的焦点环；打开浮层后焦点进入内部，Escape 可关。
- 动效：页面切换 240ms 仅做小幅 translateY + opacity；<code>prefers-reduced-motion</code> 与 Theme Settings 的 Reduce Motion 都会关闭动画 / 过渡。
- 断点：≤520px 收紧页面 padding、列表内边距、按钮与主题预览卡高度；≤380px 再收紧左右 padding。手机 390px 下所有 7 条路由通过 <code>scrollWidth ≤ innerWidth + 1</code> 断言。

## 10. 测试与扩展

- <code>npm test</code> = <code>node tests/smoke.mjs</code>，直接 <code>file://</code> 加载真实站点，11 组断言。可在没有 Edge 的环境用 <code>BROWSER_PATH</code> 指向 Chrome。
- <code>npm run test:links</code> 检查 README / docs 中的本地链接、图片与代码文件是否存在。
- 添加界面：在 app.js 写 <code>viewXxx()</code> 返回页面 DOM，在 <code>ROUTES</code> 注册 hash；顶部加入 <code>TITLES</code>；若作为主标签，加入 <code>NAV_ITEMS</code> 与 <code>NAV_ROUTES</code>；在 <code>afterRender()</code> 处理需要的副作用。
- 添加交互：优先复用 <code>data-action</code> 处理器与现有状态路径；新增 action 时写入 click switch；新增持久字段时写入 <code>DEFAULTS</code> 并在 load 时做一次 normalize（例如旧的 <code>running</code> 安装状态要归一成 idle）。
- 添加视觉 token：先确认 Miuix 上游 Colors.kt 的对应字段，再同时补浅 / 深主题的 CSS 变量，不在页面里硬编码语义颜色。

## 11. 当前限制

- 只做 HTML 展示；不是 Miuix Compose 的移植，也没有发布成 npm 包。
- 原生 Android / C++ / C# 平台工作按用户指示暂停，等 HTML 验收通过后再恢复；当前仓库不含平台源码与 Release。
- Dialog / Sheet 的焦点管理是最小实现（进入浮层 + Escape 关闭），没有完整 focus trap；如需生产级 WAI-ARIA 需补循环 Tab。
- 未接入自动 WCAG 对比度审计；已人工检查浅 / 深色截图与状态。
- 运行时离线；README 徽章与参考链接需要网络才能打开外部页面。
