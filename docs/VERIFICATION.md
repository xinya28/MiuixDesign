# 运行验证

验证日期：**2026-12-26**（Asia/Shanghai）。本页记录实际运行证据、最终构建/lint 结果与未验证范围；架构见 [ARCHITECTURE.md](ARCHITECTURE.md)。

## 1. 最终状态

| 项目 | 结果 |
|------|------|
| 应用版本 | `versionCode 1` / `versionName 0.1.0` |
| 最终 APK | `app/build/outputs/apk/debug/app-debug.apk`，**12,025,888 bytes** |
| 最终 APK SHA-256 | **`6dbbbd6575d23901d02c194e3a4c8a10cce2d0aa3b4b047db286f59ed3b071b8`** |
| `:app:assembleDebug` | exit 0，BUILD SUCCESSFUL in 14s（38 tasks：5 executed / 33 up-to-date） |
| `:app:lintDebug` | exit 0，BUILD SUCCESSFUL in 45s；**0 errors / 7 warnings** |
| `MissingApplicationIcon` | 0 命中（已消失） |
| 静态扫描 | `app/src/main/java` 无 `material3`、无 `clickable`、无 `.sp`；`Color(0x` 仅 `FlowingAuroraBackground.kt` 的既有 `SplashColors` |

最终构建日志与报告位于验证会话的 `_work_verify/logs/verify-polish-build-final.log`、`verify-polish-lint-final3.log`，以及 `app/build/reports/lint-results-debug.*`（会话日志未随仓库提交）。

最终 lint 的 7 条 warning 均为既有项：2 条 Gradle / Kotlin 插件可用新版本提示、`allowBackup` 与 `DataExtractionRules`、4 条 `AppPreferences` 的 `UseKtx` 建议。官方 example 的全不透明 720×720 `ic_launcher.png` 触发 `IconLauncherShape`（fills every pixel）设计提示，`app/lint.xml` 仅对该单文件忽略并注明原因；其它 lint 规则未全局禁用。

## 2. 运行环境

- 真实运行的 headless 模拟器：**Android Emulator 37.3.10**；系统镜像 `system-images;android-37.0;default;x86_64`。
- AVD：`miuix_verify`，Pixel 6 设备定义；实际 Android **17 / API 37**，**x86_64 ABI**，**1080×2400**，**420dpi**，竖屏、3 键导航、无实体设备。
- 启动参数包含 `-no-window -no-audio -no-boot-anim -no-snapshot -no-snapshot-save -gpu swiftshader_indirect -memory 3072`；adb 使用独立端口 `tcp:127.0.0.1:5039`。
- 自动化前把系统 `window_animation_scale` / `transition_animation_scale` / `animator_duration_scale` 设为 0，便于稳定点击和截图；未修改应用的 `reduceMotion` 实现。
- 安装与测试使用 `adb install -r -t`、`pm clear`、冷启动、`adb shell input`、`uiautomator dump`、`screencap` 与 `run-as … cat shared_prefs/miuix_design_preferences.xml`。

环境层面的处理（不是应用缺陷）：

1. netsimd 首次启动时无法打开用户系统 Temp 下的 `netsim.ini.lock` → 将 `LOCALAPPDATA`、TMP/TEMP 指向会话内可写目录后启动正常。
2. `screencap` 最初报 `Assertion failed: !rcEnc->featureInfo()->hasReadColorBufferDma`；根因是旧 cmdline-tools 12.0 的 avdmanager 在 AVD `.ini` 中写入 `target=android-0`，修为 `target=android-37.0` 后截图正常。
3. 模拟器 console auth token 路径不可读，未使用 emulator console；所有交互走 adb / uiautomator。

## 3. 验证构建与最终构建的关系

完整 OOBE / 主界面 / About 交互验收首次在 polish 前的运行构建 **`6a994057847a793e18e53e7e5ebb0c5391affa6c74d41dfee07b719871d0cbb6`** 上完成（它已包含系统栏与 Showcase 卡片内边距修复）。随后完成的 polish 仅改动：About 头部 `Surface → Card` 圆角、launcher icon 与 lint 单文件配置、声明末尾文案。最终构建 **`6dbbbd6575d23901d02c194e3a4c8a10cce2d0aa3b4b047db286f59ed3b071b8`** 重新安装后复验了冷启动直达 Home 与 About 页，并重拍 5 张 About 截图；应用进程存活且 logcat 无崩溃（见 §5）。本文其余流程结果来自上述完整运行；本轮 docs 任务未改 app 代码。

## 4. 功能通过证据

### 4.1 首次启动与 OOBE

| 步骤 | 实际操作与结果 | 证据截图（`docs/screenshots/`） |
|------|------------------|----------------------------------|
| Splash | `pm clear` 后冷启动；可见品牌标记、`MiuixDesign`、`看见 Miuix 的样子` 与底部居中的 `继续` 图标按钮。暖色桃粉/紫流光铺满全屏，系统栏图标可读。 | `oobe-splash.png` |
| 第 1 步外观 | 可见 `1 / 4`、`选择你的外观模式。`、三个外观选项；点击深色→XML `theme_mode=dark` 且立即变深；点击浅色→`theme_mode=light` 且立即变浅。 | `oobe-appearance-dark.png`、`oobe-appearance-light.png` |
| 第 2 步隐私 | 可见 `2 / 4`、`明亮，但有边界。`；未勾选时点击“同意并继续”仍停留 2/4（disabled）；勾选后按钮可用并进入 3/4，返回再进入勾选状态保持。 | `oobe-privacy-unchecked.png`、`oobe-privacy-checked.png` |
| 第 3 步偏好 | 点击“减弱动效”→XML `reduce_motion=true`；关闭“显示引导进度”→页码 `3 / 4` 与进度条消失且 `show_step_progress=false`；再次打开→页码恢复、`true`。 | `oobe-preferences.png`、`oobe-preferences-reduce-motion.png`、`oobe-preferences-progress-hidden.png` |
| 第 4 步完成 | 可见 `4 / 4`、`一切就绪。`、外观模式=浅色、隐私已确认、版本 **v0.1.0**、上一步/进入展示。点击进入展示后 `onboarding_completed=true`。 | `oobe-complete.png` |
| 持久化冷启 | `am force-stop` 后 pid 为空；再次冷启动直接进主界面，无 Splash/引导；XML `onboarding_completed=true`。 | `home-after-relaunch.png` |

### 4.2 主界面 — 展示

- 主壳：Miuix `Scaffold` + `TopAppBar` + 底部 4 项 `NavigationBar`，实际切换“展示 / 图标 / 颜色 / 关于”均正常，无溢出/错位。
- `基础控件`：主按钮与文字按钮分别显示 Snackbar `已点击主按钮` / `已点击文字按钮`；收藏 icon 计数 `1`；Switch 从关闭切换到 `已开启`；Checkbox 从 `未勾选` 到 `已勾选`；Slider `35% → 84%`；TextField 输入 `Miuix` 后显示 `当前输入：Miuix`；BadgedBox 显示未读 `3`。证据：`home-showcase.png`、`home-showcase-snackbar.png`、`home-showcase-controls.png`。
- `偏好组件`：SwitchPreference、CheckboxPreference 实际切换；RadioButtonPreference 选中选项 B；SliderPreference `40% → 81%`。证据：`home-showcase-preferences.png`、`home-showcase-preferences-interacted.png`。
- `反馈与浮层`：打开 `OverlayDialog` 并点击“关闭”退出；Snackbar `这是一条 Miuix Snackbar` 可见；不确定进度条可见。证据：`home-showcase-feedback.png`、`showcase-overlay-dialog.png`、`showcase-feedback-snackbar.png`。

### 4.3 主界面 — 图标

- 图标页用 `LazyVerticalGrid` 显示 32 个官方 Miuix 图标；实际两次上滑后可见 Copy、Add、Ok、Help、Lock、Unlock、Location、Image、Music、Photos、Timer 等标签，滚动正常、无重叠。证据：`home-icons.png`、`home-icons-scrolled.png`。

### 4.4 主界面 — 颜色与界面偏好

- 颜色页实际点击深色/跟随系统/浅色：`theme_mode` 依次写入 `dark` / `system` / `light` / 再 `dark`，主题立即变化；切到深色后 force-stop、冷启动，仍为深色并直接进入主界面（`home-after-dark-relaunch.png`）。
- 真实色板 16 个 `MiuixTheme.colorScheme` 属性（含 `background`、`surface`、`surfaceVariant`、`surfaceContainer`、`error`、`onError`、`outline`、`onSurface`、`onBackground`、`primaryVariant`）在浅色/深色下均正确显示、文字可读。
- 界面偏好：`reduce_motion` true→false、`show_step_progress` true→false→true，两次切换后 XML 均与开关状态一致。最终验证偏好为 `theme_mode=dark`、`onboarding_completed=true`、`reduce_motion=false`、`show_step_progress=true`。
- 证据：`home-colors-light.png`、`home-colors-dark.png`、`home-colors-system.png`、`home-colors-lower-light.png`、`home-colors-dark-lower.png`、`home-colors-dark-preferences.png`。

### 4.5 主界面 — 关于、外链、法律浮层与重播

- 版本：可见 `v0.1.0 (1)`（来自 `BuildConfig`）；头部徽记为 88dp、`CardDefaults.CornerRadius`（16dp）圆角官方 `Card`，使用主题 `primaryContainer` / `onPrimaryContainer`。
- 四个外链入口均实际点击，均打开 `org.chromium.webview_shell.WebViewBrowserActivity` 并显示对应真实 URL：源码 `https://github.com/xinya28/MiuixDesign`、issues 同仓 `/issues`、上游 `https://github.com/compose-miuix-ui/miuix`、文档 `https://github.com/compose-miuix-ui/miuix/tree/0.9.4/docs/zh_CN/components`；每次按返回键均回到本应用的 MainActivity，无崩溃。
- “开源许可证” `OverlayDialog` 可打开/关闭，显示 `Copyright © 2026 xinya28` 与许可说明；`about-license.png`。
- “第三方组件与声明” `OverlayDialog` 可打开；在 dialog 内上滑后正文完整到达底部“更多信息”，显示“其余依赖与许可详情见仓库的 THIRD_PARTY_NOTICES.md。”；`关闭` 按钮始终可见且有效。证据：`about.png`、`about-lower.png`、`about-notices.png`、`about-notices-scrolled.png`。
- “重播启动引导”实际回到 Splash；此时 XML 中 `onboarding_completed` 仍为 `true`；点击继续到第 1 步（此前的深色选中保持），点击“跳过引导”回主界面，完成标记与主题保持。证据：`oobe-splash-replay.png`、`oobe-replay-step1.png`、`home-after-replay-skip.png`。

### 4.6 稳定性

- 完整验证结束时 app 进程存活（pid 6966），焦点为 `com.xinya28.miuixdesign/.MainActivity`；完整 logcat 18,099 行，`FATAL EXCEPTION` / ` E AndroidRuntime` / `ANR in com.xinya28` 均 0 条。
- polish 后复验结束时 app 仍存活（pid 2200）；复验 logcat 2,417 行，无上述崩溃/ANR 记录。
- 整个验证过程中未观察到崩溃或 ANR；模拟器已通过 `adb shell reboot -p` 优雅关闭，本地 adb server 停止。

## 5. 发现并修复的问题

| 问题 | 根因 | 修复与复验 |
|------|------|------------|
| 浅色界面状态栏图标白色几乎不可见；深色界面系统导航栏仍为浅灰 | 平台 Light 主题默认图标外观；未启用 edge-to-edge、未同步 Miuix 深浅主题与系统栏外观 | `MainActivity.enableEdgeToEdge()`；`MiuixDesignApp` 的 `SystemBarAppearance` 按 Splash / `background.luminance()` 设置深浅状态栏与导航栏图标；API 29+ 关闭导航栏强制对比。修复后所有页面截图复核正常。 |
| Showcase 内原始 Text/Slider/Button 贴卡片边缘 | Miuix `CardDefaults.InsideMargin = PaddingValues(0.dp)` | `ShowcasePage.kt` 的 7 个内容 Card 显式 `insideMargin = PaddingValues(16.dp)`；Preference 卡片不动。修复后内边距一致。 |
| About 头部是 88dp 直角蓝色方块 | `Surface` 未传 shape | 换成官方 Miuix `Card`，`cornerRadius = CardDefaults.CornerRadius`（官方 16dp token）+ `primaryContainer`/`onPrimaryContainer`；最终 `about.png` 已确认圆角。 |
| Lint `MissingApplicationIcon` | manifest 未配置 launcher icon | 按原字节加入官方 0.9.4 example 的 `ic_launcher.png` 到 `mipmap-xxxhdpi`，manifest `android:icon` 指向它；lint 该项命中 0。官方全不透明图标的 `IconLauncherShape` 建议由 `app/lint.xml` 单文件抑制并注释原因。 |
| 声明末尾仍是“文档阶段建立”临时文案 | 文档阶段尚未开始 | 改为最终指向 `THIRD_PARTY_NOTICES.md`；本仓库现已创建该文件。 |

## 6. 截图（35 张，均位于 `docs/screenshots/`）

- OOBE（9）：`oobe-splash.png`、`oobe-appearance-dark.png`、`oobe-appearance-light.png`、`oobe-privacy-unchecked.png`、`oobe-privacy-checked.png`、`oobe-preferences.png`、`oobe-preferences-reduce-motion.png`、`oobe-preferences-progress-hidden.png`、`oobe-complete.png`。
- Showcase（8）：`home-showcase.png`、`home-showcase-snackbar.png`、`home-showcase-controls.png`、`home-showcase-preferences.png`、`home-showcase-preferences-interacted.png`、`home-showcase-feedback.png`、`showcase-overlay-dialog.png`、`showcase-feedback-snackbar.png`。
- 图标（2）：`home-icons.png`、`home-icons-scrolled.png`。
- 颜色（6）：`home-colors-light.png`、`home-colors-dark.png`、`home-colors-system.png`、`home-colors-lower-light.png`、`home-colors-dark-lower.png`、`home-colors-dark-preferences.png`。
- About / 法律浮层（5）：`about.png`、`about-lower.png`、`about-license.png`、`about-notices.png`、`about-notices-scrolled.png`。这 5 张已在最终 polish APK 安装后重新截取并查看；其余 30 张来自无相关 UI 改动的 polish 前完整运行构建。
- 重播与持久化冷启（5）：`oobe-splash-replay.png`、`oobe-replay-step1.png`、`home-after-replay-skip.png`、`home-after-relaunch.png`、`home-after-dark-relaunch.png`。

上述 35 张均为验证会话中真实模拟器截图；主要页面、弹窗与滚动后的画面均逐张查看过。

## 7. 未验证范围

- 只验证了 Android 17 / API 37、x86_64 ABI、1080×2400 420dpi 的竖屏模拟器；**未验证实体机、其他 API/ABI、横屏/平板/大屏与 400% 等大字体**。
- 导航为 3 键；**未验证手势导航**下的系统栏 inset、BackHandler 与导航栏外观。
- 自动化关闭了系统动画比例，**未逐帧验证 reduceMotion 的节奏差异**；但两个开关的持久化、顶部进度显示/隐藏与静态/动态代码路径已核对。
- 外部链接只验证了成功打开路径（模拟器自带 WebViewBrowserActivity）；**没有实际触发无浏览器/异常 URI 的 Snackbar 失败反馈分支**，该分支仅有代码与构建检查。
- 未在实际 launcher 桌面上肉眼检查新图标；manifest、aapt2 资源指向和 lint（MissingApplicationIcon=0）已验证。
- 未做性能基准、内存泄漏分析、网络（应用本身不发起网络请求）或无障碍自动化专项扫描。
