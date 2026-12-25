package com.xinya28.miuixdesign.data

import android.content.Context

enum class ThemeMode(val storageValue: String) {
    System("system"),
    Light("light"),
    Dark("dark");

    companion object {
        fun fromStorage(value: String?): ThemeMode =
            entries.firstOrNull { it.storageValue == value } ?: System
    }
}

/**
 * The only module that knows how onboarding and appearance preferences are stored.
 * Values are kept in app-private SharedPreferences; callers never touch keys or formats.
 */
class AppPreferences(context: Context) {
    private val sharedPreferences =
        context.applicationContext.getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE)

    var onboardingCompleted: Boolean
        get() = sharedPreferences.getBoolean(KEY_ONBOARDING_COMPLETED, false)
        set(value) {
            sharedPreferences.edit().putBoolean(KEY_ONBOARDING_COMPLETED, value).apply()
        }

    var themeMode: ThemeMode
        get() = ThemeMode.fromStorage(sharedPreferences.getString(KEY_THEME_MODE, null))
        set(value) {
            sharedPreferences.edit().putString(KEY_THEME_MODE, value.storageValue).apply()
        }

    var reduceMotion: Boolean
        get() = sharedPreferences.getBoolean(KEY_REDUCE_MOTION, false)
        set(value) {
            sharedPreferences.edit().putBoolean(KEY_REDUCE_MOTION, value).apply()
        }

    var showStepProgress: Boolean
        get() = sharedPreferences.getBoolean(KEY_SHOW_STEP_PROGRESS, true)
        set(value) {
            sharedPreferences.edit().putBoolean(KEY_SHOW_STEP_PROGRESS, value).apply()
        }

    companion object {
        const val PREFERENCES_NAME = "miuix_design_preferences"
        const val KEY_ONBOARDING_COMPLETED = "onboarding_completed"
        const val KEY_THEME_MODE = "theme_mode"
        const val KEY_REDUCE_MOTION = "reduce_motion"
        const val KEY_SHOW_STEP_PROGRESS = "show_step_progress"
    }
}
