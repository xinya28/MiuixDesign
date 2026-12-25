package com.xinya28.miuixdesign.ui

import android.app.Activity
import android.os.Build
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat
import com.xinya28.miuixdesign.data.AppPreferences
import com.xinya28.miuixdesign.ui.main.MainScreen
import com.xinya28.miuixdesign.ui.onboarding.OnboardingFlow
import com.xinya28.miuixdesign.ui.theme.toColorSchemeMode
import top.yukonga.miuix.kmp.theme.MiuixTheme
import top.yukonga.miuix.kmp.theme.ThemeController

@Composable
fun MiuixDesignApp() {
    val context = LocalContext.current
    val preferences = remember(context) { AppPreferences(context) }
    val state = remember(preferences) { AppState(preferences) }
    // 0.9.4 exposes ThemeController.colorSchemeMode as read-only, so a new mode creates a new
    // controller. The root MiuixTheme still shares this single controller with the whole app.
    val themeController = remember(state.themeMode) {
        ThemeController(state.themeMode.toColorSchemeMode())
    }
    MiuixTheme(controller = themeController) {
        val isSplash = state.destination == AppDestination.Onboarding &&
            state.onboardingStage == OnboardingStage.Splash
        // The launch screen is always a light warm surface; other screens follow the active theme.
        // Dark system bar icons means a light background, so this also covers dark MiuixTheme pages.
        val useDarkSystemBarIcons = isSplash || MiuixTheme.colorScheme.background.luminance() >= 0.5f
        SystemBarAppearance(useDarkSystemBarIcons)
        when (state.destination) {
            AppDestination.Onboarding -> OnboardingFlow(state)
            AppDestination.Home -> MainScreen(state = state, onReplayOnboarding = state::replayOnboarding)
        }
    }
}

@Composable
private fun SystemBarAppearance(useDarkIcons: Boolean) {
    val view = LocalView.current
    val window = (view.context as? Activity)?.window ?: return
    if (!view.isInEditMode) {
        SideEffect {
            // Let app surfaces continue behind the navigation bar on all supported API levels.
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                window.isNavigationBarContrastEnforced = false
            }
            WindowCompat.getInsetsController(window, view).apply {
                isAppearanceLightStatusBars = useDarkIcons
                isAppearanceLightNavigationBars = useDarkIcons
            }
        }
    }
}
