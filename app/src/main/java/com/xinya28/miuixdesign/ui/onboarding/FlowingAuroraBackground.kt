package com.xinya28.miuixdesign.ui.onboarding

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color

private const val StaticDrift = 0.35f

/**
 * Original decorative warm aurora used only by the launch screen.
 *
 * miuix 无对应组件：0.9.4 没有流光/渐变背景组件，因此这里用最小 Canvas/Brush 装饰实现。
 * miuix 主题也没有桃粉/紫色流光 token，下面的 [SplashColors] 仅用于启动画面装饰（颜色例外）。
 */
@Composable
internal fun FlowingAuroraBackground(
    reduceMotion: Boolean,
    modifier: Modifier = Modifier,
) {
    val drift = if (reduceMotion) {
        StaticDrift
    } else {
        val transition = rememberInfiniteTransition(label = "aurora-flow")
        val animatedDrift by transition.animateFloat(
            initialValue = 0f,
            targetValue = 1f,
            animationSpec = infiniteRepeatable(
                animation = tween(durationMillis = 16000, easing = LinearEasing),
                repeatMode = RepeatMode.Reverse,
            ),
            label = "aurora-drift",
        )
        animatedDrift
    }

    Canvas(modifier = modifier) {
        if (size.width <= 0f || size.height <= 0f) return@Canvas
        val w = size.width
        val h = size.height

        drawRect(
            brush = Brush.linearGradient(
                colors = listOf(
                    SplashColors.Cream,
                    SplashColors.Peach,
                    SplashColors.Rose,
                    SplashColors.Lilac,
                ),
                start = Offset.Zero,
                end = Offset(w, h),
            ),
        )

        val cloudRadius = maxOf(w, h) * 0.70f
        fun cloud(center: Offset, color: Color, alpha: Float) {
            drawCircle(
                brush = Brush.radialGradient(
                    colors = listOf(color.copy(alpha = alpha), color.copy(alpha = 0f)),
                    center = center,
                    radius = cloudRadius,
                ),
                radius = cloudRadius,
                center = center,
            )
        }

        cloud(
            center = Offset(w * (0.16f + 0.12f * drift), h * (0.20f + 0.05f * drift)),
            color = SplashColors.GlowCream,
            alpha = 0.95f,
        )
        cloud(
            center = Offset(w * (0.84f - 0.10f * drift), h * (0.32f + 0.08f * drift)),
            color = SplashColors.GlowLilac,
            alpha = 0.58f,
        )
        cloud(
            center = Offset(w * (0.30f + 0.12f * drift), h * (0.78f - 0.05f * drift)),
            color = SplashColors.GlowPeach,
            alpha = 0.66f,
        )
        cloud(
            center = Offset(w * (0.90f - 0.08f * drift), h * (0.88f - 0.04f * drift)),
            color = SplashColors.GlowRose,
            alpha = 0.45f,
        )
    }
}

/**
 * Fixed warm palette for the decorative launch surface only. miuix 0.9.4 has no tokens for a
 * peach/lilac aurora, so these are the documented color exception; normal screens still use
 * MiuixTheme.colorScheme exclusively.
 */
internal object SplashColors {
    val Cream = Color(0xFFFFF4EA)
    val Peach = Color(0xFFFFD6C4)
    val Rose = Color(0xFFF1BDD9)
    val Lilac = Color(0xFFD7C1F4)
    val GlowCream = Color(0xFFFFFBF5)
    val GlowPeach = Color(0xFFFFB69F)
    val GlowLilac = Color(0xFFC49BF2)
    val GlowRose = Color(0xFFF19BC2)
    val Ink = Color(0xFF352231)
    val BrandMarkSurface = Color(0xFFFFF2E7)
}
