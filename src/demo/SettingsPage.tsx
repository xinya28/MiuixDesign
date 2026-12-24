import React from 'react';
import {
  ArrowPreference,
  Card,
  ColorPicker,
  DropdownPreference,
  HorizontalDivider,
  InfoIcon,
  type MiuixColorMode,
  SmallTitle,
  SparklesIcon,
  SwitchPreference,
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
}

export interface SettingsPageProps {
  settings: DemoSettings;
  onUpdateSettings: (patch: Partial<DemoSettings>) => void;
  onReplayOnboarding: () => void;
  onOpenAbout: () => void;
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
  onOpenAbout,
}) => {
  const { colorMode, setColorMode, seedColor, setSeedColor } = useMiuixTheme();

  const colorModeIdx = Math.max(0, COLOR_MODES.findIndex((m) => m.mode === colorMode));
  const navModeIdx = Math.max(
    0,
    NAV_DISPLAY_MODES.findIndex((m) => m.value === settings.navDisplayMode),
  );

  return (
    <>
      <div style={{ padding: '0 12px' }}>
        <Card style={{ marginTop: 16, marginBottom: 12 }}>
          <DropdownPreference
            title="主题设置"
            summary={COLOR_MODES[colorModeIdx].label}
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
            title="显示导航栏"
            checked={settings.showNavigationBar}
            onCheckedChange={(v) => onUpdateSettings({ showNavigationBar: v })}
          />
          {settings.showNavigationBar && (
            <>
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <SwitchPreference
                title="悬浮导航栏"
                summary="使用玻璃背景与悬浮胶囊"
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

        <SmallTitle text="其他" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 16 }}>
          <ArrowPreference
            title="重新体验启动引导"
            summary="从 HyperCeiler 风格的流光欢迎页开始"
            startAction={<SparklesIcon size={20} color="var(--miuix-primary)" />}
            onClick={onReplayOnboarding}
          />
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <ArrowPreference
            title="关于 MiuixDesign"
            summary="参考 Miuix 官方演示与 HyperCeiler OOBE 的界面展示"
            startAction={<InfoIcon size={20} color="var(--miuix-primary)" />}
            onClick={onOpenAbout}
          />
        </Card>
      </div>

    </>
  );
};