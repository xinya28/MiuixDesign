package com.xinya28.miuixdesign.ui.onboarding

import androidx.activity.compose.BackHandler
import androidx.compose.runtime.Composable
import com.xinya28.miuixdesign.ui.AppState
import com.xinya28.miuixdesign.ui.OnboardingStage

@Composable
fun OnboardingFlow(state: AppState) {
    when (val stage = state.onboardingStage) {
        OnboardingStage.Splash -> SplashScreen(
            reduceMotion = state.reduceMotion,
            onContinue = state::continueFromSplash,
        )

        is OnboardingStage.Step -> {
            BackHandler(enabled = true) {
                state.previousStep()
            }
            OnboardingSteps(state = state, step = stage.index)
        }
    }
}
