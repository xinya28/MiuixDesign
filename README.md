<div align="center">
  <img src="site/assets/img/favicon.svg" width="88" alt="MiuixDesign 标志" />
  <h1>MiuixDesign</h1>
  <p><strong>严格按照 Miuix 的视觉语言做的 HTML UI 展示。</strong></p>
  <p>
    <a href="https://xinya28.github.io/MiuixDesign/"><img alt="Live demo" src="https://img.shields.io/badge/LIVE%20DEMO-xinya28.github.io%2FMiuixDesign-3482FF?style=for-the-badge&logo=githubpages&logoColor=white" /></a>
    <img alt="HTML showcase" src="https://img.shields.io/badge/STATUS-HTML%20awaiting%20review-F0F0F0?style=for-the-badge&logoColor=333333" />
    <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/LICENSE-MIT-12A67B?style=for-the-badge" /></a>
  </p>
  <p>
    <img alt="HTML" src="https://img.shields.io/badge/HTML-vanilla%20%2F%20zero%20build-E44D26?style=flat-square&logo=html5&logoColor=white" />
    <img alt="Miuix" src="https://img.shields.io/badge/Design-Miuix%20official%20tokens-3482FF?style=flat-square" />
    <img alt="Offline" src="https://img.shields.io/badge/Runtime-offline%20%2F%20no%20requests-555555?style=flat-square" />
  </p>
</div>

![MiuixDesign Home](docs/screenshots/home.jpg)

> **当前阶段：只完成并交付 HTML 展示，等待验收。** 按最新要求，Android、Windows C++ 与 Windows C# 示例暂缓推进；本仓库当前只包含 HTML 展示、文档与测试，不包含原生平台源码或 Release 资产。验收通过后再继续平台部分。

> **非官方声明**：MiuixDesign 是独立的设计实现，不是 Miuix、Xiaomi、HyperOS 或其他参考项目的官方产品，也没有获得其背书。我们研究并采用公开的 Miuix 颜色 token 与组件尺寸来对齐视觉语言，不包含其品牌 Logo 或 Kotlin 源代码副本。

## 立即查看

| 入口 | 地址 | 说明 |
|---|---|---|
| 在线预览 | [xinya28.github.io/MiuixDesign](https://xinya28.github.io/MiuixDesign/) | GitHub Pages 静态托管 |
| 本地直接打开 | [site/index.html](site/index.html) | 双击即可，不需要构建 |
| 本地静态服务器 | <code>python -m http.server 8080 -d site</code> | 打开 <code>http://localhost:8080</code> |

默认进入 **Home**（Miuix 风格组件总览）。页面底部悬浮胶囊导航可切换 Home、OOBE、Installer、Apps、Settings；Setting 内可进入 Theme Settings 与 About。OOBE、Theme Settings、About 是沉浸式页面，按 Miuix 的页面结构隐藏底部导航。

## 这次按 Miuix 做了什么

旧版 HTML 使用了大量自定义渐变、侧栏和装饰光晕，偏离了 Miuix 的克制视觉，已整体替换。新版直接对照 Miuix 官方浅色 / 深色截图与公开源码中的设计参数重建：

- **默认色板严格采用 Miuix 公开 token**：浅色主色 <code>#3482FF</code>，页面灰底 <code>#F7F7F7</code>，纯白卡片 <code>#FFFFFF</code>，正文黑色；深色页面纯黑 <code>#000000</code>、卡片 <code>#242424</code>、主色 <code>#277AF7</code>。完整字段见 [miuix.css](site/assets/css/miuix.css)。
- **开关几何按 <code>Switch.kt</code>**：轨道 49×28，滑块 20，起点 4，行程 21；包含浅色 / 深色 / 禁用开 / 禁用关的对应颜色。
- **Miuix 卡片与排版**：无边框的 28px 大圆角卡片，宽松的列表行高，灰色分组标题（<code>#8C93B0</code>），大号轻中黑标题；关闭 Squircle Shapes 时卡片半径与按钮半径会一起变化。
- **Home 按官方截图重建**：大标题 Home、搜索胶囊、分组标题 SearchBar / Basic Component / Switch / Checkbox / Button / Slider / Dialog &amp; Sheet、Start / Title / Summary / End 列表行、4 个胶囊开关、6 个圆形复选状态、2×2 Miuix 按钮。全部可交互。
- **Settings 按官方截图重建**：<code>Show FPS Monitor</code> 开关（开启后可在 Home 看到实时 FPS）、<code>Theme Settings</code> 行、Layout 分组的标题显示、标题层级、底部导航显示 / 角标 / 悬浮 / Glass·Solid 样式，全部真实控制页面。
- **Theme Settings 按官方截图重建**：并排的 Light Mode / Dark Mode 蓝色预览卡（选中带蓝色双描边）、Follow System、Monet Dynamic Color、Enable Squircle Shapes、Enable Blur Effect、Enable Scroll End Haptic、Enable Reduced Motion。
- **About 按官方截图的粉彩背景重建**：全屏浅蓝 → 淡粉 → 淡紫渐变（深色为深蓝渐变）、白色圆角应用图标、大号紫色 / 蓝色标题、半透明大圆角卡片与右侧灰色值 / 箭头。
- **OOBE 用 Miuix 组件重做**：5 步流程、返回箭头、<code>1 / 5</code> 进度、粉彩欢迎与完成页、Miuix 模式选择、本地数据说明与未确认时禁用的继续按钮、Haptics / Reminders / Reduce Motion 真实开关。
- **底部导航是 Miuix 悬浮胶囊**：白色 / 半透明胶囊、轻阴影、当前项浅灰圆角底，图标 + 标签；可在 Settings 中切换是否悬浮、是否 Glass 风格、是否显示角标。

## 界面与组件

### 七个界面

| 界面 | 入口 | 内容 |
|---|---|---|
| **Home** | 默认页；底部 Home | Miuix 组件总览：SearchBar、Basic Component、Switch、Checkbox、Button、Slider、Dialog &amp; Sheet，顶部快捷进入 Theme Settings 与 Explore 面板 |
| **OOBE** | 底部 OOBE；Settings → Run OOBE Again | 5 步引导：欢迎 → 选择 Light / Dark → 隐私与本地数据确认 → Preferences → All set；完成后进入 Home |
| **Installer** | 底部 Installer | 虚构应用 Aurora Notes 的安装流程：准备 / 验证 / 写入 / 完成四个状态、选项单选框、0–100% 模拟进度、完成与重置 |
| **Apps** | 底部 Apps | 真实的异步图标 LRU 实验：容量 12，命中 / 未命中 / 加载 / 淘汰统计，重载、加载 30 项压力测试、清空缓存 |
| **Settings** | 底部 Settings | Miuix 风格设置页：FPS 监控、Theme Settings 入口、Layout 分组、More 分组、重置数据确认对话框 |
| **Theme Settings** | Settings → Theme Settings；Home 右上角 tune 图标 | 模式预览卡、Follow System、Dynamic Color、Squircle / 模糊 / 滚动触感 / 减弱动效 |
| **About** | Settings → About MiuixDesign | Miuix 官方 About 风格粉彩页面：View Source、Design References、License、Third Party Licenses 与对应的 Miuix Dialog |

### 组件与交互细节

- **Switch**：原生语义 <code>role="switch"</code> 与 <code>aria-checked</code>；禁用态与三态复选完整展示。
- **Checkbox**：圆形、默认 / 选中 / 减号三态及禁用态；Home 前三个可点击切换。
- **Button**：Secondary / Primary / Disabled 的真实 Miuix 形态，支持 hover / active / focus-visible；演示点击弹出 Miuix 风格 Snackbar。
- **SearchBar**：重新输入会即时筛选 Home 的分组，支持空状态；搜索词会在状态切换后保留。
- **Slider**：自定义 Miuix 轨道和滑块，同时更新右侧百分比与下方 Progress 条。
- **Dialog / Bottom Sheet**：真正的模态层，支持遮罩点击、Escape 关闭、焦点进入浮层、<code>aria-modal</code>、打开时锁定背景滚动。
- **Explore sheet**：Home 右上角三点、小按钮 Show Sheet 均可打开，提供所有界面的入口。
- **主题持久化**：<code>theme</code>、<code>dynamicColor</code>、组件状态、OOBE 进度、Layout 开关全部保存在 localStorage；刷新后保留。
- **重置数据**：Settings → Reset Demo Data，二次确认后恢复默认主题、开关与搜索状态并清空图标缓存。
- **减少动效 & 离线**：尊重 <code>prefers-reduced-motion</code>；运行时不加载外部字体、脚本、图片或分析器。

## 截图

| Miuix Home | 深色 Home |
|:---:|:---:|
| ![Home](docs/screenshots/home.jpg) | ![Home Dark](docs/screenshots/home-dark.jpg) |
| **Settings** | **Theme Settings** |
| ![Settings](docs/screenshots/settings.jpg) | ![Theme Settings](docs/screenshots/theme.jpg) |
| **Theme Settings · 深色** | **About** |
| ![Theme Dark](docs/screenshots/theme-dark.jpg) | ![About](docs/screenshots/about.jpg) |
| **About · 深色** | **Installer** |
| ![About Dark](docs/screenshots/about-dark.jpg) | ![Installer](docs/screenshots/installer.jpg) |
| **App Icons / LRU** | **OOBE 欢迎（粉彩）** |
| ![Apps](docs/screenshots/apps.jpg) | ![OOBE Welcome](docs/screenshots/oobe-welcome.jpg) |
| **OOBE · 选择外观** | **OOBE · 隐私与本地数据** |
| ![OOBE Theme](docs/screenshots/oobe-theme.jpg) | ![OOBE Privacy](docs/screenshots/oobe-privacy.jpg) |
| **OOBE · Preferences** | **OOBE · All set** |
| ![OOBE Preferences](docs/screenshots/oobe-preferences.jpg) | ![OOBE Finish](docs/screenshots/oobe-finish.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" width="190" alt="移动端 Home" />
  <img src="docs/screenshots/mobile-settings.jpg" width="190" alt="移动端 Settings" />
  <img src="docs/screenshots/mobile-theme.jpg" width="190" alt="移动端 Theme Settings" />
  <img src="docs/screenshots/mobile-about.jpg" width="190" alt="移动端 About" />
</p>

## 运行与测试

无需构建。直接打开 [site/index.html](site/index.html)，或用任意静态服务器。

<pre><code>npm install
npm test
npm run test:links</code></pre>

测试使用 Playwright Core 驱动本机已安装的 Microsoft Edge / Chrome，直接打开真实的 <code>site/index.html</code>（不是桩页面）。当前 11 组端到端断言覆盖：

1. 默认 Home、Miuix 官方 token、5 项悬浮导航、开关 49×28 几何。
2. Home 搜索过滤、开关、三态复选、滑块与 Progress、按钮、Miuix Dialog 与 Sheet。
3. Settings 行与右侧开关对齐、标题 / 导航开关、Floating Navigation Bar、实时 FPS。
4. Theme Settings 模式预览、Follow System、Dynamic Color、Squircle、模糊、Reduced Motion。
5. 主题在刷新后通过 localStorage 保留。
6. OOBE 全程：模式选择、隐私门槛（未确认时 Next 禁用）、偏好、完成、再次进入从 1 / 5 重新开始。
7. Installer：选项、模拟进度到 100%、四步全部完成、Reset。
8. App Icons：真实异步加载、命中、12 项容量触发淘汰、清空缓存。
9. About：粉彩背景、四个入口、References / License / Third Party 对话框。
10. Reset Demo Data 恢复主题、开关与搜索状态。
11. 390×844 移动端：7 条路由无横向溢出、导航显隐符合 Miuix 流程、开关几何保持一致。

如浏览器不在常见路径，可设置 <code>BROWSER_PATH</code>。重新生成文档截图：<code>node scripts/capture.mjs</code>（需要 Playwright Core 与 Edge / Chromium）。

## 目录结构

<pre><code>MiuixDesign/
├─ site/                         # 完整、可直接打开的静态展示（GitHub Pages 来源）
│  ├─ index.html
│  ├─ manifest.webmanifest
│  ├─ .nojekyll
│  └─ assets/
│     ├─ css/miuix.css           # Miuix token、组件、导航、浮层
│     ├─ css/miuix-pages.css     # 各页面专属排版
│     ├─ js/icons.js             # 原创线性图标（Miuix 风格重量）
│     ├─ js/app.js               # 状态、视图、路由、事件委托、LRU、OOBE、安装模拟
│     └─ img/favicon.svg
├─ docs/
│  ├─ ARCHITECTURE.md            # 状态模型、路由、缓存、扩展方式
│  ├─ REFERENCES.md              # 与 Miuix 官方截图 / token 对照及各参考项目说明
│  └─ screenshots/               # 文档截图
├─ scripts/capture.mjs           # 截图脚本
├─ tests/smoke.mjs               # 11 组端到端断言
├─ tests/check-links.mjs         # 本地 Markdown 链接检查
├─ package.json
├─ LICENSE
└─ README.md</code></pre>

## 与 Miuix 上游的对应

| Miuix 官方资料 | 本项目落点 |
|---|---|
| 官方截图 light-001 / dark-001（Home） | Home 的组件分组、Basic Component 行、Switch / Checkbox 网格、Button 网格、悬浮底部导航 |
| 官方截图 light-005 / dark-005（Settings） | Settings 的标题与版本号、Show FPS Monitor 开关、Theme Settings 行、Layout 分组列表、灰色右值与箭头 |
| 官方截图 light-006 / dark-006（Theme Settings） | Light / Dark 两张蓝色预览卡、选中蓝框、Follow System、Dynamic Color、Appearance &amp; Interaction |
| 官方截图 light-007 / dark-007（About） | 全屏粉彩 / 深蓝渐变、居中白色圆角应用图标、紫色 / 蓝色标题、两张半透明卡片与灰色右侧值 |
| <code>miuix-ui/.../theme/Colors.kt</code> | 浅色 / 深色完整 token 映射与当前默认强调色 |
| <code>miuix-ui/.../basic/Switch.kt</code> | 49×28 轨道、20 滑块、4 起始、21 行程；禁用态配色 |
| 其他参考项目（AndroidX、AndroidLiquidGlass、HyperCeiler、InstallerX-Revived、KernelSU） | 声明式状态组织、OOBE 流程结构、About / Installer 信息结构、有界 LRU 图标缓存；详见 [docs/REFERENCES.md](docs/REFERENCES.md) |

## 边界说明

- **当前仅有 HTML 展示。** 原生平台示例（Android Kotlin、Windows C++、Windows C#）已按用户要求暂停推进，工作文件暂存在会话私有目录，不在本仓库中，也没有创建任何原生 Release。等 HTML 验收通过后再恢复。
- 本展示不是可直接发布的 Miuix Compose Multiplatform 库，也不是 Miuix 官方 Web 实现；它是依照公开设计规范做的 HTML 展示。
- Installer、OOBE、FPS Monitor、LRU App Icons 都是界面 / 前端逻辑演示；不会对系统做真实安装或更改。
- 图标缓存为按条目数限制的演示（12 项），key 为 <code>appId + ":icon"</code>；KernelSU 原实现按 Bitmap 字节数设限，见 [docs/REFERENCES.md](docs/REFERENCES.md)。
- 视觉验证主要在 Chromium 内核（Edge）；Firefox / Safari 未实测。建议在最新版 Edge / Chrome 查看。

## 许可与参考

本项目原创 HTML / CSS / JavaScript 与文档以 [MIT License](LICENSE) 发布，© 2026 xinya28。Miuix 设计 token 数值来自其 Apache-2.0 公开源码，相关名称与设计归原作者所有。更详细的来源、阅读日期与差异说明见 [docs/REFERENCES.md](docs/REFERENCES.md)，内部架构见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。
