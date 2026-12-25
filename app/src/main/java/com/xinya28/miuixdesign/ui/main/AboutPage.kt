package com.xinya28.miuixdesign.ui.main

import androidx.annotation.StringRes
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalUriHandler
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.xinya28.miuixdesign.BuildConfig
import com.xinya28.miuixdesign.R
import top.yukonga.miuix.kmp.basic.Card
import top.yukonga.miuix.kmp.basic.CardDefaults
import top.yukonga.miuix.kmp.basic.HorizontalDivider
import top.yukonga.miuix.kmp.basic.Icon
import top.yukonga.miuix.kmp.basic.SmallTitle
import top.yukonga.miuix.kmp.basic.Text
import top.yukonga.miuix.kmp.basic.TextButton
import top.yukonga.miuix.kmp.icon.MiuixIcons
import top.yukonga.miuix.kmp.icon.extended.Theme
import top.yukonga.miuix.kmp.overlay.OverlayDialog
import top.yukonga.miuix.kmp.preference.ArrowPreference
import top.yukonga.miuix.kmp.theme.MiuixTheme

private const val SourceUrl = "https://github.com/xinya28/MiuixDesign"
private const val IssuesUrl = "https://github.com/xinya28/MiuixDesign/issues"
private const val UpstreamUrl = "https://github.com/compose-miuix-ui/miuix"
private const val UpstreamDocsUrl = "https://github.com/compose-miuix-ui/miuix/tree/0.9.4/docs/zh_CN/components"

/**
 * 关于页。卡片分区与条目组织参照官方 0.9.4 AboutPage 的展示方式，但内容为本项目真实信息，
 * 未复用官方示例中的人员、社群或外部项目链接。
 */
@Composable
fun AboutPage(
    onReplayOnboarding: () -> Unit,
    onShowMessage: (String) -> Unit,
) {
    val uriHandler = LocalUriHandler.current
    var showLicenseDialog by rememberSaveable { mutableStateOf(false) }
    var showNoticesDialog by rememberSaveable { mutableStateOf(false) }
    val linkFailed = stringResource(R.string.about_link_failed)

    val openLink: (String) -> Unit = { url ->
        try {
            uriHandler.openUri(url)
        } catch (error: Exception) {
            // 没有可处理该 URI 的 Activity 或 URI 无效时，不崩溃并给出用户可见反馈。
            onShowMessage(linkFailed)
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp)
            .padding(top = 8.dp, bottom = 24.dp),
    ) {
        AboutHeader()

        SmallTitle(text = stringResource(R.string.about_section_project))
        Card(modifier = Modifier.fillMaxWidth()) {
            ArrowPreference(
                title = stringResource(R.string.about_source_title),
                summary = stringResource(R.string.about_source_summary),
                onClick = { openLink(SourceUrl) },
                modifier = Modifier.fillMaxWidth(),
            )
            HorizontalDivider(modifier = Modifier.padding(horizontal = 16.dp))
            ArrowPreference(
                title = stringResource(R.string.about_issue_title),
                summary = stringResource(R.string.about_issue_summary),
                onClick = { openLink(IssuesUrl) },
                modifier = Modifier.fillMaxWidth(),
            )
        }

        SmallTitle(text = stringResource(R.string.about_section_upstream))
        Card(modifier = Modifier.fillMaxWidth()) {
            ArrowPreference(
                title = stringResource(R.string.about_upstream_title),
                summary = stringResource(R.string.about_upstream_summary),
                onClick = { openLink(UpstreamUrl) },
                modifier = Modifier.fillMaxWidth(),
            )
            HorizontalDivider(modifier = Modifier.padding(horizontal = 16.dp))
            ArrowPreference(
                title = stringResource(R.string.about_docs_title),
                summary = stringResource(R.string.about_docs_summary),
                onClick = { openLink(UpstreamDocsUrl) },
                modifier = Modifier.fillMaxWidth(),
            )
        }

        SmallTitle(text = stringResource(R.string.about_section_legal))
        Card(modifier = Modifier.fillMaxWidth()) {
            ArrowPreference(
                title = stringResource(R.string.about_license_title),
                summary = stringResource(R.string.about_license_summary),
                onClick = { showLicenseDialog = true },
                modifier = Modifier.fillMaxWidth(),
            )
        }
        Card(modifier = Modifier.fillMaxWidth().padding(top = 12.dp)) {
            ArrowPreference(
                title = stringResource(R.string.about_notices_title),
                summary = stringResource(R.string.about_notices_summary),
                onClick = { showNoticesDialog = true },
                modifier = Modifier.fillMaxWidth(),
            )
        }

        SmallTitle(text = stringResource(R.string.about_section_guide))
        Card(modifier = Modifier.fillMaxWidth()) {
            ArrowPreference(
                title = stringResource(R.string.about_replay_title),
                summary = stringResource(R.string.about_replay_summary),
                onClick = onReplayOnboarding,
                modifier = Modifier.fillMaxWidth(),
            )
        }
    }

    OverlayDialog(
        show = showLicenseDialog,
        title = stringResource(R.string.about_license_dialog_title),
        summary = stringResource(R.string.about_license_dialog_summary),
        onDismissRequest = { showLicenseDialog = false },
    ) {
        LicenseDialogContent(onClose = { showLicenseDialog = false })
    }

    OverlayDialog(
        show = showNoticesDialog,
        title = stringResource(R.string.about_notices_dialog_title),
        summary = stringResource(R.string.about_notices_dialog_summary),
        onDismissRequest = { showNoticesDialog = false },
    ) {
        NoticesDialogContent(onClose = { showNoticesDialog = false })
    }
}

@Composable
private fun AboutHeader() {
    Column(
        modifier = Modifier.fillMaxWidth().padding(top = 12.dp, bottom = 4.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Card(
            modifier = Modifier.size(88.dp),
            cornerRadius = CardDefaults.CornerRadius,
            colors = CardDefaults.defaultColors(
                color = MiuixTheme.colorScheme.primaryContainer,
                contentColor = MiuixTheme.colorScheme.onPrimaryContainer,
            ),
        ) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Icon(
                    imageVector = MiuixIcons.Theme,
                    contentDescription = stringResource(R.string.about_brand_icon_desc),
                    tint = MiuixTheme.colorScheme.onPrimaryContainer,
                    modifier = Modifier.size(44.dp),
                )
            }
        }
        Spacer(Modifier.height(16.dp))
        Text(
            text = stringResource(R.string.app_name),
            style = MiuixTheme.textStyles.title1,
            color = MiuixTheme.colorScheme.onBackground,
            textAlign = TextAlign.Center,
        )
        Spacer(Modifier.height(4.dp))
        Text(
            text = stringResource(
                R.string.about_version_format,
                BuildConfig.VERSION_NAME,
                BuildConfig.VERSION_CODE,
            ),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
            textAlign = TextAlign.Center,
        )
        Spacer(Modifier.height(10.dp))
        Text(
            text = stringResource(R.string.about_tagline),
            style = MiuixTheme.textStyles.body1,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
            textAlign = TextAlign.Center,
            modifier = Modifier.padding(horizontal = 8.dp),
        )
    }
}

@Composable
private fun LicenseDialogContent(onClose: () -> Unit) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Text(
            text = stringResource(R.string.about_license_copyright),
            style = MiuixTheme.textStyles.subtitle,
            color = MiuixTheme.colorScheme.onSurface,
        )
        Spacer(Modifier.height(8.dp))
        Text(
            text = stringResource(R.string.about_license_body),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onSurface,
        )
        Spacer(Modifier.height(8.dp))
        Text(
            text = stringResource(R.string.about_license_full),
            style = MiuixTheme.textStyles.footnote1,
            color = MiuixTheme.colorScheme.onSurfaceVariantSummary,
        )
        Spacer(Modifier.height(12.dp))
        TextButton(
            text = stringResource(R.string.about_dialog_close),
            onClick = onClose,
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

@Composable
private fun NoticesDialogContent(onClose: () -> Unit) {
    Column(modifier = Modifier.fillMaxWidth()) {
        // miuix 无对应组件：OverlayDialog 的内容区自身不滚动，长声明由最小 Foundation 滚动容器承载。
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(max = 300.dp)
                .verticalScroll(rememberScrollState()),
        ) {
            NoticeBlock(R.string.about_notices_miuix_title, R.string.about_notices_miuix_body)
            NoticeBlock(R.string.about_notices_icons_title, R.string.about_notices_icons_body)
            NoticeBlock(R.string.about_notices_deps_title, R.string.about_notices_deps_body)
            NoticeBlock(R.string.about_notices_inspiration_title, R.string.about_notices_inspiration_body)
            NoticeBlock(R.string.about_notices_more_title, R.string.about_notices_more_body)
        }
        Spacer(Modifier.height(12.dp))
        TextButton(
            text = stringResource(R.string.about_dialog_close),
            onClick = onClose,
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

@Composable
private fun NoticeBlock(@StringRes titleRes: Int, @StringRes bodyRes: Int) {
    Text(
        text = stringResource(titleRes),
        style = MiuixTheme.textStyles.subtitle,
        color = MiuixTheme.colorScheme.onSurface,
    )
    Spacer(Modifier.height(4.dp))
    Text(
        text = stringResource(bodyRes),
        style = MiuixTheme.textStyles.body2,
        color = MiuixTheme.colorScheme.onSurface,
    )
    Spacer(Modifier.height(12.dp))
}
