package com.xinya28.miuixdesign.ui.theme

import androidx.annotation.StringRes
import com.xinya28.miuixdesign.R
import com.xinya28.miuixdesign.data.ThemeMode
import top.yukonga.miuix.kmp.theme.ColorSchemeMode

fun ThemeMode.toColorSchemeMode(): ColorSchemeMode = when (this) {
    ThemeMode.System -> ColorSchemeMode.System
    ThemeMode.Light -> ColorSchemeMode.Light
    ThemeMode.Dark -> ColorSchemeMode.Dark
}

@StringRes
fun ThemeMode.titleRes(): Int = when (this) {
    ThemeMode.System -> R.string.theme_system_title
    ThemeMode.Light -> R.string.theme_light_title
    ThemeMode.Dark -> R.string.theme_dark_title
}

@StringRes
fun ThemeMode.summaryRes(): Int = when (this) {
    ThemeMode.System -> R.string.theme_system_summary
    ThemeMode.Light -> R.string.theme_light_summary
    ThemeMode.Dark -> R.string.theme_dark_summary
}
