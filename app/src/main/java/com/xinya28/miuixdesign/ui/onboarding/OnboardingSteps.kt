package com.xinya28.miuixdesign.ui.onboarding

import androidx.annotation.StringRes
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.EnterTransition
import androidx.compose.animation.ExitTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.xinya28.miuixdesign.BuildConfig
import com.xinya28.miuixdesign.R
import com.xinya28.miuixdesign.data.ThemeMode
import com.xinya28.miuixdesign.ui.AppState
import com.xinya28.miuixdesign.ui.OnboardingStage
import com.xinya28.miuixdesign.ui.theme.summaryRes
import com.xinya28.miuixdesign.ui.theme.titleRes
import top.yukonga.miuix.kmp.basic.BasicComponent
import top.yukonga.miuix.kmp.basic.Button
import top.yukonga.miuix.kmp.basic.ButtonDefaults
import top.yukonga.miuix.kmp.basic.Card
import top.yukonga.miuix.kmp.basic.HorizontalDivider
import top.yukonga.miuix.kmp.basic.Icon
import top.yukonga.miuix.kmp.basic.IconButton
import top.yukonga.miuix.kmp.basic.LinearProgressIndicator
import top.yukonga.miuix.kmp.basic.Scaffold
import top.yukonga.miuix.kmp.basic.Text
import top.yukonga.miuix.kmp.basic.TextButton
import top.yukonga.miuix.kmp.icon.MiuixIcons
import top.yukonga.miuix.kmp.icon.extended.Back
import top.yukonga.miuix.kmp.preference.CheckboxPreference
import top.yukonga.miuix.kmp.preference.RadioButtonPreference
import top.yukonga.miuix.kmp.preference.SwitchPreference
import top.yukonga.miuix.kmp.theme.MiuixTheme

@Composable
internal fun OnboardingSteps(state: AppState, step: Int) {
    Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .padding(horizontal = 24.dp),
        ) {
            OnboardingHeader(state = state, step = step)
            AnimatedContent(
                targetState = step,
                modifier = Modifier.weight(1f).fillMaxWidth(),
                transitionSpec = {
                    if (state.reduceMotion) {
                        EnterTransition.None togetherWith ExitTransition.None
                    } else if (targetState > initialState) {
                        (fadeIn(tween(220)) + slideInHorizontally(tween(240)) { it / 8 }) togetherWith
                            (fadeOut(tween(160)) + slideOutHorizontally(tween(200)) { -it / 8 })
                    } else {
                        (fadeIn(tween(220)) + slideInHorizontally(tween(240)) { -it / 8 }) togetherWith
                            (fadeOut(tween(160)) + slideOutHorizontally(tween(200)) { it / 8 })
                    }
                },
                label = "onboarding-step",
            ) { currentStep ->
                StepPage(state = state, step = currentStep)
            }
            OnboardingFooter(state = state, step = step)
        }
    }
}

@Composable
private fun OnboardingHeader(state: AppState, step: Int) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(top = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = { state.previousStep() }) {
                Icon(
                    imageVector = MiuixIcons.Back,
                    contentDescription = stringResource(R.string.onboarding_back_description),
                    tint = MiuixTheme.colorScheme.onBackground,
                )
            }
            if (state.showStepProgress) {
                Text(
                    text = stringResource(
                        R.string.onboarding_progress,
                        step + 1,
                        OnboardingStage.STEP_COUNT,
                    ),
                    style = MiuixTheme.textStyles.subtitle,
                    color = MiuixTheme.colorScheme.onBackgroundVariant,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.weight(1f),
                )
            } else {
                Spacer(Modifier.weight(1f))
            }
            TextButton(
                text = stringResource(R.string.onboarding_skip),
                onClick = state::skip,
            )
        }
        if (state.showStepProgress) {
            LinearProgressIndicator(
                progress = (step + 1) / OnboardingStage.STEP_COUNT.toFloat(),
                modifier = Modifier.fillMaxWidth().padding(top = 4.dp, bottom = 12.dp),
            )
        } else {
            Spacer(Modifier.height(16.dp))
        }
    }
}

@Composable
private fun OnboardingFooter(state: AppState, step: Int) {
    Column(modifier = Modifier.fillMaxWidth().padding(top = 12.dp, bottom = 20.dp)) {
        when (step) {
            OnboardingStage.LAST_STEP -> Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                TextButton(
                    text = stringResource(R.string.onboarding_previous),
                    onClick = { state.previousStep() },
                    modifier = Modifier.weight(1f),
                )
                Button(
                    onClick = state::enterHome,
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.buttonColorsPrimary(),
                ) {
                    Text(
                        text = stringResource(R.string.onboarding_enter),
                        style = MiuixTheme.textStyles.button,
                    )
                }
            }

            AppState.PRIVACY_STEP -> Button(
                onClick = state::nextStep,
                enabled = state.privacyConfirmed,
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColorsPrimary(),
            ) {
                Text(
                    text = stringResource(R.string.onboarding_agree_continue),
                    style = MiuixTheme.textStyles.button,
                )
            }

            else -> Button(
                onClick = state::nextStep,
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColorsPrimary(),
            ) {
                Text(
                    text = stringResource(R.string.onboarding_next),
                    style = MiuixTheme.textStyles.button,
                )
            }
        }
    }
}

@Composable
private fun StepPage(state: AppState, step: Int) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(top = 8.dp, bottom = 16.dp),
    ) {
        when (step) {
            0 -> AppearanceStep(state)
            1 -> PrivacyStep(state)
            2 -> PreferencesStep(state)
            3 -> CompletionStep(state)
        }
    }
}

@Composable
private fun StepHeading(@StringRes titleRes: Int, @StringRes bodyRes: Int) {
    Text(
        text = stringResource(titleRes),
        style = MiuixTheme.textStyles.title2,
        color = MiuixTheme.colorScheme.onBackground,
    )
    Spacer(Modifier.height(8.dp))
    Text(
        text = stringResource(bodyRes),
        style = MiuixTheme.textStyles.body1,
        color = MiuixTheme.colorScheme.onBackgroundVariant,
    )
    Spacer(Modifier.height(20.dp))
}

@Composable
private fun AppearanceStep(state: AppState) {
    StepHeading(R.string.appearance_title, R.string.appearance_body)
    ThemeMode.entries.forEach { mode ->
        Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)) {
            RadioButtonPreference(
                title = stringResource(mode.titleRes()),
                summary = stringResource(mode.summaryRes()),
                selected = state.themeMode == mode,
                onClick = { state.selectTheme(mode) },
                modifier = Modifier.fillMaxWidth(),
            )
        }
    }
}

@Composable
private fun PrivacyStep(state: AppState) {
    StepHeading(R.string.privacy_title, R.string.privacy_body)
    Card(modifier = Modifier.fillMaxWidth()) {
        CheckboxPreference(
            title = stringResource(R.string.privacy_ack_title),
            summary = stringResource(R.string.privacy_ack_summary),
            checked = state.privacyConfirmed,
            onCheckedChange = state::changePrivacyConfirmed,
            modifier = Modifier.fillMaxWidth(),
        )
    }
    Spacer(Modifier.height(12.dp))
    Text(
        text = stringResource(R.string.privacy_note),
        style = MiuixTheme.textStyles.footnote1,
        color = MiuixTheme.colorScheme.onSurfaceVariantSummary,
    )
}

@Composable
private fun PreferencesStep(state: AppState) {
    StepHeading(R.string.preferences_title, R.string.preferences_body)
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)) {
        SwitchPreference(
            title = stringResource(R.string.preference_reduce_motion_title),
            summary = stringResource(R.string.preference_reduce_motion_summary),
            checked = state.reduceMotion,
            onCheckedChange = state::changeReduceMotion,
            modifier = Modifier.fillMaxWidth(),
        )
    }
    Card(modifier = Modifier.fillMaxWidth()) {
        SwitchPreference(
            title = stringResource(R.string.preference_show_progress_title),
            summary = stringResource(R.string.preference_show_progress_summary),
            checked = state.showStepProgress,
            onCheckedChange = state::changeShowStepProgress,
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

@Composable
private fun CompletionStep(state: AppState) {
    StepHeading(R.string.completion_title, R.string.completion_body)
    Card(modifier = Modifier.fillMaxWidth()) {
        BasicComponent(
            title = stringResource(R.string.completion_appearance_label),
            summary = stringResource(state.themeMode.titleRes()),
            modifier = Modifier.fillMaxWidth(),
        )
        HorizontalDivider(modifier = Modifier.padding(horizontal = 16.dp))
        BasicComponent(
            title = stringResource(R.string.completion_privacy_label),
            summary = stringResource(R.string.completion_privacy_value),
            modifier = Modifier.fillMaxWidth(),
        )
        HorizontalDivider(modifier = Modifier.padding(horizontal = 16.dp))
        BasicComponent(
            title = stringResource(R.string.completion_version_label),
            summary = stringResource(R.string.completion_version_value, BuildConfig.VERSION_NAME),
            modifier = Modifier.fillMaxWidth(),
        )
    }
}
