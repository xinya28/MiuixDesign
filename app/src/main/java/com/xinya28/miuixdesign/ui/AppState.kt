package com.xinya28.miuixdesign.ui

import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import com.xinya28.miuixdesign.data.AppPreferences
import com.xinya28.miuixdesign.data.ThemeMode

enum class AppDestination { Onboarding, Home }

sealed interface OnboardingStage {
    data object Splash : OnboardingStage

    data class Step(val index: Int) : OnboardingStage {
        init {
            require(index in 0 until STEP_COUNT) { "Unknown onboarding step: $index" }
        }
    }

    companion object {
        const val STEP_COUNT = 4
        const val LAST_STEP = STEP_COUNT - 1
    }
}

/**
 * In-memory state for one app session. Persistent values are delegated to [AppPreferences];
 * transient values (privacy confirmation, current step) stay in this session only.
 */
@Stable
class AppState(private val preferences: AppPreferences) {
    var destination by mutableStateOf(
        if (preferences.onboardingCompleted) AppDestination.Home else AppDestination.Onboarding,
    )
        private set

    var onboardingStage by mutableStateOf<OnboardingStage>(OnboardingStage.Splash)
        private set

    var privacyConfirmed by mutableStateOf(false)
        private set

    var themeMode by mutableStateOf(preferences.themeMode)
        private set

    var reduceMotion by mutableStateOf(preferences.reduceMotion)
        private set

    var showStepProgress by mutableStateOf(preferences.showStepProgress)
        private set

    fun continueFromSplash() {
        if (onboardingStage is OnboardingStage.Splash) {
            onboardingStage = OnboardingStage.Step(0)
        }
    }

    fun selectTheme(mode: ThemeMode) {
        if (themeMode == mode) return
        themeMode = mode
        preferences.themeMode = mode
    }

    fun changePrivacyConfirmed(confirmed: Boolean) {
        privacyConfirmed = confirmed
    }

    fun changeReduceMotion(enabled: Boolean) {
        if (reduceMotion == enabled) return
        reduceMotion = enabled
        preferences.reduceMotion = enabled
    }

    fun changeShowStepProgress(visible: Boolean) {
        if (showStepProgress == visible) return
        showStepProgress = visible
        preferences.showStepProgress = visible
    }

    fun nextStep() {
        val current = onboardingStage as? OnboardingStage.Step ?: return
        if (current.index == PRIVACY_STEP && !privacyConfirmed) return
        if (current.index < OnboardingStage.LAST_STEP) {
            onboardingStage = OnboardingStage.Step(current.index + 1)
        }
    }

    /** Moves back one stage; returns false when there is no onboarding step left to leave. */
    fun previousStep(): Boolean = when (val current = onboardingStage) {
        OnboardingStage.Splash -> false
        is OnboardingStage.Step -> {
            onboardingStage = if (current.index == 0) {
                OnboardingStage.Splash
            } else {
                OnboardingStage.Step(current.index - 1)
            }
            true
        }
    }

    fun skip() = finishOnboarding()

    fun enterHome() = finishOnboarding()

    private fun finishOnboarding() {
        preferences.onboardingCompleted = true
        destination = AppDestination.Home
        onboardingStage = OnboardingStage.Splash
        privacyConfirmed = false
    }

    /**
     * Starts a new pass through the onboarding flow without clearing the completion flag:
     * an interrupted replay therefore still falls back to Home on the next cold start.
     */
    fun replayOnboarding() {
        onboardingStage = OnboardingStage.Splash
        privacyConfirmed = false
        destination = AppDestination.Onboarding
    }

    companion object {
        const val PRIVACY_STEP = 1
    }
}
