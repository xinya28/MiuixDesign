<div align="center">
  <img src="site/favicon.svg" width="88" alt="MiuixDesign 标志" />
  <h1>MiuixDesign</h1>
  <p><strong>直接复用开源实现，改出一套把 OOBE、Miuix UI 与关于信息页放在一起的中文 HTML 展示。</strong></p>
  <p>
    <a href="https://xinya28.github.io/MiuixDesign/"><img alt="在线预览" src="https://img.shields.io/badge/在线预览-xinya28.github.io%2FMiuixDesign-3482FF?style=for-the-badge&logo=githubpages&logoColor=white" /></a>
    <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" />
    <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" />
  </p>
</div>

![MiuixDesign 首页展示](docs/screenshots/home.jpg)

> **当前只交付 HTML 展示。** Android、Windows C++ 与 C# 示例暂时停止发布，等 HTML 验收通过后再继续。仓库当前不包含任何原生 Release。

## 这次直接用了哪些开源项目

上一版从头手写 HTML/CSS 的做法已停用。当前以 **[FireGuo1145/miuix-react](https://github.com/FireGuo1145/miuix-react)** 的完整源码为底座，并把 OOBE、主界面和关于信息页拼在同一个站点里：

- **组件与主题（代码底座）**：[miuix-react](https://github.com/FireGuo1145/miuix-react)，固定提交 `559d646097804a074c1c8baf18fd5de8e5f7c58e`。`src/miuix/` 直接沿用其主题、图标、按钮、开关、复选、输入、搜索、导航、浮层、偏好项等实现；`src/demo/` 在其 Vite Demo 上修改。
- **主界面外观参照**：[compose-miuix-ui/miuix 官方 Web 示例](https://compose-miuix-ui.github.io/miuix-wasmJs/)，对照仓库 `example/shared` 与 `example/web` 的固定提交 `7073c7f327e3cbc220f137ab2691fdcd34d76538`。本次按实拍和源码把 React 外壳校准为：宽屏左侧玻璃导航栏 + 紧凑居中标题，移动端全屏大标题 + 悬浮底部导航，去掉了手机模拟外框。
- **启动 OOBE 参照**：[ReChronoRain/HyperCeiler](https://github.com/ReChronoRain/HyperCeiler) 的 OOBE（固定提交 `a4c8ccd1deea40d1c783695dd863a1f8616d5d73`）：`StartupFragment`、`provision_startup_layout.xml`、Logo 入场时序与 `glow.glsl` 配色。欢迎页由本项目原创 Canvas 重画，没有复制其 AGPL 源码或图片。
- **关于信息页参照**：Miuix 官方 `AboutPage.kt` 的渐变沉浸头部、折叠标题与半透明卡片；信息结构同时参考 [wxxsfxyzm/InstallerX-Revived](https://github.com/wxxsfxyzm/InstallerX-Revived) 的 `MiuixAboutPage.kt`（固定提交 `4c51e23f168384750a591a14038b8961268db32f`）。仅参考布局，不复制其 GPL 源码。
- 来源、固定提交与授权风险见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 立即查看

| 入口 | 地址 |
|---|---|
| 在线预览 | [https://xinya28.github.io/MiuixDesign/](https://xinya28.github.io/MiuixDesign/) |
| 源码仓库 | [https://github.com/xinya28/MiuixDesign](https://github.com/xinya28/MiuixDesign) |
| 本地预览 | 在仓库根目录运行 `npm install` → `npm run build` → `npm run preview` |

`site/` 是 `npm run build` 生成的静态产物，已随仓库提交，供 GitHub Pages 直接托管。项目使用 Vite 的标准 ES Module 构建，需要本地静态服务器或 Pages。

## 拼在一起的三个部分

### 1. UI：Miuix 官方演示同款外壳与五个页面

| 页面 | 内容 |
|---|---|
| **首页** | 搜索栏（含建议）、基础组件、4 个不同状态的开关、三态复选、按钮、3 段 + 6 段标签行、面包屑、滑块、文本输入、进度 / 徽标 / 数字选择器、单选、Miuix 偏好项、对话框、底部面板、底部提示条、取色器与玻璃表面 |
| **图标** | 36 个上游矢量图标，按首字母分组；可调预览大小、搜索过滤，点击复制 `<MiuixIcons.* />` 代码 |
| **颜色** | 当前主题的语义色卡（点击复制 token 与色值） |
| **文字样式** | 14 个文字样式档位（title1–4、headline、subtitle、main、paragraph、body、button、footnote），中英数字样例与 sp 规格 |
| **设置** | 主题设置（浅色 / 深色 / 莫奈浅色 / 莫奈深色）、莫奈取色器；顶部应用栏、导航栏、悬浮导航、角标、显示方式、悬浮工具栏、悬浮操作按钮；重播启动引导与进入关于页 |

- 1440×960：左侧 248px 扩展玻璃导航栏（低于 1200px 自动收起为图标栏），右侧内容区铺满剩余宽度；标题在宽屏显示为紧凑居中样式。
- 390×844：没有手机模拟外框或状态栏，页面全屏展示；顶部为可折叠大标题与操作按钮，底部为五项悬浮玻璃导航。
- 侧栏底部的“偏好设置”“玻璃”会跳到首页对应章节；“设置 → 其他 → 关于 MiuixDesign”打开关于信息页。

### 2. 启动 OOBE：HyperCeiler 风格的流光欢迎页

- 首次打开先进入全屏欢迎页：暖橙到紫罗兰的动画流光 Canvas（约 30fps）、原创白色 M 标志与 `MiuixDesign` 字标、一次性的扩散光环、1.14 秒 Logo 入场，以及延迟 1.34 秒出现的 70px 毛玻璃圆形箭头按钮。
- 欢迎页像 HyperCeiler 的 OOBE 启动页一样停驻，点击底部箭头继续（不再自动跳过）；系统开启“减弱动效”时不循环 Canvas，直接显示静态渐变。
- 随后是四步引导：**外观 → 隐私与本地数据 → 偏好开关 → 一切就绪**。未勾选隐私确认时“同意并继续”禁用；“触感反馈 / 更新提醒 / 减弱动效”均是真实 Miuix 开关。
- 完成后写入 `localStorage['miuixdesign:onboarded'] = '1'`，主题写入 `miuixdesign:color-mode`；刷新后跳过欢迎并恢复主题。
- “设置 → 重新体验启动引导”可随时重播整套欢迎与 OOBE。后续步骤可点右上角关闭图标跳过。
- 全部界面文案为简体中文；组件名、图标 API、颜色 token 与文字样式 key 保留英文作为代码标识。

### 3. 关于信息页：渐变沉浸头部 + 半透明来源卡片

- 从“设置 → 其他 → 关于 MiuixDesign”进入；宽屏保留左侧导航并高亮“设置”，移动端隐藏主标签栏。
- 顶部是 88px 图标、`MiuixDesign` 标题与 `v0.1.0 (1)`；背景为柔和彩色渐变。向下滚动时标题淡入固定顶栏、背景渐变淡出、返回按钮出现毛玻璃圆底。
- 两张半透明卡片直接列出：查看源代码、上游 Miuix 仓库、miuix-react 底座、开源许可证、第三方组件与来源、HyperCeiler 启动 OOBE 参考。
- “第三方组件与来源”打开底部面板，列出各项目作用与许可证说明；完整固定提交与授权细节仍在仓库的 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 本次在上游源码上的修改

- **响应式外壳**：移除 miuix-react Demo 原有的手机画框、Android 状态栏、手势条与右上悬浮快捷按钮；在 `App.tsx` / `demo.css` 中实现宽屏玻璃侧栏、移动端悬浮底部导航和按官方规则切换的顶部栏。
- **TopAppBar**：`small` 模式支持带副标题的居中紧凑标题；宽屏下设置页显示 `v0.1.0 (1)`。
- **页面校准**：首页将单选按钮移出首屏并改成官方式的 3 项 + 6 项标签行；图标页新增预览大小滑块与首字母分组并改成官方式无边框网格；颜色页只保留当前主题色卡；文字样式改用 `sp` 规格；设置页去掉手机画框，改为主题设置 + 布局 + 其他。
- **新增关于页**：`src/demo/AboutPage.tsx` / `about.css`，使用已有 Miuix `Card`、`ArrowPreference`、`OverlayBottomSheet` 组件拼装。
- **替换 OOBE**：`Onboarding.tsx` / `onboarding.css` 改为 HyperCeiler 风格欢迎页与四步 OOBE；原创 Canvas 流光以 30fps 运行并正确处理 `prefers-reduced-motion`。
- **主题和可见性**：修复上游主题锁定为浅色及按钮文字颜色被覆盖的问题；主题与引导状态持久化；设置中的导航可见性同时作用于桌面侧栏。
- **工程与验收**：中文文档、测试、截图脚本、Pages 配置及构建产物更新。

## 截图

| 桌面首页 | 深色首页 |
|:---:|:---:|
| ![首页](docs/screenshots/home.jpg) | ![深色首页](docs/screenshots/home-dark.jpg) |
| **关于信息页** | **关于页滚动折叠后** |
| ![关于](docs/screenshots/about.jpg) | ![关于滚动后](docs/screenshots/about-scrolled.jpg) |
| **启动 OOBE 欢迎页** | **OOBE · 选择外观** |
| ![启动 OOBE](docs/screenshots/oobe-startup.jpg) | ![OOBE 外观](docs/screenshots/oobe-theme.jpg) |
| **第三方组件与来源** | **OOBE · 偏好设置（深色）** |
| ![来源面板](docs/screenshots/about-notices.jpg) | ![OOBE 偏好](docs/screenshots/oobe-preferences-dark.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" width="180" alt="移动端首页" />
  <img src="docs/screenshots/mobile-about.jpg" width="180" alt="移动端关于页" />
  <img src="docs/screenshots/mobile-oobe-startup.jpg" width="180" alt="移动端启动 OOBE" />
  <img src="docs/screenshots/mobile-settings.jpg" width="180" alt="移动端设置" />
</p>

更多页面与步骤的截图在 [docs/screenshots](docs/screenshots)。

## 本地构建与测试

<pre><code>npm install
npm run build       # tsc -b && vite build，输出到 site/
npm run preview     # 预览构建产物
npm test            # 11 组 Playwright Core 端到端断言
npm run test:links  # 本地 Markdown 链接检查
npm run capture     # 重新生成 docs/screenshots</code></pre>

测试用 Node 内置 HTTP 服务器托管 `site/`，用 Playwright Core 驱动本机 Edge / Chrome。浏览器不在默认路径时设置 `BROWSER_PATH`。当前 11 组断言覆盖：

1. 启动欢迎页的 Canvas 帧间变化、Logo 动画、箭头延迟显现与“点击才继续”行为；
2. OOBE 外观步骤切换真实主题；
3. 隐私确认门槛与三个偏好开关；
4. 完成 OOBE、写入 localStorage、进入宽屏应用外壳；
5. 刷新持久化与 248px 侧栏 / 紧凑顶栏 / 无手机模拟器；
6. 设置页主题切换和副标题；
7. 首页搜索、开关、复选、按钮、对话框与底部面板；
8. 图标筛选/复制/预览、当前主题色与文字样式；
9. 关于页头部折叠、标题淡入、背景淡出、来源卡片与第三方声明抽屉；
10. 设置中的显示导航栏 / 悬浮导航真实作用于外壳，重播 OOBE 后可跳过；
11. 390×844 移动端欢迎页、OOBE、首页、设置和关于页无横向溢出，移动端 5 项悬浮导航与 FAB 正常。

## 目录结构

<pre><code>MiuixDesign/
├─ src/
│  ├─ miuix/                    # 沿用 miuix-react 的 Miuix 组件、主题、图标与样式
│  └─ demo/
│     ├─ App.tsx                # 响应式外壳、主题状态、OOBE / 关于页入口
│     ├─ HomePage.tsx           # Miuix 组件总览
│     ├─ IconPage.tsx / ColorPage.tsx / TextStylePage.tsx
│     ├─ SettingsPage.tsx / demo.css
│     ├─ AboutPage.tsx / about.css   # 新增：关于信息页
│     ├─ Onboarding.tsx         # 新增：HyperCeiler 风格欢迎页与四步 OOBE
│     └─ onboarding.css
├─ public/                      # favicon.svg、manifest.webmanifest、.nojekyll
├─ site/                        # npm run build 产物（GitHub Pages 内容）
├─ docs/screenshots/            # 最新文档截图
├─ scripts/capture.mjs          # 截图脚本
├─ tests/smoke.mjs / check-links.mjs
├─ index.html · vite.config.ts · tsconfig.json · package.json
├─ LICENSE                      # 本项目新增内容的 MIT 许可
├─ THIRD_PARTY_NOTICES.md       # 上游来源、固定提交与授权说明
└─ README.md</code></pre>

## 来源、授权与限制

- **本项目新增内容**（响应式外壳、关于页、OOBE 组件与样式、中文文案与页面校准、测试、截图脚本、文档、构建配置的修改）以 [MIT License](LICENSE) 发布，© 2026 xinya28。
- **直接沿用的 miuix-react 源码**来自公开仓库 [FireGuo1145/miuix-react](https://github.com/FireGuo1145/miuix-react) 的固定提交。复制时该仓库没有提供 LICENSE 文件，package.json 也没有 license 字段；其 README 说明重建自 Miuix。本次是在用户明确要求“直接引用别人的仓库再改”的前提下使用。该部分著作权归原作者，公开再分发或商用前建议确认授权；如原作者要求，应移除或替换相关文件。
- **Miuix 官方仓库** [compose-miuix-ui/miuix](https://github.com/compose-miuix-ui/miuix) 为 Apache-2.0。本项目参考其 `example/shared` 与 `example/web` 校准 UI，并参考 `AboutPage.kt` 布局；没有把 Kotlin 源码或 Wasm 构建产物拷入仓库。
- **HyperCeiler**（AGPL-3.0）与 **InstallerX-Revived**（GPL-3.0）只作为 OOBE / 关于页的视觉与信息结构参考；本仓库没有包含它们的 Java/Kotlin/GLSL 源码或资源。若后续要直接复制这些项目的代码或素材，需按其许可证重新评估整个作品的分发方式并补上相应许可证与源代码。
- 当前只有 HTML 展示；OOBE 是界面演示，不连接系统安装器 / 权限 / 更新服务。原生 Android / C++ / C# 工作仍暂停，待 HTML 验收后继续。
- 不加载外部字体、脚本或图片；构建产物中的 JS / CSS / SVG 全部位于站点内（README 徽章图片除外）。
- 页面与动效是基于现有 Miuix React 实现和官方视觉的 Web 复现，不保证与 Compose Multiplatform / Wasm 的像素和逐帧表现一致；详细边界见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。