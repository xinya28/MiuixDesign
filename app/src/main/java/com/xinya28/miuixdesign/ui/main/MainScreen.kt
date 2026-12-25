package com.xinya28.miuixdesign.ui.main

import androidx.annotation.StringRes
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.res.stringResource
import com.xinya28.miuixdesign.R
import com.xinya28.miuixdesign.ui.AppState
import top.yukonga.miuix.kmp.basic.NavigationBar
import top.yukonga.miuix.kmp.basic.NavigationBarItem
import top.yukonga.miuix.kmp.basic.Scaffold
import top.yukonga.miuix.kmp.basic.SnackbarHost
import top.yukonga.miuix.kmp.basic.SnackbarHostState
import top.yukonga.miuix.kmp.basic.TopAppBar
import top.yukonga.miuix.kmp.icon.MiuixIcons
import top.yukonga.miuix.kmp.icon.extended.GridView
import top.yukonga.miuix.kmp.icon.extended.Home
import top.yukonga.miuix.kmp.icon.extended.Info
import top.yukonga.miuix.kmp.icon.extended.Theme
import kotlinx.coroutines.launch

private data class MainPage(
    @StringRes val titleRes: Int,
    val stateKey: String,
    val icon: ImageVector,
)

@Composable
fun MainScreen(state: AppState, onReplayOnboarding: () -> Unit) {
    val pages = remember {
        listOf(
            MainPage(R.string.nav_showcase, "showcase", MiuixIcons.Home),
            MainPage(R.string.nav_icons, "icons", MiuixIcons.GridView),
            MainPage(R.string.nav_colors, "colors", MiuixIcons.Theme),
            MainPage(R.string.nav_about, "about", MiuixIcons.Info),
        )
    }
    var selectedPage by rememberSaveable { mutableIntStateOf(0) }
    val snackbarHostState = remember { SnackbarHostState() }
    val pageStateHolder = rememberSaveableStateHolder()
    val scope = rememberCoroutineScope()
    val page = pages[selectedPage]
    val title = stringResource(page.titleRes)

    Scaffold(
        topBar = {
            TopAppBar(title = title, largeTitle = title)
        },
        bottomBar = {
            NavigationBar {
                pages.forEachIndexed { index, item ->
                    NavigationBarItem(
                        selected = selectedPage == index,
                        onClick = { selectedPage = index },
                        icon = item.icon,
                        label = stringResource(item.titleRes),
                    )
                }
            }
        },
        snackbarHost = { SnackbarHost(state = snackbarHostState) },
    ) { innerPadding ->
        Box(modifier = Modifier.fillMaxSize().padding(innerPadding)) {
            // SaveableStateProvider keeps each tab's rememberSaveable state (selected showcase
            // category, demo values, grid scroll position) when another tab is selected.
            pageStateHolder.SaveableStateProvider(key = page.stateKey) {
                when (page.stateKey) {
                    "showcase" -> ShowcasePage(snackbarHostState = snackbarHostState)
                    "icons" -> IconGalleryPage()
                    "colors" -> ColorSettingsPage(state = state)
                    "about" -> AboutPage(
                        onReplayOnboarding = onReplayOnboarding,
                        onShowMessage = { message ->
                            scope.launch { snackbarHostState.showSnackbar(message) }
                        },
                    )
                }
            }
        }
    }
}
