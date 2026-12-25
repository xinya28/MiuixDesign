package com.xinya28.miuixdesign.ui.main

import androidx.annotation.StringRes
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.xinya28.miuixdesign.R
import com.xinya28.miuixdesign.data.ThemeMode
import com.xinya28.miuixdesign.ui.AppState
import com.xinya28.miuixdesign.ui.theme.summaryRes
import com.xinya28.miuixdesign.ui.theme.titleRes
import top.yukonga.miuix.kmp.basic.Card
import top.yukonga.miuix.kmp.basic.HorizontalDivider
import top.yukonga.miuix.kmp.basic.SmallTitle
import top.yukonga.miuix.kmp.basic.Surface
import top.yukonga.miuix.kmp.basic.Text
import top.yukonga.miuix.kmp.preference.RadioButtonPreference
import top.yukonga.miuix.kmp.preference.SwitchPreference
import top.yukonga.miuix.kmp.theme.MiuixTheme

private data class ColorSwatch(
    @StringRes val labelRes: Int,
    val background: Color,
    val foreground: Color,
)

/** 颜色页：真实切换并持久化外观模式，展示当前 colorScheme 色板，并控制界面偏好。 */
@Composable
internal fun ColorSettingsPage(state: AppState) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp)
            .padding(bottom = 24.dp),
    ) {
        SmallTitle(text = stringResource(R.string.colors_section_mode))
        Text(
            text = stringResource(R.string.appearance_body),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
            modifier = Modifier.padding(bottom = 8.dp),
        )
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

        SmallTitle(text = stringResource(R.string.colors_section_palette))
        Text(
            text = stringResource(R.string.colors_section_palette_summary),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
        )
        Spacer(Modifier.height(8.dp))
        ColorPaletteGrid()

        SmallTitle(text = stringResource(R.string.colors_section_preferences))
        Text(
            text = stringResource(R.string.colors_section_preferences_summary),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
            modifier = Modifier.padding(bottom = 8.dp),
        )
        Card(modifier = Modifier.fillMaxWidth()) {
            SwitchPreference(
                title = stringResource(R.string.preference_reduce_motion_title),
                summary = stringResource(R.string.preference_reduce_motion_summary),
                checked = state.reduceMotion,
                onCheckedChange = state::changeReduceMotion,
                modifier = Modifier.fillMaxWidth(),
            )
            HorizontalDivider(modifier = Modifier.padding(horizontal = 16.dp))
            SwitchPreference(
                title = stringResource(R.string.preference_show_progress_title),
                summary = stringResource(R.string.preference_show_progress_summary),
                checked = state.showStepProgress,
                onCheckedChange = state::changeShowStepProgress,
                modifier = Modifier.fillMaxWidth(),
            )
        }
    }
}

@Composable
private fun ColorPaletteGrid() {
    val scheme = MiuixTheme.colorScheme
    // 所有色块及其文字颜色均直接取自当前 MiuixTheme.colorScheme，无硬编码 hex。
    val swatches = listOf(
        ColorSwatch(R.string.color_primary, scheme.primary, scheme.onPrimary),
        ColorSwatch(R.string.color_on_primary, scheme.onPrimary, scheme.primary),
        ColorSwatch(R.string.color_secondary, scheme.secondary, scheme.onSecondaryVariant),
        ColorSwatch(R.string.color_primary_container, scheme.primaryContainer, scheme.onPrimaryContainer),
        ColorSwatch(R.string.color_secondary_container, scheme.secondaryContainer, scheme.onSecondaryVariant),
        ColorSwatch(R.string.color_tertiary_container, scheme.tertiaryContainer, scheme.onTertiaryContainer),
        ColorSwatch(R.string.color_background, scheme.background, scheme.onBackground),
        ColorSwatch(R.string.color_surface, scheme.surface, scheme.onSurface),
        ColorSwatch(R.string.color_surface_variant, scheme.surfaceVariant, scheme.onSurface),
        ColorSwatch(R.string.color_surface_container, scheme.surfaceContainer, scheme.onSurfaceContainer),
        ColorSwatch(R.string.color_error, scheme.error, scheme.onError),
        ColorSwatch(R.string.color_on_error, scheme.onError, scheme.error),
        ColorSwatch(R.string.color_outline, scheme.outline, scheme.onBackground),
        ColorSwatch(R.string.color_on_surface, scheme.onSurface, scheme.surface),
        ColorSwatch(R.string.color_on_background, scheme.onBackground, scheme.background),
        ColorSwatch(R.string.color_primary_variant, scheme.primaryVariant, scheme.onPrimaryVariant),
    )
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        swatches.chunked(2).forEach { pair ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                pair.forEach { swatch ->
                    ColorSwatchBlock(
                        swatch = swatch,
                        modifier = Modifier.weight(1f),
                    )
                }
            }
        }
    }
}

@Composable
private fun ColorSwatchBlock(swatch: ColorSwatch, modifier: Modifier = Modifier) {
    Surface(
        modifier = modifier.height(68.dp),
        color = swatch.background,
        contentColor = swatch.foreground,
    ) {
        Box(
            modifier = Modifier.fillMaxSize().padding(horizontal = 12.dp),
            contentAlignment = Alignment.CenterStart,
        ) {
            Text(
                text = stringResource(swatch.labelRes),
                style = MiuixTheme.textStyles.footnote1,
                color = swatch.foreground,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
        }
    }
}
