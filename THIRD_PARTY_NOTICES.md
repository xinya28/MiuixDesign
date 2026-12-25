# 第三方组件与声明

本文件适用于 **MiuixDesign 0.1.0（versionCode 1）**。

本项目的原创代码与文档以 [MIT License](LICENSE) 发布。下列第三方组件、资源和依赖 **不纳入本项目的 MIT 许可**，而分别适用其发布元数据或随附许可文件中的条款；本文件不改变任何上游许可。

## Miuix UI 0.9.4

本项目直接声明以下 `top.yukonga.miuix.kmp` 模块，全部锁定为 **0.9.4**：

| Maven 坐标 | 用途 |
|-------------|------|
| `top.yukonga.miuix.kmp:miuix-ui:0.9.4` | 基础 UI 组件与主题（`MiuixTheme`、`ThemeController`、`Scaffold`、`TopAppBar`、`NavigationBar`、`TabRow`、`Card`、`Button`、`Text`、`Badge`、`OverlayDialog` 等） |
| `top.yukonga.miuix.kmp:miuix-preference:0.9.4` | Preference 组件（`SwitchPreference`、`CheckboxPreference`、`RadioButtonPreference`、`SliderPreference`、`ArrowPreference` 等） |
| `top.yukonga.miuix.kmp:miuix-icons:0.9.4` | 官方图标（`MiuixIcons` 及 basic / extended 图标） |

运行时解析还会引入同一 0.9.4 版本的传递模块 `miuix-core`、`miuix-squircle`、`miuix-shader`（以及对应的 `-android` 变体）。上述模块在 Gradle 缓存中的 POM 许可元数据声明 **The Apache Software License, Version 2.0**。

- 上游源码固定 tag：<https://github.com/compose-miuix-ui/miuix/tree/0.9.4>
- 上游许可证固定 tag：<https://github.com/compose-miuix-ui/miuix/blob/0.9.4/LICENSE>
- 官方 0.9.4 示例：<https://github.com/compose-miuix-ui/miuix/tree/0.9.4/example>
- 本项目保存的许可全文：[licenses/Apache-2.0.txt](licenses/Apache-2.0.txt)（取自 0.9.4 tag 的 `LICENSE`；11,358 字节，SHA-256 `cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30`）。

### 版本锁定与未使用组件

- Miuix 依赖全部精确锁定为 **0.9.4**；未引入任何 0.9.5 beta / rc 预发布版本。
- **`miuix-icons-symbol` 在 0.9.4 不存在**，本项目未引入该 artifact，也未使用 0.9.5 的图标 API 替代。
- 本项目的 UI 使用 0.9.4 实际存在的官方组件；例如浮层使用 `OverlayDialog`，没有调用 0.9.5 才出现的 `SuperDialog`。

## 官方示例 Launcher 图标

- 文件：`ic_launcher.png`（720×720 PNG，39,870 字节），**按原字节复用**并复制到 `app/src/main/res/mipmap-xxxhdpi/ic_launcher.png`（SHA-256 `81322b1fc2d1390eb2288e622aa539b36b573c6b352d8553c405eb23f7acd402`）。
- 来源：compose-miuix-ui/miuix 0.9.4 官方 example 的共享资源图标：
  <https://github.com/compose-miuix-ui/miuix/blob/0.9.4/example/shared/src/commonMain/composeResources/drawable/ic_launcher.png>
  （同一 0.9.4 tag 的 `example/android/src/main/res/mipmap/ic_launcher.png` 经核对为相同字节与 SHA-256）。
- 许可：上游项目 **Apache License 2.0**；全文见 [licenses/Apache-2.0.txt](licenses/Apache-2.0.txt) 或 <https://github.com/compose-miuix-ui/miuix/blob/0.9.4/LICENSE>。
- 说明：该图标未经过重绘或修改，没有手写矢量 path。官方 PNG 为全不透明 720×720 图像，`app/lint.xml` 仅针对该单文件忽略 lint 的 `IconLauncherShape` 全幅图标设计提示，并已注明原因。

## Kotlin、AndroidX、Jetpack Compose 与 Compose Multiplatform

本项目使用 Kotlin 2.4.20（Kotlin Gradle 插件与 Compose 编译器插件）及 Android Gradle Plugin 9.4.1 构建。运行时直接或传递使用的主要组件，经 Gradle 缓存 POM 许可元数据核对如下：

- **Kotlin stdlib 2.4.20**（解析版本）— Apache-2.0。
- **AndroidX Activity Compose 1.13.0** — Apache-2.0（POM 许可名："The Apache Software License, Version 2.0"）。
- **Jetpack Compose 1.12.0 组件** — 包括 `androidx.compose.runtime:runtime:1.12.0`、`androidx.compose.foundation:foundation:1.12.0`、`androidx.compose.animation:animation:1.12.0`、`androidx.compose.ui:ui:1.12.0` 及其 `-android` 变体；POM 声明 Apache-2.0。
- **Compose Multiplatform 1.12.0 组件** — 例如 `org.jetbrains.compose.runtime:runtime:1.12.0`、`org.jetbrains.compose.foundation:foundation:1.12.0`、`org.jetbrains.compose.ui:ui:1.12.0` 等；POM 声明 Apache-2.0。
- **其他 AndroidX 传递组件** — 例如 Lifecycle（如 `androidx.lifecycle:lifecycle-runtime-compose:2.9.4`）、SavedState、NavigationEvent 等，缓存 POM 同样声明 Apache-2.0。

以上未逐一列出的其他传递依赖，其许可分别以其发布元数据（POM / Gradle module）与随附许可文件为准。构建工具链（Gradle 9.7.1、Android Gradle Plugin 9.4.1 等）的许可亦以其各自发布元数据为准。本项目未修改上述第三方组件的许可，也不将任何第三方的代码或资产重新许可为 MIT。

## 视觉参考说明

OOBE 启动画面的观感参考了 HyperCeiler。该参考仅用于视觉方向；**没有复制 HyperCeiler 的 AGPL 源码或 shader，也没有将 HyperCeiler 加入本项目依赖**。当前应用内的桃粉/紫暖色流光由本项目原创的 Canvas / Brush 渐变与径向光雾绘制（实现见 `app/src/main/java/com/xinya28/miuixdesign/ui/onboarding/FlowingAuroraBackground.kt`）。

## 许可全文索引

- 本项目 MIT License：[LICENSE](LICENSE)
- Apache License 2.0：[licenses/Apache-2.0.txt](licenses/Apache-2.0.txt)
- Miuix 0.9.4 上游许可证：<https://github.com/compose-miuix-ui/miuix/blob/0.9.4/LICENSE>
