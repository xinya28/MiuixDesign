<div align="center">
  <img src="site/favicon.svg" width="88" alt="MiuixDesign 标志" />
  <h1>MiuixDesign</h1>
  <p><strong>以已有开源仓库为底座，改出一套中文 Miuix HTML 界面展示。</strong></p>
  <p>
    <a href="https://xinya28.github.io/MiuixDesign/"><img alt="在线预览" src="https://img.shields.io/badge/在线预览-xinya28.github.io%2FMiuixDesign-3482FF?style=for-the-badge&logo=githubpages&logoColor=white" /></a>
    <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" />
    <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" />
  </p>
</div>

![MiuixDesign 首页展示](docs/screenshots/home.jpg)

> **当前只交付 HTML 展示。** Android、Windows C++ 与 C# 示例暂时停止发布，等 HTML 验收通过后再继续。仓库当前不包含任何原生 Release。

## 这次直接用了什么仓库

上一版从头手写 HTML/CSS 的做法已停用。本次直接以公开仓库 **[FireGuo1145/miuix-react](https://github.com/FireGuo1145/miuix-react)** 的完整源码为底座（固定提交 <code>559d646097804a074c1c8baf18fd5de8e5f7c58e</code>），保留其移植自 **[compose-miuix-ui/miuix](https://github.com/compose-miuix-ui/miuix)** 的主题、组件、图标与 Vite Demo，再做修改：

- <code>src/miuix/</code>：<strong>直接沿用上游</strong>的 Miuix React 移植——53 个语义色 token、14 个文字样式、36 个 HyperOS 风格 SVG 图标，以及按钮、开关、复选、单选、滑块、输入、搜索、导航、对话框、底部面板、偏好项、取色器等组件实现。
- <code>src/demo/</code>：沿用上游的 Home / Icon / Color / TextStyle / Settings 五个 Demo 页、手机外框、顶部应用栏、悬浮底部导航与实时取色。
- 本项目在这些上游代码上做了：<strong>简体中文界面、OOBE 开屏动画与五步引导、重新体验引导入口、主题状态持久化、按钮文字颜色修复、构建到 <code>site/</code> 的 Pages 部署配置、测试与截图脚本、本 README 与来源说明</strong>。
- 没有把 Miuix 的 Kotlin 源码或 APK 拷进来；Web 实现来自上述 miuix-react 仓库。来源与授权情况请务必阅读 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 立即查看

| 入口 | 地址 |
|---|---|
| 在线预览 | [https://xinya28.github.io/MiuixDesign/](https://xinya28.github.io/MiuixDesign/) |
| 源码仓库 | [https://github.com/xinya28/MiuixDesign](https://github.com/xinya28/MiuixDesign) |
| 本地预览 | 在仓库根目录运行 <code>npm install</code> → <code>npm run build</code> → <code>npm run preview</code> |

<code>site/</code> 是 <code>npm run build</code> 生成的静态产物，已随仓库提交，供 GitHub Pages 直接托管。项目不再承诺“双击 HTML 即可运行”，因为现在是 Vite 的标准 ES Module 构建，需要本地静态服务器或 Pages。

## 界面内容

### 五个来自上游的 Miuix Demo 页

| 页面 | 内容 |
|---|---|
| **首页** | 搜索栏（含建议）、基础组件行、45×28 胶囊开关组的实际尺寸、三态复选、单选、按钮、标签行、面包屑、滑块、文本输入、进度 / 徽标 / 数字选择器、Miuix 偏好项、对话框、底部面板、底部提示条、取色器与玻璃表面 |
| **图标** | 上游的 36 个 Miuix 风格矢量图标，带搜索与点击复制代码片段 |
| **颜色** | 当前主题、浅色、深色与莫奈动态配色的 53 个语义 token 色卡，点击复制 |
| **文字样式** | 上游的 14 个文字样式档位（title1–4、headline、subtitle、main、paragraph、body、button、footnote）中英文数字样例 |
| **设置** | 颜色模式（浅色 / 深色 / 莫奈浅色 / 莫奈深色）、初始种子色取色器；顶部应用栏 / 底部导航栏 / 悬浮导航 / 角标 / 显示方式 / 悬浮工具栏 / 悬浮操作按钮；手机画框 / 全屏与 Android 状态栏；关于对话框；重新体验开屏引导 |

### 新增：中文 OOBE 与开屏动画

- 首次打开会先播放约 **2.9 秒** 的开屏动画：Miuix 粉彩渐变、斜向流光、图标缩放入场、三层圆角扩散环、标题与标语上浮、底部蓝色进度条。
- 右上角可以点击“跳过动画”；开启系统“减弱动效”时缩短为 **1.1 秒**，仍会自动进入欢迎步骤。
- 五步引导：欢迎 → 选择浅色 / 深色（真实切换 Miuix 主题）→ 隐私与本地数据说明（未勾选时“同意并继续”禁用）→ 偏好开关（触感、提醒、减弱动效）→ 一切就绪。
- 完成后进入 Miuix React 展示；引导完成状态和颜色模式写入 localStorage，刷新后保留主题并跳过开屏。
- “设置 → 其他 → 重新体验开屏引导”或桌面右上角的“重播引导”按钮可以重播整个开屏与 OOBE。
- OOBE 全部使用简体中文，基于 <code>src/demo/Onboarding.tsx</code> 与 <code>src/demo/onboarding.css</code> 新增；后续桌面 / 移动端截图由 [scripts/capture.mjs](scripts/capture.mjs) 统一生成。

### 本次对上游做的修正

- 修复 <code>App.tsx</code> 中 <code>MiuixTheme colorMode="light"</code> 把主题锁定为浅色、使“深色 / 浅色”按钮不生效的问题；现在主题受控且持久化。
- 修复上游主题根节点的 <code>button { color: inherit }</code> 覆盖按钮文字颜色的问题：主按钮为白字、次按钮为深字、禁用按钮为对应禁用色。
- 为测试把 Vite <code>base</code> 设为 <code>./</code>、<code>build.outDir</code> 设为 <code>site</code>；将项目名称与页面标题统一为 MiuixDesign。
- 为上游 Demo 的所有可见界面文案补上中文；图标标识符、token 名称与文字样式 key 保留英文，作为组件 API / token 名。
- 新增 [tests/smoke.mjs](tests/smoke.mjs)、[tests/check-links.mjs](tests/check-links.mjs)、[scripts/capture.mjs](scripts/capture.mjs) 与 GitHub Pages 发布步骤（见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)）。

## 截图

| Miuix 首页 | 深色首页 |
|:---:|:---:|
| ![首页](docs/screenshots/home.jpg) | ![深色首页](docs/screenshots/home-dark.jpg) |
| **图标** | **颜色** |
| ![图标](docs/screenshots/icons.jpg) | ![颜色](docs/screenshots/colors.jpg) |
| **文字样式** | **设置** |
| ![文字样式](docs/screenshots/typography.jpg) | ![设置](docs/screenshots/settings.jpg) |
| **设置 · 深色** | **OOBE 开屏动画（流光 / 圆环扩散 / 进度）** |
| ![设置深色](docs/screenshots/settings-dark.jpg) | ![OOBE 开屏](docs/screenshots/oobe-splash.jpg) |
| **OOBE 欢迎页** | **OOBE · 选择外观** |
| ![OOBE 欢迎](docs/screenshots/oobe-cover.jpg) | ![OOBE 外观](docs/screenshots/oobe-theme.jpg) |
| **OOBE · 深色预览** | **OOBE · 隐私与本地数据** |
| ![OOBE 深色预览](docs/screenshots/oobe-theme-dark.jpg) | ![OOBE 隐私](docs/screenshots/oobe-privacy.jpg) |
| **OOBE · 已确认（可继续）** | **OOBE · 偏好设置（深色）** |
| ![OOBE 已确认](docs/screenshots/oobe-privacy-checked.jpg) | ![OOBE 偏好](docs/screenshots/oobe-preferences-dark.jpg) |
| **OOBE · 一切就绪（深色）** | **移动端 · OOBE 开屏** |
| ![OOBE 完成](docs/screenshots/oobe-finish-dark.jpg) | ![移动端 OOBE 开屏](docs/screenshots/mobile-oobe-splash.jpg) |

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" width="180" alt="移动端首页" />
  <img src="docs/screenshots/mobile-settings.jpg" width="180" alt="移动端设置" />
  <img src="docs/screenshots/mobile-oobe-cover.jpg" width="180" alt="移动端 OOBE 欢迎页" />
  <img src="docs/screenshots/mobile-oobe-theme.jpg" width="180" alt="移动端 OOBE 选择外观" />
</p>

## 本地构建与测试

<pre><code>npm install
npm run build       # tsc -b && vite build，输出到 site/
npm run preview     # 预览构建产物
npm test            # 8 组 Playwright Core 端到端断言
npm run test:links  # 本地 Markdown 链接检查
npm run capture     # 可选：重新生成 docs/screenshots</code></pre>

测试用 Node 内置 HTTP 服务器托管 <code>site/</code>，用 Playwright Core 驱动本机 Edge / Chrome。浏览器不在默认路径时设置 <code>BROWSER_PATH</code>。当前的 8 组断言覆盖：

1. 首次进入：开屏动画的流光、图标、跳过按钮与减弱动效自动过渡；
2. 外观步骤：浅色 / 深色切换真实 Miuix 主题；
3. 隐私门槛：未同意时按钮禁用，勾选后可继续；
4. 偏好开关、完成 OOBE 并进入展示，localStorage 保存完成状态和主题；
5. 刷新后跳过开屏、保留深色主题；
6. 首页：搜索建议、开关、复选、按钮、对话框和底部面板的真实交互；
7. 底部导航切换图标 / 颜色 / 文字样式 / 设置，以及从设置重新播放 OOBE；
8. 390×844 移动端的展开流程无横向溢出、五项导航可用。

## 目录结构

<pre><code>MiuixDesign/
├─ src/
│  ├─ miuix/                    # 来自 miuix-react 的 Miuix React 组件、主题、图标
│  ├─ demo/                     # 上游 Demo 的中文改写
│  │  ├─ App.tsx                # 主题状态、OOBE 入口、应用外壳
│  │  ├─ HomePage.tsx           # Miuix 组件总览
│  │  ├─ IconPage.tsx / ColorPage.tsx / TextStylePage.tsx
│  │  ├─ SettingsPage.tsx / demo.css
│  │  ├─ Onboarding.tsx         # 本项目新增：开屏 + 五步引导
│  │  └─ onboarding.css
│  └─ main.tsx
├─ public/                      # favicon.svg、manifest.webmanifest、.nojekyll
├─ site/                        # npm run build 产物（GitHub Pages 内容）
├─ docs/screenshots/            # 文档截图
├─ scripts/capture.mjs          # 截图脚本
├─ tests/                       # smoke.mjs / check-links.mjs
├─ index.html · vite.config.ts · tsconfig.json · package.json
├─ LICENSE                      # 本项目新增内容的 MIT 许可
├─ THIRD_PARTY_NOTICES.md       # 上游来源、提交与授权提示
└─ README.md</code></pre>

## 来源、授权与限制

- **本项目新增内容**（OOBE 组件与样式、中文文案改写、测试、截图脚本、文档、构建配置的修改）以 [MIT License](LICENSE) 发布，© 2026 xinya28。
- **直接沿用的 <code>miuix-react</code> 源码**来自 [FireGuo1145/miuix-react](https://github.com/FireGuo1145/miuix-react) 的公开仓库。复制时该仓库 <strong>没有提供 LICENSE 文件，package.json 也没有 license 字段</strong>；其 README 仅说明重建自 Miuix。本次是在你的明确要求下直接引用后修改。相关部分的著作权归原作者所有，公开再分发或商用前请向原作者确认授权；如上游作者要求，应移除或替换相关文件。
- 设计语言参考：[compose-miuix-ui/miuix](https://github.com/compose-miuix-ui/miuix)（Apache-2.0）。本项目未包含其 Kotlin 源文件或品牌资产，仅通过 miuix-react 复用语义色值、组件形态与部分图标实现。
- 当前只有 HTML 展示；OOBE 是界面演示，不连接系统安装器 / 权限 / 更新服务。原生 Android / C++ / C# 工作仍暂停，待 HTML 验收后继续。
- 不加载外部字体或脚本；构建产物中的 JS / CSS / SVG 全部位于站点内，运行时不发网络请求（README 徽章图片除外）。
- 授权细节和固定提交信息见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；架构与扩展见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。
