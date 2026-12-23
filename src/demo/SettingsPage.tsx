import React, { useState } from 'react';
import {
  ArrowPreference,
  Button,
  Card,
  ColorPicker,
  DropdownPreference,
  HorizontalDivider,
  InfoIcon,
  type MiuixColorMode,
  OverlayDialog,
  SmallTitle,
  SparklesIcon,
  SwitchPreference,
  TopAppBar,
  useMiuixTheme,
} from '../miuix';

export interface DemoSettings {
  showTopAppBar: boolean;
  showNavigationBar: boolean;
  useFloatingNavigationBar: boolean;
  showNavigationBadge: boolean;
  navDisplayMode: 'iconAndText' | 'iconOnly' | 'iconWithSelectedLabel';
  showFloatingToolbar: boolean;
  showFloatingActionButton: boolean;
  phoneFrameMode: boolean;
  showStatusBar: boolean;
}

export interface SettingsPageProps {
  settings: DemoSettings;
  onUpdateSettings: (patch: Partial<DemoSettings>) => void;
  onReplayOnboarding: () => void;
}

const COLOR_MODES: { mode: MiuixColorMode; label: string }[] = [
  { mode: 'light', label: '浅色' },
  { mode: 'dark', label: '深色' },
  { mode: 'monetLight', label: '莫奈浅色' },
  { mode: 'monetDark', label: '莫奈深色' },
];

const NAV_DISPLAY_MODES: { value: DemoSettings['navDisplayMode']; label: string }[] = [
  { value: 'iconAndText', label: '图标和文字' },
  { value: 'iconOnly', label: '仅图标' },
  { value: 'iconWithSelectedLabel', label: '图标与选中项文字' },
];

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onUpdateSettings,
  onReplayOnboarding,
}) => {
  const { colorMode, setColorMode, seedColor, setSeedColor } = useMiuixTheme();
  const [aboutOpen, setAboutOpen] = useState(false);

  const colorModeIdx = Math.max(
    0,
    COLOR_MODES.findIndex((m) => m.mode === colorMode),
  );
  const navModeIdx = Math.max(
    0,
    NAV_DISPLAY_MODES.findIndex((m) => m.value === settings.navDisplayMode),
  );

  return (
    <>
      <div style={{ padding: '0 12px' }}>
        <SmallTitle text="主题" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 12 }}>
          <DropdownPreference
            title="颜色模式"
            summary="在浅色、深色与莫奈动态色板之间切换"
            items={COLOR_MODES.map((m) => m.label)}
            selectedIndex={colorModeIdx}
            onSelectedIndexChange={(idx) => setColorMode(COLOR_MODES[idx].mode)}
          />
          {(colorMode === 'monetLight' || colorMode === 'monetDark') && (
            <>
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <div style={{ padding: 16 }}>
                <ColorPicker color={seedColor} onColorChange={setSeedColor} />
              </div>
            </>
          )}
        </Card>

        <SmallTitle text="布局" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 12 }}>
          <SwitchPreference
            title="显示顶部应用栏"
            checked={settings.showTopAppBar}
            onCheckedChange={(v) => onUpdateSettings({ showTopAppBar: v })}
          />
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <SwitchPreference
            title="显示底部导航栏"
            checked={settings.showNavigationBar}
            onCheckedChange={(v) => onUpdateSettings({ showNavigationBar: v })}
          />
          {settings.showNavigationBar && (
            <>
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <SwitchPreference
                title="启用悬浮导航栏"
                summary="HyperOS 半透明玻璃胶囊"
                checked={settings.useFloatingNavigationBar}
                onCheckedChange={(v) => onUpdateSettings({ useFloatingNavigationBar: v })}
              />
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <SwitchPreference
                title="显示导航角标"
                checked={settings.showNavigationBadge}
                onCheckedChange={(v) => onUpdateSettings({ showNavigationBadge: v })}
              />
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <DropdownPreference
                title="导航栏显示方式"
                items={NAV_DISPLAY_MODES.map((m) => m.label)}
                selectedIndex={navModeIdx}
                onSelectedIndexChange={(idx) =>
                  onUpdateSettings({ navDisplayMode: NAV_DISPLAY_MODES[idx].value })
                }
              />
            </>
          )}
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <SwitchPreference
            title="显示悬浮工具栏"
            checked={settings.showFloatingToolbar}
            onCheckedChange={(v) => onUpdateSettings({ showFloatingToolbar: v })}
          />
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <SwitchPreference
            title="显示悬浮操作按钮"
            checked={settings.showFloatingActionButton}
            onCheckedChange={(v) => onUpdateSettings({ showFloatingActionButton: v })}
          />
        </Card>

        <SmallTitle text="预览画框" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 12 }}>
          <SwitchPreference
            title="手机画框模式"
            summary="在桌面上显示移动端视口外框"
            checked={settings.phoneFrameMode}
            onCheckedChange={(v) => onUpdateSettings({ phoneFrameMode: v })}
          />
          {settings.phoneFrameMode && (
            <>
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <SwitchPreference
                title="显示 Android 状态栏"
                checked={settings.showStatusBar}
                onCheckedChange={(v) => onUpdateSettings({ showStatusBar: v })}
              />
            </>
          )}
        </Card>

        <SmallTitle text="其他" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 16 }}>
          <ArrowPreference
            title="重新体验开屏引导"
            summary="重播开屏动画，并再次走完 OOBE 流程"
            startAction={<SparklesIcon size={20} color="var(--miuix-primary)" />}
            onClick={onReplayOnboarding}
          />
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <ArrowPreference
            title="关于 MiuixDesign"
            summary="基于 compose-miuix-ui/miuix 与 miuix-react 的 Web 展示"
            startAction={<InfoIcon size={20} color="var(--miuix-primary)" />}
            onClick={() => setAboutOpen(true)}
          />
        </Card>
      </div>

      <OverlayDialog
        open={aboutOpen}
        onDismiss={() => setAboutOpen(false)}
        title="MiuixDesign"
        summary="基于 FireGuo1145/miuix-react 与 compose-miuix-ui/miuix 的界面展示，新增中文文案与 OOBE 开屏引导。"
        actions={
          <Button variant="primary" fullWidth onClick={() => setAboutOpen(false)}>
            关闭
          </Button>
        }
      />
    </>
  );
};
