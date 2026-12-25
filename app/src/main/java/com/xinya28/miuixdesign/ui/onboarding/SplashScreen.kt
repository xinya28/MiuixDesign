package com.xinya28.miuixdesign.ui.onboarding

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.EnterTransition
import androidx.compose.animation.ExitTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.slideInVertically
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import com.xinya28.miuixdesign.R
import top.yukonga.miuix.kmp.basic.Icon
import top.yukonga.miuix.kmp.basic.IconButton
import top.yukonga.miuix.kmp.basic.Text
import top.yukonga.miuix.kmp.icon.MiuixIcons
import top.yukonga.miuix.kmp.icon.basic.ArrowRight
import top.yukonga.miuix.kmp.icon.extended.Theme
import top.yukonga.miuix.kmp.theme.MiuixTheme

// 需求指定：底部居中 70dp 圆形继续按钮。
private val SplashButtonDiameter = 70.dp
private val SplashButtonCornerRadius = SplashButtonDiameter / 2

@Composable
fun SplashScreen(reduceMotion: Boolean, onContinue: () -> Unit) {
    var brandVisible by remember(reduceMotion) { mutableStateOf(reduceMotion) }
    LaunchedEffect(reduceMotion) {
        if (!reduceMotion) {
            delay(120)
        }
        brandVisible = true
    }

    Box(modifier = Modifier.fillMaxSize()) {
        FlowingAuroraBackground(
            reduceMotion = reduceMotion,
            modifier = Modifier.matchParentSize(),
        )
        Column(
            modifier = Modifier
                .fillMaxSize()
                .windowInsetsPadding(WindowInsets.safeDrawing)
                .padding(horizontal = 32.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Spacer(Modifier.weight(1f))
            AnimatedVisibility(
                visible = brandVisible,
                enter = if (reduceMotion) {
                    EnterTransition.None
                } else {
                    fadeIn(animationSpec = tween(durationMillis = 600, delayMillis = 60)) +
                        slideInVertically(
                            animationSpec = tween(durationMillis = 650),
                            initialOffsetY = { it / 14 },
                        )
                },
                exit = ExitTransition.None,
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    BrandMark()
                    Spacer(Modifier.height(24.dp))
                    Text(
                        text = stringResource(R.string.splash_wordmark),
                        style = MiuixTheme.textStyles.title1,
                        color = SplashColors.Ink,
                        textAlign = TextAlign.Center,
                    )
                    Spacer(Modifier.height(10.dp))
                    Text(
                        text = stringResource(R.string.splash_tagline),
                        style = MiuixTheme.textStyles.body2,
                        color = SplashColors.Ink.copy(alpha = 0.72f),
                        textAlign = TextAlign.Center,
                    )
                }
            }
            Spacer(Modifier.weight(1f))
            IconButton(
                onClick = onContinue,
                modifier = Modifier.size(SplashButtonDiameter),
                backgroundColor = MiuixTheme.colorScheme.primary,
                cornerRadius = SplashButtonCornerRadius,
                minWidth = SplashButtonDiameter,
                minHeight = SplashButtonDiameter,
            ) {
                Icon(
                    imageVector = MiuixIcons.Basic.ArrowRight,
                    contentDescription = stringResource(R.string.splash_continue_description),
                    tint = MiuixTheme.colorScheme.onPrimary,
                    modifier = Modifier.size(28.dp),
                )
            }
            Spacer(Modifier.height(28.dp))
        }
    }
}

/**
 * 品牌标记：miuix 无对应组件，仅用 Canvas 画圆形底，图标仍用官方 Miuix Icon；
 * 颜色来自启动画面例外调色板。
 */
@Composable
private fun BrandMark() {
    Box(modifier = Modifier.size(96.dp), contentAlignment = Alignment.Center) {
        Canvas(modifier = Modifier.matchParentSize()) {
            drawCircle(color = SplashColors.BrandMarkSurface.copy(alpha = 0.90f))
            drawCircle(
                color = SplashColors.Ink.copy(alpha = 0.08f),
                style = Stroke(width = 1.dp.toPx()),
            )
        }
        Icon(
            imageVector = MiuixIcons.Theme,
            contentDescription = stringResource(R.string.splash_brand_mark_description),
            tint = SplashColors.Ink,
            modifier = Modifier.size(42.dp),
        )
    }
}
