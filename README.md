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

![MiuixDesign 首页](docs/screenshots/home.jpg)

> **当前阶段：只完成并交付 HTML 展示，等待验收。** 按最新要求，Android、Windows C++ 与 Windows C# 示例暂缓推进；本仓库当前只包含 HTML 展示、文档与测试，不包含原生平台源码或 Release 资产。验收通过后再继续平台部分。

> **非官方声明**：MiuixDesign 是独立的设计实现，不是 Miuix、Xiaomi、HyperOS 或其他参考项目的官方产品，也没有获得其背书。我们研究并采用公开的 Miuix 颜色 token 与组件尺寸来对齐视觉语言，不包含其品牌 Logo 或 Kotlin 源代码副本。

## 立即查看

| 入口 | 地址 | 说明 |
|---|---|---|
| 在线预览 | [xinya28.github.io/MiuixDesign](https://xinya28.github.io/MiuixDesign/) | GitHub Pages 静态托管 |
| 本地直接打开 | [site/index.html](site/index.html) | 双击即可，不需要构建 |
| 本地静态服务器 | <code>python -m http.server 8080 -d site</code> | 打开 <code>http://localhost:8080</code> |

默认进入 **首页**（Miuix 风格组件总览）。页面底部悬浮胶囊导航可切换首页、引导、安装器、应用、设置；设置中可进入主题设置与关于。引导、主题设置、关于是沉浸式页面，按 Miuix 的页面结构隐藏底部导航。全站面向用户的文案均为简体中文，仅保留 MiuixDesign、OOBE、FPS、LRU 等品牌名或技术缩写。

## 这次按 Miuix 做了什么

旧版 HTML 使用了大量自定义渐变、侧栏和装饰光晕，偏离了 Miuix 的克制视觉，已整体替换。新版直接对照 Miuix 官方浅色 / 深色截图与公开源码中的设计参数重建：

- **OOBE 开屏动画**：进入引导先播放约 2.9 秒的 Miuix 粉彩开屏动画——粉彩渐变与斜向流光扫过、应用图标缩放入场、三层圆角扩散环、标题与标语上浮、底部蓝色进度条；随后自动过渡到欢迎步骤，右上角可点击“跳过动画”。在减弱动效模式下缩短为 1.1 秒，直接进入引导。

- **默认色板严格采用 Miuix 公开 token**：浅色主色 <code>#3482FF</code>，页面灰底 <code>#F7F7F7</code>，纯白卡片 <code>#FFFFFF</code>，正文黑色；深色页面纯黑 <code>#000000</code>、卡片 <code>#242424</code>、主色 <code>#277AF7</code>。完整字段见 [miuix.css](site/assets/css/miuix.css)。
- **开关几何按 <code>Switch.kt</code>**：轨道 49×28，滑块 20，起点 4，行程 21；包含浅色 / 深色 / 禁用开 / 禁用关的对应颜色。
- **Miuix 卡片与排版**：无边框的 28px 大圆角卡片，宽松的列表行高，灰色分组标题（<code>#8C93B0</code>），大号轻中黑标题；关闭“启用超椭圆圆角”时卡片半径与按钮半径会一起变化。
- **首页按官方截图重建**：大标题“首页”、搜索胶囊、分组标题 搜索栏 / 基础组件 / 开关 / 复选框 / 按钮 / 滑块 / 对话框与底部面板、起始 / 标题 / 摘要 / 结束列表行、4 个胶囊开关、6 个圆形复选状态、2×2 Miuix 按钮。全部可交互。
- **设置按官方截图重建**：“显示 FPS 监视器”开关（开启后可在首页看到实时 FPS）、“主题设置”行、布局分组的标题显示、标题层级、底部导航显示 / 角标 / 悬浮 / 玻璃·纯色样式，全部真实控制页面。
- **主题设置按官方截图重建**：并排的浅色模式 / 深色模式蓝色预览卡（选中带蓝色双描边）、跟随系统、莫奈动态取色、启用超椭圆圆角、启用模糊效果、启用滚动结束触感、启用减弱动效。
- **关于页按官方截图的粉彩背景重建**：全屏浅蓝 → 淡粉 → 淡紫渐变（深色为深蓝渐变）、白色圆角应用图标、大号紫色 / 蓝色标题、半透明大圆角卡片与右侧灰色值 / 箭头。
- **OOBE 用 Miuix 组件重做**：开屏流光动画之后进入 5 步流程；返回箭头、<code>1 / 5</code> 进度、粉彩欢迎与完成页、Miuix 模式选择、本地数据说明与未确认时禁用的继续按钮、触感反馈 / 更新提醒 / 减弱动效真实开关。开屏动画约 2.9 秒，可跳过；减弱动效时缩短为 1.1 秒。
- **底部导航是 Miuix 悬浮胶囊**：白色 / 半透明胶囊、轻阴影、当前项浅灰圆角底，图标 + 标签；可在设置中切换是否悬浮、是否玻璃风格、是否显示角标。

## 界面与组件

### 七个界面

| 界面 | 入口 | 内容 |
|---|---|---|
| **首页** | 默认页；底部“首页” | Miuix 组件总览：搜索栏、基础组件、开关、复选框、按钮、滑块、对话框与底部面板，顶部快捷进入主题设置与探索面板 |
| **OOBE 引导** | 底部“引导”；设置 → 重新体验首次引导 | 先播放开屏动画 → 欢迎 → 选择浅色 / 深色 → 隐私与本地数据确认 → 偏好设置 → 一切就绪；完成后进入首页。再次点击“引导”会重播开屏 |
| **安装器** | 底部“安装器” | 虚构应用“极光笔记”的安装流程：准备 / 校验 / 写入 / 完成四个状态、选项单选框、0–100% 模拟进度、完成与重置 |
| **应用图标** | 底部“应用” | 真实的异步图标 LRU 实验：容量 12，命中 / 未命中 / 加载 / 淘汰统计，重载、加载 30 项压力测试、清空缓存 |
| **设置** | 底部“设置” | Miuix 风格设置页：FPS 监控、主题设置入口、布局分组、更多分组、重置数据确认对话框 |
| **主题设置** | 设置 → 主题设置；首页右上角调节图标 | 模式预览卡、跟随系统、动态色彩、超椭圆圆角 / 模糊 / 滚动触感 / 减弱动效 |
| **关于** | 设置 → 关于 MiuixDesign | Miuix 官方关于页风格粉彩页面：查看源码、设计参考、许可证、第三方许可与对应的 Miuix 对话框 |

### 组件与交互细节

- **开关**：原生语义 <code>role="switch"</code> 与 <code>aria-checked</code>；禁用态与三态复选完整展示。
- **复选框**：圆形、默认 / 选中 / 减号三态及禁用态；首页前三个可点击切换。
- **按钮**：次要 / 主要 / 已禁用的真实 Miuix 形态，支持 hover / active / focus-visible；演示点击弹出 Miuix 风格 Snackbar。
- **搜索栏**：重新输入会即时筛选首页的分组，支持空状态；搜索词会在状态切换后保留。
- **滑块**：自定义 Miuix 轨道和滑块，同时更新右侧百分比与下方进度条。
- **对话框 / 底部面板**：真正的模态层，支持遮罩点击、Escape 关闭、焦点进入浮层、<code>aria-modal</code>、打开时锁定背景滚动。
- **探索面板**：首页右上角三点、小按钮“显示底部面板”均可打开，提供所有界面的入口。
- **主题持久化**：<code>theme</code>、<code>dynamicColor</code>、组件状态、OOBE 进度、布局开关全部保存在 localStorage；刷新后保留。
- **重置数据**：设置 → 重置演示数据，二次确认后恢复默认主题、开关与搜索状态并清空图标缓存。
- **减少动效 & 离线**：尊重 <code>prefers-reduced-motion</code>；运行时不加载外部字体、脚本、图片或分析器。

## 截图

| Miuix 首页 | 深色首页 |
|:---:|:---:|
| ![Home](docs/screenshots/home.jpg) | ![Home Dark](docs/screenshots/home-dark.jpg) |
| **设置** | **主题设置** |
| ![Settings](docs/screenshots/settings.jpg) | ![Theme Settings](docs/screenshots/theme.jpg) |
| **主题设置 · 深色** | **关于** |
| ![Theme Dark](docs/screenshots/theme-dark.jpg) | ![About](docs/screenshots/about.jpg) |
| **关于 · 深色** | **安装器** |
| ![About Dark](docs/screenshots/about-dark.jpg) | ![Installer](docs/screenshots/installer.jpg) |
| **OOBE 开屏动画（流光 / 圆环扩散 / 进度）** | **OOBE 欢迎（粉彩）** |
| ![OOBE Splash](docs/screenshots/oobe-splash.jpg) | ![OOBE Welcome](docs/screenshots/oobe-welcome.jpg) |
| **应用图标 / LRU** | **OOBE · 选择外观** |
| ![Apps](docs/screenshots/apps.jpg) | ![OOBE Theme](docs/screenshots/oobe-theme.jpg) |
| **OOBE · 隐私与本地数据** | **OOBE · 偏好设置** |
| ![OOBE Privacy](docs/screenshots/oobe-privacy.jpg) | ![OOBE Preferences](docs/screenshots/oobe-preferences.jpg) |
| **OOBE · 一切就绪** | **移动端 OOBE 主题选择** |
| ![OOBE Finish](docs/screenshots/oobe-finish.jpg) | ![Mobile OOBE Theme](docs/screenshots/mobile-oobe-theme.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" width="190" alt="移动端首页" />
  <img src="docs/screenshots/mobile-settings.jpg" width="190" alt="移动端设置" />
  <img src="docs/screenshots/mobile-theme.jpg" width="190" alt="移动端主题设置" />
  <img src="docs/screenshots/mobile-about.jpg" width="190" alt="移动端关于" />
</p>

## 运行与测试

无需构建。直接打开 [site/index.html](site/index.html)，或用任意静态服务器。

<pre><code>npm install
npm test
npm run test:links</code></pre>

测试使用 Playwright Core 驱动本机已安装的 Microsoft Edge / Chrome，直接打开真实的 <code>site/index.html</code>（不是桩页面）。当前 11 组端到端断言覆盖：

1. 默认首页、Miuix 官方 token、5 项悬浮导航、开关 49×28 几何。
2. 首页搜索过滤、开关、三态复选、滑块与进度条、按钮、Miuix 对话框与底部面板。
3. 设置页行与右侧开关对齐、标题 / 导航开关、悬浮导航栏、实时 FPS。
4. 主题设置：模式预览、跟随系统、动态色彩、超椭圆圆角、模糊、减弱动效。
5. 主题在刷新后通过 localStorage 保留。
6. OOBE 全程：开屏流光动画在减弱动效下自动过渡；模式选择、隐私门槛（未确认时下一步禁用）、偏好、完成；再次进入会重播开屏，可点击跳过动画并回到 1 / 5。
7. 安装器：选项、模拟进度到 100%、四步全部完成、重置。
8. App Icons：真实异步加载、命中、12 项容量触发淘汰、清空缓存。
9. 关于：粉彩背景、四个入口、设计参考 / 许可证 / 第三方许可对话框。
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
| 官方截图 light-001 / dark-001（首页） | 首页的组件分组、基础组件行、开关 / 复选框网格、按钮网格、悬浮底部导航 |
| 官方截图 light-005 / dark-005（设置） | 设置的标题与版本号、显示 FPS 监视器开关、主题设置行、布局分组列表、灰色右值与箭头 |
| 官方截图 light-006 / dark-006（主题设置） | 浅色 / 深色两张蓝色预览卡、选中蓝框、跟随系统、动态色彩、外观与交互 |
| 官方截图 light-007 / dark-007（关于） | 全屏粉彩 / 深蓝渐变、居中白色圆角应用图标、紫色 / 蓝色标题、两张半透明卡片与灰色右侧值 |
| <code>miuix-ui/.../theme/Colors.kt</code> | 浅色 / 深色完整 token 映射与当前默认强调色 |
| <code>miuix-ui/.../basic/Switch.kt</code> | 49×28 轨道、20 滑块、4 起始、21 行程；禁用态配色 |
| 其他参考项目（AndroidX、AndroidLiquidGlass、HyperCeiler、InstallerX-Revived、KernelSU） | 声明式状态组织、OOBE 流程结构、关于 / 安装器信息结构、有界 LRU 图标缓存；详见 [docs/REFERENCES.md](docs/REFERENCES.md) |

## 边界说明

- **当前仅有 HTML 展示。** 原生平台示例（Android Kotlin、Windows C++、Windows C#）已按用户要求暂停推进，工作文件暂存在会话私有目录，不在本仓库中，也没有创建任何原生 Release。等 HTML 验收通过后再恢复。
- 本展示不是可直接发布的 Miuix Compose Multiplatform 库，也不是 Miuix 官方 Web 实现；它是依照公开设计规范做的 HTML 展示。
- 安装器、OOBE、FPS 监控、LRU 应用图标都是界面 / 前端逻辑演示；不会对系统做真实安装或更改。
- 图标缓存为按条目数限制的演示（12 项），key 为 <code>appId + ":icon"</code>；KernelSU 原实现按 Bitmap 字节数设限，见 [docs/REFERENCES.md](docs/REFERENCES.md)。
- 视觉验证主要在 Chromium 内核（Edge）；Firefox / Safari 未实测。建议在最新版 Edge / Chrome 查看。

## 许可与参考

本项目原创 HTML / CSS / JavaScript 与文档以 [MIT License](LICENSE) 发布，© 2026 xinya28。Miuix 设计 token 数值来自其 Apache-2.0 公开源码，相关名称与设计归原作者所有。更详细的来源、阅读日期与差异说明见 [docs/REFERENCES.md](docs/REFERENCES.md)，内部架构见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。
