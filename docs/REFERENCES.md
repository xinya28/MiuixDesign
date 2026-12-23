# 设计参考与来源说明

> 最近核对日期：2026-12-23。MiuixDesign 是独立的 HTML 设计实现，不是 Miuix 或下面任何项目的官方产品。

这份说明区分两件事：**当前 HTML 阶段实际采用了什么**，以及**最初调研过但本阶段未采用的思路**。用户的最新要求是“严格按照 Miuix 做，先只完成 HTML 展示”，因此这一版的唯一主要视觉基准是 Miuix；其它仓库退居流程 / 架构层面的参考，或留给验收后的原生平台阶段。

## 1. Miuix — 主要视觉基准

- 仓库：[compose-miuix-ui/miuix](https://github.com/compose-miuix-ui/miuix)
- 核对快照：<code>7073c7f327e3cbc220f137ab2691fdcd34d76538</code>（随后又读取了 main 上同名文件的内容）
- 官方截图：<code>assets/light/001–007.webp</code>、<code>assets/dark/001–007.webp</code>。重点对照：
  - <code>light-001</code> / <code>dark-001</code>：Home 组件总览与悬浮底部导航。
  - <code>light-005</code> / <code>dark-005</code>：Settings 的标题、版本号、Show FPS Monitor 行、Theme Settings 行、Layout 分组与底部悬浮导航。
  - <code>light-006</code> / <code>dark-006</code>：Theme Settings 的 Light / Dark 模式卡、Follow System、Dynamic Color、Appearance &amp; Interaction。
  - <code>light-007</code> / <code>dark-007</code>：About 的粉彩 / 深蓝渐变背景、居中图标与标题、半透明圆角卡片。

### 直接采用的设计参数

| 来源文件 | 本项目使用方式 |
|---|---|
| <code>miuix-ui/.../theme/Colors.kt</code>：[lightColorScheme / darkColorScheme](https://github.com/compose-miuix-ui/miuix/blob/7073c7f327e3cbc220f137ab2691fdcd34d76538/miuix-ui/src/commonMain/kotlin/top/yukonga/miuix/kmp/theme/Colors.kt) | 默认主色 <code>#3482FF</code> / <code>#277AF7</code>；页面、卡片、文字、分割线、禁用态等 token 映射到 <code>site/assets/css/miuix.css</code> 的 CSS 变量 |
| <code>miuix-ui/.../basic/Switch.kt</code>：[Switch.kt](https://github.com/compose-miuix-ui/miuix/blob/7073c7f327e3cbc220f137ab2691fdcd34d76538/miuix-ui/src/commonMain/kotlin/top/yukonga/miuix/kmp/basic/Switch.kt) | 主动核对样式中的轨道 49×28、滑块 20、起点 4、行程 21 以及禁用态配色；<code>.m-switch</code> 按同样尺寸用 CSS 实现 |
| 官方浅 / 深色截图 | 页面结构、分组标题、行高、右对齐开关、圆角、底部导航胶囊、粉彩 About 与 Theme Settings 预览卡；对应界面文案全部译为简体中文 |

### 实现方式与边界

- 本项目的 HTML、CSS、SVG 图标与 JavaScript 交互全部为原创 Web 代码。没有复制 Miuix 的 Kotlin 源文件、APK、品牌 Logo、截图或其它受保护素材。
- 这是“按 Miuix 设计语言重写的 Web 展示”，不是 Miuix 的 Web 版或 Compose Multiplatform 组件库发布。
- Miuix 的公开源码头部带有 <code>SPDX-License-Identifier: Apache-2.0</code>；引用的名称与设计归其作者所有。

## 2. AndroidX · Jetpack Compose — 声明式组织方式

- 参考：[androidx/androidx](https://github.com/androidx/androidx)、[Jetpack Compose 官方文档](https://developer.android.com/jetpack/compose)
- 借鉴内容：
  - 将 UI 看作状态的函数：一个 <code>state</code>、一组按路由选择的视图函数、单一点击事件委托，修改状态后再渲染。
  - 语义与可访问性：使用原生 button、input、range，<code>role="switch"</code> / <code>checkbox</code> / <code>dialog</code>，aria 状态，焦点环和 <code>prefers-reduced-motion</code>。
  - 属性驱动主题：所有颜色与形状 token 放在 HTML data 属性 / CSS 变量上，组件只使用语义名称。
- 没有复制 Compose 源代码；这是架构层面的借鉴。

## 3. AndroidLiquidGlass — 本轮未作为视觉元素采用

- 参考：[Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass)，研究过 <code>backdrop/.../effects/Lens.kt</code> 的折射高度 / 折射量与圆角形状，以及 README 中的玻璃控件示例。
- 在更早的 v1 HTML 草案中做过一个 Web 玻璃折射透镜；用户要求严格按 Miuix 重做后，**该玻璃透镜、渐变光晕和拖拽演示已从 HTML 展示中移除**，以免偏离 Miuix 的克制平面风格。本阶段没有采用其代码、着色器或资产；后续如果恢复跨平台示例，可作为原生阶段的交互参考再评估。

## 4. HyperCeiler — OOBE 流程结构

- 参考：[ReChronoRain/HyperCeiler](https://github.com/ReChronoRain/HyperCeiler)，研究过 <code>library/provision/.../glow.glsl</code>、<code>GlowController.java</code> 以及 <code>StartupFragment</code> / <code>TermsAndStatementFragment</code> / <code>BasicSettingsFragment</code> / <code>CongratulationFragment</code> 所体现的多步引导结构。
- 本阶段采用：
  - 5 步 OOBE：欢迎 → 外观 → 隐私 / 本地数据确认（未确认不能继续）→ 偏好 → 完成；可返回、可跳过、可重新开始。
  - 进度计数 <code>1 / 5</code>、返回与退出矢量图标、完成页摘要。
  - 进入 OOBE 前的开屏动画采用原创的 Miuix 粉彩流光实现：柔和粉彩渐变、斜向流光、三层圆角扩散环、图标缩放入场、标题上浮与蓝色进度条，约 2.9 秒后自动进入欢迎步骤，可跳过或由减弱动效设置缩短。
- 本阶段**没有采用**其 Oklab 扩散辉光着色器；欢迎 / 完成页与开屏动画都使用 Miuix 官方 About 的粉彩渐变与项目原创 CSS 动画。渲染代码与着色器未复制。

## 5. InstallerX-Revived — About / Installer 信息结构

- 参考：[wxxsfxyzm/InstallerX-Revived](https://github.com/wxxsfxyzm/InstallerX-Revived)，研究过 [MiuixAboutPage.kt](https://github.com/wxxsfxyzm/InstallerX-Revived/blob/4c51e23f168384750a591a14038b8961268db32f/app/src/main/java/com/rosan/installer/ui/family/miuix/settings/preferred/about/MiuixAboutPage.kt) 及 Miuix 适配层。
- 本阶段采用：
  - About 的层级与信息图标：应用图标、名称、版本、来源 / 许可 / 第三方声明等入口；最终视觉直接对齐 Miuix 官方 About 截图，而不是复制它的页面。
  - Installer 的信息结构：应用卡片、安装进度 / 阶段、选项单选、结果按钮；代码状态机完全在浏览器内模拟，不调用安装器或包管理器。
- 未复制其 Kotlin 源码、图标、截图或资源。

## 6. KernelSU — 图标缓存

- 参考：[tiann/KernelSU](https://github.com/tiann/KernelSU)，研究过 [AppIconCache.kt](https://github.com/tiann/KernelSU/blob/a142d89611cdc1accbb633da050fee30673f4a2b/manager/app/src/main/java/me/weishu/kernelsu/ui/util/AppIconCache.kt) 与 <code>AppIconImage.kt</code>。
- 本阶段采用：
  - Apps 页的 <code>AsyncIconCache</code>：Map 插入顺序实现 LRU，容量 12；命中会把 key 移到队尾；同 key 并发请求复用 inflight Promise；统计 hits / misses / loads / evictions / dedupes。
  - 重载当前列表、加载全部 30 项观察淘汰、清空缓存后重新加载，都是操作真实缓存与真实 DOM。
- 差异：原实现基于 <code>LruCache&lt;String, Bitmap&gt;</code>，按位图字节数设限，key 包含 packageName / uid / sourceDir / size；Web 演示按条目数设限，key 仅为 <code>appId + ":icon"</code>，图标为 SVG data URL。没有复制其 Kotlin 代码。

## 7. 旧版 HTML 草案的处理

旧版融合式站点（深色侧栏、蓝紫营销 Hero、Oklab Canvas 光晕、玻璃拖拽透镜、Oklab 色阶实验室）已完整备份到会话私有目录，未进入当前仓库；其截图也已被本轮 Miuix-first 截图替换。原生 Android / C++ / C# 的工作文件和验证产物同样只暂存在会话私有目录，待 HTML 验收通过后再决定是否恢复。

## 8. 许可与署名建议

如果继续公开发布本仓库：

- 原创 HTML / CSS / JS 与文档：MIT（见根目录 [LICENSE](../LICENSE)）。
- 提及 Miuix 时保留项目名与链接；如果未来直接复制其代码，则需按其 Apache-2.0 要求保留版权与 NOTICE，并明确标注修改。
- 其它参考项目：不要直接搬运其品牌图形、截图或与本项目不兼容的源代码；当前实现未包含这些内容。
