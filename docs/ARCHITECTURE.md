# MiuixDesign 架构

MiuixDesign 0.1.0（versionCode 1）是单模块 Android 应用，用 Miuix 0.9.4 提供一套可运行的启动引导与组件展示界面。本文记录当前实现的结构、状态与 UI 硬规则；运行结果与未验证范围见 [VERIFICATION.md](VERIFICATION.md)。

## 1. 平台与构建边界

- namespace / applicationId：`com.xinya28.miuixdesign`；minSdk 24，compileSdk 37（minor API level 0），targetSdk 37，build-tools 37.0.0。
- Gradle wrapper 9.7.1，Android Gradle Plugin 9.4.1，Kotlin 2.4.20（含 Compose 编译器插件），JVM 21。
- 直接依赖：`androidx.activity:activity-compose:1.13.0`、`top.yukonga.miuix.kmp:miuix-ui:0.9.4`、`miuix-preference:0.9.4`、`miuix-icons:0.9.4`。Compose foundation / animation / UI 由 Miuix 传递提供，没有另加 UI 库。
- 版本定义在 `gradle/libs.versions.toml`，`app/build.gradle.kts` 开启 `buildFeatures.buildConfig = true`。

## 2. 组合根与主题

`MainActivity` 是唯一 Activity：`enableEdgeToEdge()` 后在 `setContent` 中调用 `MiuixDesignApp()`，不持有业务状态。

```text
MainActivity
  └─ MiuixDesignApp
       ├─ AppPreferences（SharedPreferences 读取/写入）
       ├─ AppState（会话状态与迁移）
       ├─ ThemeController（按 state.themeMode 创建，root MiuixTheme 持有）
       ├─ SystemBarAppearance（状态栏/导航栏图标深浅）
       ├─ OnboardingFlow(state)   destination = Onboarding
       └─ MainScreen(state, state::replayOnboarding)  destination = Home
```

- 根节点始终是 `top.yukonga.miuix.kmp.theme.MiuixTheme(controller = themeController)`；所有页面与浮层都在其内部。
- Miuix 0.9.4 的 `ThemeController.colorSchemeMode` 是只读属性，所以 `remember(state.themeMode)` 在模式改变时重建 controller；根 `MiuixTheme` 保持同一节点，整个界面共享当前 controller。
- `ThemeMode.System / Light / Dark` 通过 `ui/theme/ThemeModeMapping.kt` 映射为 `ColorSchemeMode.System / Light / Dark`；该文件同时提供主题标题与摘要的 `@StringRes` 映射。

### SystemBarAppearance

`ui/MiuixDesignApp.kt` 内的私有 composable 用 `WindowCompat.getInsetsController(window, view)` 设置 `isAppearanceLightStatusBars` 与 `isAppearanceLightNavigationBars`：

- Splash 始终使用深色系统栏图标（其背景是固定的暖色流光）。
- 其余界面按 `MiuixTheme.colorScheme.background.luminance() >= 0.5f` 决定深浅图标；API 29+ 设置 `window.isNavigationBarContrastEnforced = false`，使 Miuix 页面延伸到导航栏下方且颜色一致。
- 这是对系统栏外观的适配，不是额外的 UI 控件库；`MainActivity.enableEdgeToEdge()` 与其配合。

## 3. 数据层与状态机

### `data/AppPreferences.kt`

`AppPreferences` 是 SharedPreferences 的唯一访问层，文件名为 `miuix_design_preferences`，键、类型与默认值如下：

| Key | 类型 / 取值 | 默认值 | 说明 |
|-----|--------------|--------|------|
| `onboarding_completed` | Boolean | `false` | 首次进入 Onboarding；为 true 冷启动进入 Home。完成/跳过写 true；重播不清除。 |
| `theme_mode` | String：`system` / `light` / `dark` | `system` | 映射到 `ThemeMode` 与 `ColorSchemeMode`；未知值回退 `System`。 |
| `reduce_motion` | Boolean | `false` | 减弱动效：启动流光静止、OOBE 页面不播放过渡。 |
| `show_step_progress` | Boolean | `true` | 控制 OOBE 顶部页码与 `LinearProgressIndicator` 的显示。 |

写入使用 `SharedPreferences.edit()…apply()`，由 UI 状态迁移立即触发；主题选择与两个开关不等待完成页才保存。`privacyConfirmed` **不持久化**，只在当前会话内保持。

### `ui/AppState.kt`

- `AppDestination`：`Onboarding` / `Home`。初始 destination 由 `preferences.onboardingCompleted` 决定；`AppState` 创建时 `onboardingStage` 总是从 `Splash` 开始。
- `OnboardingStage`：`Splash` 或 `Step(index)`，`index` 允许 0..3（`STEP_COUNT=4`，`LAST_STEP=3`，`PRIVACY_STEP=1`）。
- 持久字段镜像：`themeMode`、`reduceMotion`、`showStepProgress`（初始从 preferences 读取）；`selectTheme`、`changeReduceMotion`、`changeShowStepProgress` 同时更新 Compose 状态和 preferences（值未变时直接返回）。
- `continueFromSplash()`：仅 Splash → `Step(0)`。
- `nextStep()`：仅在 Step 且 `index < LAST_STEP` 时前进；位于 `PRIVACY_STEP` 时若 `privacyConfirmed=false` 直接返回。
- `previousStep()`：Step(0) → Splash；其他 Step 减一；Splash 返回 false。
- `finishOnboarding()`（由 `skip()` 与 `enterHome()` 调用）：写入 `onboarding_completed=true`，destination=Home，stage=Splash，清 `privacyConfirmed`。
- `replayOnboarding()`：stage=Splash、privacyConfirmed=false、destination=Onboarding，**不修改 onboarding_completed 与主题/开关偏好**；因此重播中途被杀，下一次冷启动仍按已完成进入 Home。

`@Stable class AppState` 用 `mutableStateOf` 持有以上状态；权限/确认与当前步骤是会话级瞬时值，旋转或进程重建时未持久化的部分会回到初始值（已完成状态仍由 preferences 保留）。

## 4. Onboarding 流程

`ui/onboarding/OnboardingFlow.kt` 按 `state.onboardingStage` 在 `SplashScreen` 与 `OnboardingSteps` 间切换。Step 阶段注册 `BackHandler(enabled = true) { state.previousStep() }`；Splash 不拦截系统返回，默认退出 Activity。

### Splash

`SplashScreen.kt`：

- 根 `Box.fillMaxSize()` 内铺 `FlowingAuroraBackground(reduceMotion)`；前景 `Column` 使用 `WindowInsets.safeDrawing` 与水平 padding 32dp。
- 品牌标记：96dp `Box` 内的装饰 Canvas 圆形底 + 官方 `Icon(MiuixIcons.Theme)`（44dp，`SplashColors.Ink`）；下面是 Miuix `Text` 字标 “MiuixDesign” 与标语。
- 底部：Miuix `IconButton`，`Modifier.size(70.dp)`、`cornerRadius=35.dp`、`minWidth/minHeight=70.dp`、`backgroundColor=MiuixTheme.colorScheme.primary`、官方 `MiuixIcons.Basic.ArrowRight`（`onPrimary` tint）。70dp/35dp 是需求指定的圆形按钮尺寸。
- 入场：先等待 120ms，`AnimatedVisibility` 再以 `fadeIn(…, durationMillis=600, delayMillis=60)` + `slideInVertically(…, durationMillis=650)` 显示品牌；`reduceMotion=true` 时使用 `EnterTransition.None` 并立即显示。等待用户点击继续，无自动跳转。

`FlowingAuroraBackground.kt`（唯一装饰性 Canvas 流光）：

- 基础 `Brush.linearGradient`（Cream → Peach → Rose → Lilac）+ 4 个 `Brush.radialGradient` 光雾圆，中心随 `drift` 缓慢移动；`rememberInfiniteTransition` 16s、`RepeatMode.Reverse`、`LinearEasing`。
- `reduceMotion=true` 时不创建无限动画，`drift` 固定为 `StaticDrift`，画面静止。
- **唯一硬编码颜色例外 `SplashColors`** 位于本文件，仅用于启动画面装饰/墨色（主题没有桃粉/紫流光 token，miuix 0.9.4 也没有流光背景组件）；文件顶注释与对象注释解释例外。流光为原创 Canvas/Brush 实现，没有复制 HyperCeiler 源码或 shader。

### 四步引导

`OnboardingSteps.kt` 使用 Miuix `Scaffold` → 固定 `OnboardingHeader` / `AnimatedContent` 页面 / `OnboardingFooter`：

- **Header**：Miuix `IconButton`（`MiuixIcons.Back`，contentDescription 为“返回上一步”）→ `state.previousStep()`；`showStepProgress=true` 时居中 `Text("%1$d / %2$d")` + `LinearProgressIndicator(progress = (step + 1) / 4f)`，为 false 时两者同时隐藏（仍保留返回与跳过）；`TextButton("跳过引导")` → `state.skip()`。
- **页面过渡**：`AnimatedContent(targetState = step)`；`reduceMotion=true` 时 `EnterTransition.None togetherWith ExitTransition.None`；否则 forward/back 用 `fadeIn/fadeOut` + 水平滑动（`it / 8`，220/240ms 进入、160/200ms 退出）。
- **StepPage**：`Column.fillMaxSize().verticalScroll(rememberScrollState())`，每步内容可滚动，Header/Footer 固定；使用 padding 24dp 水平，避免小屏内容被底部按钮遮挡。
  1. **外观（step 0）**：`StepHeading` + 三个 `Card + RadioButtonPreference`（跟随系统 / 浅色 / 深色）；点击 `state.selectTheme(mode)`，主题实时切换并写 `theme_mode`。
  2. **隐私（step 1）**：“明亮，但有边界。” + 本地存储说明 + `Card + CheckboxPreference`；Footer 是 `Button("同意并继续", enabled = state.privacyConfirmed)`，未勾选不可用；`nextStep()` 在 `PRIVACY_STEP` 也做同样的状态守卫。
  3. **偏好（step 2）**：“让它更像你。” + 两个 `Card + SwitchPreference`：减弱动效、显示引导进度；读写见 §3。
  4. **完成（step 3）**：“一切就绪。” + `Card` 内三个 `BasicComponent` 与 `HorizontalDivider`：外观选择（`ThemeMode.titleRes()`）、隐私已确认、版本 `v%1$s`（参数 `BuildConfig.VERSION_NAME`）；Footer 为 `TextButton("上一步")` + `Button("进入展示")`（`state.enterHome()`）。

## 5. 主界面

`ui/main/MainScreen.kt` 是主壳：

- Miuix `Scaffold`，`topBar = TopAppBar(title, largeTitle)`，`bottomBar = NavigationBar`，`snackbarHost = SnackbarHost(snackbarHostState)`；`snackbarHostState` 由 MainScreen 创建并传给 Showcase / About 的反馈。
- `NavigationBar` 4 个 `NavigationBarItem`（`RowScope` 扩展）：“展示” / “图标” / “颜色” / “关于”，图标分别用官方 `MiuixIcons.Home`、`GridView`、`Theme`、`Info`。
- `selectedPage` 用 `rememberSaveable`；`rememberSaveableStateHolder()` 通过 `SaveableStateProvider(key = page.stateKey)` 在切换底部 tab 时保留各页的 `rememberSaveable` 状态（Showcase 当前分类/控件值、图标网格滚动位置等）。这些演示状态不写入 SharedPreferences。
- 内容区域是 `Box.fillMaxSize().padding(innerPadding)`；`innerPadding` 来自 Scaffold，保证 TopAppBar / NavigationBar 不遮挡内容。

### 5.1 `ShowcasePage.kt`

使用 Miuix `TabRow` 切换三个分类，每个分类在 `Column.verticalScroll` 中用 `SmallTitle` / `Card` 等官方容器：

| 分类 | 实际可交互内容 |
|------|----------------|
| 基础控件 | `Button`（主按钮/文字按钮）触发 `SnackbarHostState.showSnackbar`；`IconButton`（收藏，计数）；`Switch` 与 `Checkbox`（开启/勾选状态文案）；`Slider`（进度百分比）；`TextField`（输入并显示）；`LinearProgressIndicator`（确定进度，跟随 Slider 值）与 `Badge` / `BadgedBox`；`HorizontalDivider` 分隔。 |
| 偏好组件 | `SwitchPreference`、`CheckboxPreference`、`RadioButtonPreference`（选项 A/B/C）各一个或多个，以及 `SliderPreference`（百分比）与 `BasicComponent` 说明；状态用 `rememberSaveable` 持有。 |
| 反馈与浮层 | `Button` 打开 Miuix `OverlayDialog`（对话框内有 `TextButton("关闭")`，dialog 在 root Scaffold 内）、触发 Snackbar、`LinearProgressIndicator(progress = null)` 不确定进度反馈。 |

所有含原始内容的 Card 都显式传 `insideMargin = PaddingValues(16.dp)`，因为 Miuix `CardDefaults.InsideMargin` 默认是 0；Preference 卡片保持其自带内边距。演示值仅用于展示组件，不改写用户持久化偏好（颜色/界面偏好页除外）。

### 5.2 `IconGalleryPage.kt`

- 静态 `IconItem` 列表共 **32** 个官方图标（4 个 basic + 28 个 extended）；名称与 import 在编写时逐项对照本地 0.9.4 源码。
- Foundation `LazyVerticalGrid(GridCells.Adaptive(88.dp))` 渲染网格（Miuix 0.9.4 没有网格容器；这是允许的最小布局原语）。每个格子是 `Card` + 官方 `Icon` + Miuix `Text` 标签；格子不挂点击。

### 5.3 `ColorSettingsPage.kt`

- 三个 `Card + RadioButtonPreference` 选择 `ThemeMode.entries`，`onClick = state.selectTheme(mode)`：即时切主题并持久化。
- 16 个 `ColorSwatch` 用 `MiuixTheme.colorScheme` 真实属性（`primary`、`onPrimary`、`secondary`、`primaryContainer`、`surface`、`background`、`error`、`onSurface`、`outline` 等）作为 `Surface` 背景/内容色，并显示属性名；没有硬编码 hex。
- “界面偏好” `Card` 内两个 `SwitchPreference` 分别绑定 `reduceMotion` 与 `showStepProgress`，写回既有 preferences。

### 5.4 `AboutPage.kt`

- 头部 `AboutHeader`：88dp 官方 Miuix `Card`（`cornerRadius = CardDefaults.CornerRadius`，即 0.9.4 默认 16dp token；`primaryContainer` / `onPrimaryContainer`）+ 居中 `MiuixIcons.Theme`（44dp）+ `Text` “MiuixDesign”、真实版本 `v0.1.0 (1)`（`BuildConfig.VERSION_NAME` / `VERSION_CODE`）与定位文案。
- 内容分为“项目来源”“上游项目”“开源与声明”“启动引导”区域；可点击行全部用 Miuix `ArrowPreference` 放在 `Card` 中，不使用 Row+Text+Icon 自造设置项。
- 4 个外部入口由 `LocalUriHandler.openUri` 打开：项目源码、问题反馈、上游项目、0.9.4 中文组件文档；抛异常时经 `onShowMessage` 走 MainScreen 的 Snackbar，不崩溃。
- “开源许可证”和“第三方组件与声明”使用 Miuix `OverlayDialog`。许可证正文 + `TextButton("关闭")`；声明正文较长，其内容 `Column` 使用最小 Foundation `verticalScroll(rememberScrollState())` + `heightIn(max = 300.dp)` 限制/滚动，dialog 本身不重写。声明末尾指向 `THIRD_PARTY_NOTICES.md`。
- “重播启动引导”通过 `onReplayOnboarding` 回调调用 `state.replayOnboarding()`；不直接操作 Activity 或 SharedPreferences。

## 6. UI 硬规则与允许的 Foundation 例外

**硬规则（当前源码遵守）：**

- 界面控件只来自 `miuix-ui` / `miuix-preference` / `miuix-icons` **0.9.4**；不使用 `androidx.compose.material3` 控件。
- 不写 `Box/Row + clickable` 自造按钮，不用 `Row + Text + Icon` 自造设置项；可点击控件和设置行由 Miuix `Button` / `IconButton` / `TextButton` / `RadioButtonPreference` / `CheckboxPreference` / `SwitchPreference` / `SliderPreference` / `ArrowPreference` / `BasicComponent` 或 `Card`/`OverlayDialog` 承载。
- 不手写矢量 path；所有应用内图标来自 `miuix-icons:0.9.4` 的 `MiuixIcons` basic/extended。`miuix-icons-symbol` 在 0.9.4 未发布，未引入；未使用 0.9.5 beta/rc。
- 颜色/字号/圆角使用 `MiuixTheme.colorScheme` / `MiuixTheme.textStyles` / 官方 `CardDefaults.CornerRadius` 或组件默认 token；无 `.sp` 字面量。**唯一的硬编码颜色例外是 `FlowingAuroraBackground.kt` 中的 `SplashColors`**（仅启动装饰/墨色，既有注释说明）。

**允许使用的非 Miuix Foundation / 平台原语及原因：**

| 原语 | 出现位置 | 为什么允许 |
|------|----------|------------|
| `Canvas` / `Brush.linearGradient` / `Brush.radialGradient` | `FlowingAuroraBackground.kt`、`SplashScreen.BrandMark` | Miuix 0.9.4 没有流光背景/装饰品牌底组件；仅做装饰绘制，不承载点击/文本。 |
| `LazyVerticalGrid` / `GridCells` / `items` | `IconGalleryPage.kt` | Miuix 没有网格容器；只作为静态图标网格布局。 |
| `Column` / `Row` / `Box` / `Spacer`、`fillMaxSize` / `fillMaxWidth` / `weight` / `padding` / `size`、`Arrangement`、`Alignment` | 各页面 | 无对应 Miuix 容器的纯布局；不加交互修饰符。 |
| `rememberScrollState` / `verticalScroll` / `heightIn` | `OnboardingSteps`、`ShowcasePage`、`AboutPage` 的声明正文 | 页面可滚动防小屏遮挡；`OverlayDialog` 没有滚动容器，声明正文用高度上限 + 滚动保持完整可读。 |
| `AnimatedContent` / `AnimatedVisibility` / `fadeIn` / `fadeOut` / `slideInHorizontally` / `slideOutHorizontally` / `slideInVertically` / `togetherWith` | `SplashScreen`、`OnboardingSteps` | 克制的页面/品牌入场过渡；来自已解析的 Compose animation，不是 Material3 控件。 |
| `WindowInsets.safeDrawing` / `windowInsetsPadding`、`BackHandler`、`LocalUriHandler`、`LocalView` | Splash / OOBE / About / SystemBarAppearance | 系统 inset、返回手势与外部链接的平台集成；非 UI 组件库。 |

静态扫描当前 `app/src/main/java`：无 `material3`、无 `clickable`、无 `.sp`；`Color(0x` 仅出现在 `FlowingAuroraBackground.kt` 的 `SplashColors`。

## 7. 资源、版本与图标

- `res/values/strings.xml`：所有可见界面文案与 contentDescription 的简体中文资源，共 155 个 `string` key；静态检查确认全部被 Kotlin 引用、无缺失。增加/改名文案须同步资源与引用。
- `res/values/themes.xml`：平台 `android:style/Theme.Material.Light.NoActionBar` 仅作为窗口主题占位；不是 Material3 Compose 控件。
- `AndroidManifest.xml`：唯一 `MainActivity`，`android:icon="@mipmap/ic_launcher"`。`res/mipmap-xxxhdpi/ic_launcher.png` 为官方 Miuix 0.9.4 example 的 720×720 PNG 原字节复用（Apache-2.0，见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)）。
- `app/lint.xml`：仅对上述官方全不透明 PNG 忽略 `IconLauncherShape` 设计提示并注释原因；`MissingApplicationIcon` 已消失。
- `BuildFeatures.buildConfig=true`；`versionCode=1`、`versionName=0.1.0` 来自 Gradle；完成页与 About 页直接读取 `BuildConfig`，不硬编码版本文案。
- `docs/screenshots/` 保存 35 张最终截图；来源、运行结果与限制见 [VERIFICATION.md](VERIFICATION.md)。
