## MiuixDesign

用 Miuix 0.9.4 构建的 Android 启动引导与组件展示应用。

> 本项目锁定的 Miuix 0.9.4 仍为实验版本，API 可能随上游变化；升级前请以 0.9.4 锁定版本文档核对接口。

[![Kotlin](https://img.shields.io/badge/Kotlin-2.4.20-7F52FF)](https://kotlinlang.org/)
[![Android / Compose](https://img.shields.io/badge/Android-Compose%201.12.0-3DDC84?logo=android&logoColor=white)](https://developer.android.com/compose)
[![Miuix](https://img.shields.io/badge/Miuix-0.9.4-4285F4)](https://github.com/compose-miuix-ui/miuix/tree/0.9.4)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

### Supported Platforms

![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white)

仅支持 Android：minSdk **24**，compileSdk 与 targetSdk 均为 **37**（compileSdk minor API level 0）。不提供 iOS、Web 或桌面端目标。

### Modules

| Module | Description |
|--------|-------------|
| `app` | 单模块 Android 应用（namespace/applicationId：`com.xinya28.miuixdesign`），包含 Activity、Compose UI、状态、资源与构建脚本。 |
| `ui/onboarding` | 启动流光与四步引导：`SplashScreen`、`FlowingAuroraBackground`、`OnboardingFlow`、`OnboardingSteps`。 |
| `ui/main` | 主壳与四个页面：`MainScreen`、`ShowcasePage`、`IconGalleryPage`、`ColorSettingsPage`、`AboutPage`。 |
| `ui/theme` | `ThemeMode` 到 `ColorSchemeMode` 的映射，以及主题标题/摘要的字符串映射。 |
| `data` | `AppPreferences` 与 `ThemeMode`：SharedPreferences 的唯一访问层。 |
| `docs` | [架构说明](docs/ARCHITECTURE.md)、[运行验证](docs/VERIFICATION.md) 与 `screenshots/` 下 35 张最终截图。 |
| `licenses` | 第三方许可全文：[Apache-2.0.txt](licenses/Apache-2.0.txt)。 |

`ui/*` 与 `data` 位于 `app/src/main/java/com/xinya28/miuixdesign/`。

### Getting Started

需要 JDK 21、Android SDK Platform 37（compileSdk 37.0）与 build-tools 37.0.0；工程使用 Gradle wrapper 9.7.1、Android Gradle Plugin 9.4.1 与 Kotlin 2.4.20。

应用模块的 Kotlin DSL 依赖：

```diff
dependencies {
+    implementation("androidx.activity:activity-compose:1.13.0")
+    implementation("top.yukonga.miuix.kmp:miuix-ui:0.9.4")
+    implementation("top.yukonga.miuix.kmp:miuix-preference:0.9.4")
+    implementation("top.yukonga.miuix.kmp:miuix-icons:0.9.4")
}
```

在仓库根目录构建，可选运行 lint：

```bash
./gradlew :app:assembleDebug
./gradlew :app:lintDebug
```

调试 APK 输出路径：`app/build/outputs/apk/debug/app-debug.apk`。

### Usage

- 应用只有一个 Activity；根节点始终是 `MiuixTheme`，主题由 `ThemeController` 提供。0.9.4 的 `colorSchemeMode` 为只读属性，因此 `themeMode` 改变时会重建 controller，整个界面共享当前 controller。
- 首次启动（`onboarding_completed=false`）进入 `Splash → 四步引导`；完成或跳过会写入 `onboarding_completed=true` 并进入主区域，之后冷启动直接进入主区域。“重播引导”只开启新一轮 `Splash → 四步`，在再次完成或跳过前保留完成标记。
- `data/AppPreferences` 使用 `miuix_design_preferences` 文件保存：`onboarding_completed`（默认 `false`）、`theme_mode`（`system` / `light` / `dark`，默认 `system`）、`reduce_motion`（默认 `false`）、`show_step_progress`（默认 `true`）。主题与开关即时写入；`reduceMotion=true` 时启动流光静止、引导页面不播放过渡；`showStepProgress=false` 时隐藏顶部页码与进度条。

```kotlin
@Composable
fun MiuixDesignApp() {
    val context = LocalContext.current
    val preferences = remember(context) { AppPreferences(context) }
    val state = remember(preferences) { AppState(preferences) }
    val themeController = remember(state.themeMode) {
        ThemeController(state.themeMode.toColorSchemeMode())
    }
    MiuixTheme(controller = themeController) {
        val isSplash = state.destination == AppDestination.Onboarding &&
            state.onboardingStage == OnboardingStage.Splash
        val useDarkSystemBarIcons = isSplash || MiuixTheme.colorScheme.background.luminance() >= 0.5f
        SystemBarAppearance(useDarkSystemBarIcons)
        when (state.destination) {
            AppDestination.Onboarding -> OnboardingFlow(state)
            AppDestination.Home -> MainScreen(
                state = state,
                onReplayOnboarding = state::replayOnboarding,
            )
        }
    }
}
```

### Screenshots

<table>
  <tr>
    <td><a href="docs/screenshots/oobe-splash.png"><img src="docs/screenshots/oobe-splash.png" width="300" alt="OOBE 启动画面"/></a></td>
    <td><a href="docs/screenshots/home-showcase.png"><img src="docs/screenshots/home-showcase.png" width="300" alt="展示页"/></a></td>
    <td><a href="docs/screenshots/home-icons.png"><img src="docs/screenshots/home-icons.png" width="300" alt="图标页"/></a></td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/home-showcase-preferences.png"><img src="docs/screenshots/home-showcase-preferences.png" width="300" alt="偏好组件"/></a></td>
    <td><a href="docs/screenshots/home-colors-dark.png"><img src="docs/screenshots/home-colors-dark.png" width="300" alt="深色颜色页"/></a></td>
    <td><a href="docs/screenshots/about.png"><img src="docs/screenshots/about.png" width="300" alt="关于页"/></a></td>
  </tr>
</table>

### Documentation

- [架构说明](docs/ARCHITECTURE.md)
- [运行验证](docs/VERIFICATION.md)
- [第三方组件与声明](THIRD_PARTY_NOTICES.md)

### License

本项目原创代码与文档以 [MIT License](LICENSE) 发布。第三方组件与资源适用其各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；Miuix 0.9.4 的 Apache-2.0 全文保存在 [licenses/Apache-2.0.txt](licenses/Apache-2.0.txt)。
