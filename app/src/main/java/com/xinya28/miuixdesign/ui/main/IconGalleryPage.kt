package com.xinya28.miuixdesign.ui.main

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.xinya28.miuixdesign.R
import top.yukonga.miuix.kmp.basic.Card
import top.yukonga.miuix.kmp.basic.Icon
import top.yukonga.miuix.kmp.basic.Text
import top.yukonga.miuix.kmp.icon.MiuixIcons
import top.yukonga.miuix.kmp.icon.basic.ArrowRight
import top.yukonga.miuix.kmp.icon.basic.ArrowUpDown
import top.yukonga.miuix.kmp.icon.basic.Check
import top.yukonga.miuix.kmp.icon.basic.SearchCleanup
import top.yukonga.miuix.kmp.icon.extended.Add
import top.yukonga.miuix.kmp.icon.extended.Copy
import top.yukonga.miuix.kmp.icon.extended.Delete
import top.yukonga.miuix.kmp.icon.extended.Download
import top.yukonga.miuix.kmp.icon.extended.Edit
import top.yukonga.miuix.kmp.icon.extended.Email
import top.yukonga.miuix.kmp.icon.extended.Favorites
import top.yukonga.miuix.kmp.icon.extended.File
import top.yukonga.miuix.kmp.icon.extended.Folder
import top.yukonga.miuix.kmp.icon.extended.GridView
import top.yukonga.miuix.kmp.icon.extended.Help
import top.yukonga.miuix.kmp.icon.extended.Home
import top.yukonga.miuix.kmp.icon.extended.Image
import top.yukonga.miuix.kmp.icon.extended.Info
import top.yukonga.miuix.kmp.icon.extended.Link
import top.yukonga.miuix.kmp.icon.extended.Location
import top.yukonga.miuix.kmp.icon.extended.Lock
import top.yukonga.miuix.kmp.icon.extended.Music
import top.yukonga.miuix.kmp.icon.extended.Ok
import top.yukonga.miuix.kmp.icon.extended.Photos
import top.yukonga.miuix.kmp.icon.extended.Refresh
import top.yukonga.miuix.kmp.icon.extended.Settings
import top.yukonga.miuix.kmp.icon.extended.Share
import top.yukonga.miuix.kmp.icon.extended.Theme
import top.yukonga.miuix.kmp.icon.extended.Timer
import top.yukonga.miuix.kmp.icon.extended.Unlock
import top.yukonga.miuix.kmp.icon.extended.Update
import top.yukonga.miuix.kmp.icon.extended.UploadCloud
import top.yukonga.miuix.kmp.theme.MiuixTheme

private data class ShowcaseIcon(val name: String, val imageVector: ImageVector)

/** Names and imports are checked against the 0.9.4 miuix-ui / miuix-icons sources. */
private val showcaseIcons = listOf(
    ShowcaseIcon("ArrowRight", MiuixIcons.Basic.ArrowRight),
    ShowcaseIcon("ArrowUpDown", MiuixIcons.Basic.ArrowUpDown),
    ShowcaseIcon("Check", MiuixIcons.Basic.Check),
    ShowcaseIcon("SearchCleanup", MiuixIcons.Basic.SearchCleanup),
    ShowcaseIcon("Home", MiuixIcons.Home),
    ShowcaseIcon("GridView", MiuixIcons.GridView),
    ShowcaseIcon("Settings", MiuixIcons.Settings),
    ShowcaseIcon("Info", MiuixIcons.Info),
    ShowcaseIcon("Theme", MiuixIcons.Theme),
    ShowcaseIcon("Favorites", MiuixIcons.Favorites),
    ShowcaseIcon("Share", MiuixIcons.Share),
    ShowcaseIcon("Email", MiuixIcons.Email),
    ShowcaseIcon("Link", MiuixIcons.Link),
    ShowcaseIcon("File", MiuixIcons.File),
    ShowcaseIcon("Folder", MiuixIcons.Folder),
    ShowcaseIcon("Download", MiuixIcons.Download),
    ShowcaseIcon("UploadCloud", MiuixIcons.UploadCloud),
    ShowcaseIcon("Refresh", MiuixIcons.Refresh),
    ShowcaseIcon("Update", MiuixIcons.Update),
    ShowcaseIcon("Delete", MiuixIcons.Delete),
    ShowcaseIcon("Edit", MiuixIcons.Edit),
    ShowcaseIcon("Copy", MiuixIcons.Copy),
    ShowcaseIcon("Add", MiuixIcons.Add),
    ShowcaseIcon("Ok", MiuixIcons.Ok),
    ShowcaseIcon("Help", MiuixIcons.Help),
    ShowcaseIcon("Lock", MiuixIcons.Lock),
    ShowcaseIcon("Unlock", MiuixIcons.Unlock),
    ShowcaseIcon("Location", MiuixIcons.Location),
    ShowcaseIcon("Image", MiuixIcons.Image),
    ShowcaseIcon("Music", MiuixIcons.Music),
    ShowcaseIcon("Photos", MiuixIcons.Photos),
    ShowcaseIcon("Timer", MiuixIcons.Timer),
)

@Composable
internal fun IconGalleryPage() {
    Column(modifier = Modifier.fillMaxSize().padding(horizontal = 16.dp)) {
        Text(
            text = stringResource(R.string.icons_page_summary),
            style = MiuixTheme.textStyles.body2,
            color = MiuixTheme.colorScheme.onBackgroundVariant,
            modifier = Modifier.padding(top = 8.dp, bottom = 12.dp),
        )
        // miuix 无对应组件：图标网格使用 Foundation LazyVerticalGrid 布局；格子内容仍为 Miuix Card/Icon/Text。
        LazyVerticalGrid(
            columns = GridCells.Adaptive(minSize = 88.dp),
            modifier = Modifier.weight(1f).fillMaxWidth(),
            contentPadding = PaddingValues(bottom = 24.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            items(items = showcaseIcons, key = { it.name }) { icon ->
                IconTile(icon = icon)
            }
        }
    }
}

@Composable
private fun IconTile(icon: ShowcaseIcon) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        insideMargin = PaddingValues(horizontal = 6.dp, vertical = 12.dp),
    ) {
        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Icon(
                imageVector = icon.imageVector,
                contentDescription = icon.name,
                tint = MiuixTheme.colorScheme.onBackground,
                modifier = Modifier.size(28.dp),
            )
            Spacer(Modifier.height(8.dp))
            Text(
                text = icon.name,
                style = MiuixTheme.textStyles.footnote2,
                color = MiuixTheme.colorScheme.onBackgroundVariant,
                textAlign = TextAlign.Center,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
        }
    }
}
