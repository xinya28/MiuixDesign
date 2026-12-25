package com.xinya28.miuixdesign.ui.main

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.unit.dp
import com.xinya28.miuixdesign.R
import kotlin.math.roundToInt
import kotlinx.coroutines.launch
import top.yukonga.miuix.kmp.basic.BadgedBox
import top.yukonga.miuix.kmp.basic.BasicComponent
import top.yukonga.miuix.kmp.basic.Badge
import top.yukonga.miuix.kmp.basic.Button
import top.yukonga.miuix.kmp.basic.ButtonDefaults
import top.yukonga.miuix.kmp.basic.Card
import top.yukonga.miuix.kmp.basic.Checkbox
import top.yukonga.miuix.kmp.basic.HorizontalDivider
import top.yukonga.miuix.kmp.basic.Icon
import top.yukonga.miuix.kmp.basic.IconButton
import top.yukonga.miuix.kmp.basic.LinearProgressIndicator
import top.yukonga.miuix.kmp.basic.Slider
import top.yukonga.miuix.kmp.basic.SmallTitle
import top.yukonga.miuix.kmp.basic.SnackbarHostState
import top.yukonga.miuix.kmp.basic.Switch
import top.yukonga.miuix.kmp.basic.TabRow
import top.yukonga.miuix.kmp.basic.Text
import top.yukonga.miuix.kmp.basic.TextButton
import top.yukonga.miuix.kmp.basic.TextField
import top.yukonga.miuix.kmp.icon.MiuixIcons
import top.yukonga.miuix.kmp.icon.extended.Favorites
import top.yukonga.miuix.kmp.overlay.OverlayDialog
import top.yukonga.miuix.kmp.preference.CheckboxPreference
import top.yukonga.miuix.kmp.preference.RadioButtonPreference
import top.yukonga.miuix.kmp.preference.SliderPreference
import top.yukonga.miuix.kmp.preference.SwitchPreference
import top.yukonga.miuix.kmp.theme.MiuixTheme

/**
 * 官方示例 AppContent/MainPage 的展示思路适配（非源码复制）：TabRow 分类 + 官方 Card/SmallTitle
 * 承载真实可交互的基础控件、偏好组件与反馈组件。
 */
@Composable
internal fun ShowcasePage(snackbarHostState: SnackbarHostState) {
    var selectedTab by rememberSaveable { mutableIntStateOf(0) }
    val tabs = listOf(
        stringResource(R.string.showcase_tab_basic),
        stringResource(R.string.showcase_tab_preferences),
        stringResource(R.string.showcase_tab_feedback),
    )
    val scope = rememberCoroutineScope()
    val scrollState = rememberScrollState()
    var showDialog by rememberSaveable { mutableStateOf(false) }

    LaunchedEffect(selectedTab) {
        scrollState.scrollTo(0)
    }

    val showSnackbar: (String) -> Unit = { message ->
        scope.launch { snackbarHostState.showSnackbar(message) }
    }

    Box(modifier = Modifier.fillMaxSize()) {
        Column(modifier = Modifier.fillMaxSize()) {
            TabRow(
                tabs = tabs,
                selectedTabIndex = selectedTab,
                onTabSelected = { selectedTab = it },
                modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp),
            )
            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .verticalScroll(scrollState)
                    .padding(horizontal = 16.dp)
                    .padding(bottom = 24.dp),
            ) {
                when (selectedTab) {
                    0 -> BasicControlsSection(onShowSnackbar = showSnackbar)
                    1 -> PreferencesSection()
                    else -> FeedbackSection(
                        onShowSnackbar = showSnackbar,
                        onOpenDialog = { showDialog = true },
                    )
                }
            }
        }
        // OverlayDialog 必须在根 Scaffold 内（MainScreen 提供 MiuixPopupHost）。
        OverlayDialog(
            show = showDialog,
            title = stringResource(R.string.feedback_dialog_title),
            summary = stringResource(R.string.feedback_dialog_summary),
            onDismissRequest = { showDialog = false },
        ) {
            TextButton(
                text = stringResource(R.string.feedback_dialog_close),
                onClick = { showDialog = false },
                modifier = Modifier.fillMaxWidth(),
            )
        }
    }
}

@Composable
private fun BasicControlsSection(onShowSnackbar: (String) -> Unit) {
    var iconClicks by rememberSaveable { mutableIntStateOf(0) }
    var switchOn by rememberSaveable { mutableStateOf(false) }
    var checked by rememberSaveable { mutableStateOf(false) }
    var progress by rememberSaveable { mutableFloatStateOf(0.35f) }
    var name by rememberSaveable { mutableStateOf("") }
    val primaryClicked = stringResource(R.string.showcase_button_clicked)
    val textClicked = stringResource(R.string.showcase_button_text_clicked)

    SmallTitle(text = stringResource(R.string.showcase_section_buttons))
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp), insideMargin = PaddingValues(16.dp)) {
        Button(
            onClick = { onShowSnackbar(primaryClicked) },
            modifier = Modifier.fillMaxWidth(),
            colors = ButtonDefaults.buttonColorsPrimary(),
        ) {
            Text(
                text = stringResource(R.string.showcase_button_primary),
                style = MiuixTheme.textStyles.button,
            )
        }
        Spacer(Modifier.height(8.dp))
        TextButton(
            text = stringResource(R.string.showcase_button_text),
            onClick = { onShowSnackbar(textClicked) },
            modifier = Modifier.fillMaxWidth(),
        )
        Spacer(Modifier.height(8.dp))
        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            IconButton(onClick = { iconClicks++ }) {
                Icon(
                    imageVector = MiuixIcons.Favorites,
                    contentDescription = stringResource(R.string.showcase_icon_button_desc),
                    tint = MiuixTheme.colorScheme.primary,
                    modifier = Modifier.size(26.dp),
                )
            }
            Spacer(Modifier.height(4.dp))
            Text(
                text = stringResource(R.string.showcase_icon_button_count, iconClicks),
                style = MiuixTheme.textStyles.footnote1,
                color = MiuixTheme.colorScheme.onBackgroundVariant,
            )
        }
    }

    SmallTitle(text = stringResource(R.string.showcase_section_toggles))
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)) {
        BasicComponent(
            title = stringResource(R.string.showcase_switch_title),
            summary = stringResource(
                if (switchOn) R.string.showcase_switch_on else R.string.showcase_switch_off,
            ),
            endActions = {
                Switch(checked = switchOn, onCheckedChange = { switchOn = it })
            },
            modifier = Modifier.fillMaxWidth(),
        )
        HorizontalDivider(modifier = Modifier.padding(horizontal = 16.dp))
        BasicComponent(
            title = stringResource(R.string.showcase_checkbox_title),
            summary = stringResource(
                if (checked) R.string.showcase_checkbox_on else R.string.showcase_checkbox_off,
            ),
            endActions = {
                Checkbox(
                    state = if (checked) ToggleableState.On else ToggleableState.Off,
                    onClick = { checked = !checked },
                )
            },
            modifier = Modifier.fillMaxWidth(),
        )
    }

    SmallTitle(text = stringResource(R.string.showcase_section_slider))
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp), insideMargin = PaddingValues(16.dp)) {
        Text(
            text = stringResource(R.string.showcase_slider_progress, (progress * 100).roundToInt()),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
        )
        Spacer(Modifier.height(4.dp))
        Slider(
            value = progress,
            onValueChange = { progress = it },
            modifier = Modifier.fillMaxWidth(),
        )
        Spacer(Modifier.height(4.dp))
        LinearProgressIndicator(
            progress = progress,
            modifier = Modifier.fillMaxWidth(),
        )
    }

    SmallTitle(text = stringResource(R.string.showcase_section_textfield))
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp), insideMargin = PaddingValues(16.dp)) {
        TextField(
            value = name,
            onValueChange = { name = it.take(24) },
            modifier = Modifier.fillMaxWidth(),
            label = stringResource(R.string.showcase_textfield_label),
        )
        Spacer(Modifier.height(8.dp))
        Text(
            text = stringResource(
                R.string.showcase_textfield_summary,
                name.ifBlank { stringResource(R.string.showcase_textfield_empty) },
            ),
            style = MiuixTheme.textStyles.footnote1,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
        )
    }

    SmallTitle(text = stringResource(R.string.showcase_section_badge))
    Card(modifier = Modifier.fillMaxWidth(), insideMargin = PaddingValues(16.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            BadgedBox(
                badge = {
                    Badge {
                        Text(
                            text = stringResource(R.string.showcase_badge_count),
                            style = MiuixTheme.textStyles.footnote2,
                        )
                    }
                },
            ) {
                Icon(
                    imageVector = MiuixIcons.Favorites,
                    contentDescription = stringResource(R.string.showcase_badge_description),
                    tint = MiuixTheme.colorScheme.onBackground,
                    modifier = Modifier.size(32.dp),
                )
            }
            Spacer(Modifier.width(16.dp))
            Text(
                text = stringResource(R.string.showcase_badge_summary),
                style = MiuixTheme.textStyles.body2,
                color = MiuixTheme.colorScheme.onBackgroundVariant,
            )
        }
    }
}

@Composable
private fun PreferencesSection() {
    var switchOn by rememberSaveable { mutableStateOf(true) }
    var checked by rememberSaveable { mutableStateOf(true) }
    var selectedOption by rememberSaveable { mutableIntStateOf(0) }
    var sliderValue by rememberSaveable { mutableFloatStateOf(0.4f) }
    val options = listOf(R.string.pref_radio_a, R.string.pref_radio_b, R.string.pref_radio_c)

    SmallTitle(text = stringResource(R.string.pref_section_switches))
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)) {
        SwitchPreference(
            title = stringResource(R.string.pref_switch_title),
            summary = stringResource(R.string.pref_switch_summary),
            checked = switchOn,
            onCheckedChange = { switchOn = it },
            modifier = Modifier.fillMaxWidth(),
        )
        HorizontalDivider(modifier = Modifier.padding(horizontal = 16.dp))
        CheckboxPreference(
            title = stringResource(R.string.pref_checkbox_title),
            summary = stringResource(R.string.pref_checkbox_summary),
            checked = checked,
            onCheckedChange = { checked = it },
            modifier = Modifier.fillMaxWidth(),
        )
    }

    SmallTitle(text = stringResource(R.string.pref_radio_section))
    options.forEachIndexed { index, titleRes ->
        Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp)) {
            RadioButtonPreference(
                title = stringResource(titleRes),
                selected = selectedOption == index,
                onClick = { selectedOption = index },
                modifier = Modifier.fillMaxWidth(),
            )
        }
    }

    SmallTitle(text = stringResource(R.string.pref_slider_section))
    Card(modifier = Modifier.fillMaxWidth()) {
        SliderPreference(
            value = sliderValue,
            onValueChange = { sliderValue = it },
            title = stringResource(R.string.pref_slider_title),
            summary = stringResource(R.string.pref_slider_summary),
            valueText = stringResource(R.string.pref_slider_value, (sliderValue * 100).roundToInt()),
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

@Composable
private fun FeedbackSection(
    onShowSnackbar: (String) -> Unit,
    onOpenDialog: () -> Unit,
) {
    val snackbarMessage = stringResource(R.string.feedback_snackbar_message)

    SmallTitle(text = stringResource(R.string.feedback_section_dialog))
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp), insideMargin = PaddingValues(16.dp)) {
        Text(
            text = stringResource(R.string.feedback_dialog_summary),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
        )
        Spacer(Modifier.height(8.dp))
        Button(
            onClick = onOpenDialog,
            modifier = Modifier.fillMaxWidth(),
            colors = ButtonDefaults.buttonColorsPrimary(),
        ) {
            Text(
                text = stringResource(R.string.feedback_dialog_open),
                style = MiuixTheme.textStyles.button,
            )
        }
    }

    SmallTitle(text = stringResource(R.string.feedback_section_snackbar))
    Card(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp), insideMargin = PaddingValues(16.dp)) {
        Text(
            text = stringResource(R.string.feedback_snackbar_summary),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
        )
        Spacer(Modifier.height(8.dp))
        Button(
            onClick = { onShowSnackbar(snackbarMessage) },
            modifier = Modifier.fillMaxWidth(),
            colors = ButtonDefaults.buttonColorsPrimary(),
        ) {
            Text(
                text = stringResource(R.string.feedback_snackbar_action),
                style = MiuixTheme.textStyles.button,
            )
        }
    }

    SmallTitle(text = stringResource(R.string.feedback_section_progress))
    Card(modifier = Modifier.fillMaxWidth(), insideMargin = PaddingValues(16.dp)) {
        Text(
            text = stringResource(R.string.feedback_indeterminate_label),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
        )
        Spacer(Modifier.height(8.dp))
        LinearProgressIndicator(
            progress = null,
            modifier = Modifier.fillMaxWidth(),
        )
    }
}
