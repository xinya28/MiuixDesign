import React, { useMemo, useRef, useState } from 'react';
import {
  DesktopIcon,
  EditIcon,
  FloatingActionButton,
  FloatingToolbar,
  HomeIcon,
  IconButton,
  ImageIcon,
  MiuixTheme,
  MoonIcon,
  NavigationBar,
  type MiuixColorMode,
  type NavigationBarItemData,
  PaletteIcon,
  PhoneIcon,
  PlusIcon,
  Scaffold,
  SettingsIcon,
  ShareIcon,
  SnackbarProvider,
  SparklesIcon,
  SunIcon,
  TextStyleIcon,
  TopAppBar,
  TrashIcon,
  useMiuixTheme,
  useSnackbar,
} from '../miuix';
import { HomePage, HomeTopBarActions } from './HomePage';
import { IconPage } from './IconPage';
import { ColorPage } from './ColorPage';
import { TextStylePage } from './TextStylePage';
import { type DemoSettings, SettingsPage } from './SettingsPage';
import { Onboarding } from './Onboarding';
import './demo.css';

const AndroidStatusBar: React.FC = () => (
  <div className="demo-status-bar" aria-label="Android 状态栏">
    <span>23:31</span>
    <div className="demo-status-right" aria-hidden="true">
      <span className="demo-speed">
        17.0
        <br />
        KB/s
      </span>
      <span className="demo-network">5G</span>
      <svg width="16" height="13" viewBox="0 0 20 16" fill="currentColor">
        <rect x="1" y="10" width="3" height="5" rx="1" />
        <rect x="6" y="7" width="3" height="8" rx="1" />
        <rect x="11" y="4" width="3" height="11" rx="1" />
        <rect x="16" y="1" width="3" height="14" rx="1" />
      </svg>
      <svg
        width="15"
        height="13"
        viewBox="0 0 20 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M1 5.5a14 14 0 0 1 18 0M4 9a9.5 9.5 0 0 1 12 0M7 12a5 5 0 0 1 6 0" />
        <circle cx="10" cy="14" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span className="demo-battery">99</span>
    </div>
  </div>
);

const DemoShell: React.FC<{ onReplayOnboarding: () => void }> = ({ onReplayOnboarding }) => {
  const { isDark, setColorMode } = useMiuixTheme();
  const { showSnackbar } = useSnackbar();
  const [tab, setTab] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [settings, setSettings] = useState<DemoSettings>({
    showTopAppBar: true,
    showNavigationBar: true,
    useFloatingNavigationBar: true,
    showNavigationBadge: true,
    navDisplayMode: 'iconAndText',
    showFloatingToolbar: false,
    showFloatingActionButton: false,
    phoneFrameMode: true,
    showStatusBar: true,
  });

  const updateSettings = (patch: Partial<DemoSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const navItems = useMemo<NavigationBarItemData[]>(
    () => [
      { id: 'home', label: '首页', icon: <HomeIcon size={22} /> },
      {
        id: 'icon',
        label: '图标',
        icon: <ImageIcon size={22} />,
        badge: settings.showNavigationBadge ? true : undefined,
      },
      { id: 'color', label: '颜色', icon: <PaletteIcon size={22} /> },
      { id: 'text', label: '文字样式', icon: <TextStyleIcon size={22} /> },
      {
        id: 'settings',
        label: '设置',
        icon: <SettingsIcon size={22} />,
        badge: settings.showNavigationBadge ? 3 : undefined,
      },
    ],
    [settings.showNavigationBadge],
  );

  const handleTabSelect = (nextIdx: number) => {
    if (nextIdx === tab) {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTab(nextIdx);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };

  const renderTopBar = (currentScrollTop: number, currentOverscrollY: number) => {
    if (!settings.showTopAppBar) return null;
    switch (tab) {
      case 0:
        return (
          <TopAppBar
            title="首页"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
            actions={<HomeTopBarActions floating={currentScrollTop > 4} />}
          />
        );
      case 1:
        return (
          <TopAppBar
            title="图标"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
      case 2:
        return (
          <TopAppBar
            title="颜色"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
      case 3:
        return (
          <TopAppBar
            title="文字样式"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
      case 4:
      default:
        return (
          <TopAppBar
            title="设置"
            subtitle="MiuixDesign v0.1.0"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
    }
  };

  const renderPage = () => {
    switch (tab) {
      case 0:
        return <HomePage />;
      case 1:
        return <IconPage />;
      case 2:
        return <ColorPage />;
      case 3:
        return <TextStylePage />;
      case 4:
      default:
        return <SettingsPage settings={settings} onUpdateSettings={updateSettings} onReplayOnboarding={onReplayOnboarding} />;
    }
  };

  return (
    <div className={`demo-stage ${settings.phoneFrameMode ? 'is-phone' : 'is-full'}`}>
      {/* Quick desktop controls */}
      <div className="demo-quick-controls">
        <button
          type="button"
          className="demo-pill-btn"
          onClick={() => setColorMode(isDark ? 'light' : 'dark')}
          title="切换深色 / 浅色模式"
        >
          {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          <span>{isDark ? '浅色' : '深色'}</span>
        </button>
        <button
          type="button"
          className="demo-pill-btn"
          onClick={() => updateSettings({ phoneFrameMode: !settings.phoneFrameMode })}
          title="切换手机画框 / 全屏"
        >
          {settings.phoneFrameMode ? <DesktopIcon size={16} /> : <PhoneIcon size={16} />}
          <span>{settings.phoneFrameMode ? '全屏' : '手机'}</span>
        </button>
        <button
          type="button"
          className="demo-pill-btn"
          onClick={onReplayOnboarding}
          title="重播开屏动画与 OOBE 流程"
        >
          <SparklesIcon size={16} />
          <span>重播引导</span>
        </button>
      </div>

      <div className={`demo-device ${settings.phoneFrameMode ? 'is-phone' : 'is-full'}`}>
        {settings.phoneFrameMode && settings.showStatusBar && <AndroidStatusBar />}

        <div className="demo-screen-body">
          <Scaffold
            scrollRef={scrollRef}
            floatingBottomBar={settings.useFloatingNavigationBar}
            bottomBar={
              settings.showNavigationBar ? (
                <NavigationBar
                  items={navItems}
                  selectedIndex={tab}
                  onSelect={handleTabSelect}
                  floating={settings.useFloatingNavigationBar}
                  displayMode={settings.navDisplayMode}
                />
              ) : undefined
            }
            floatingActionButton={
              settings.showFloatingActionButton ? (
                <FloatingActionButton
                  aria-label="创建"
                  onClick={() => showSnackbar('已点击悬浮操作按钮')}
                >
                  <PlusIcon size={24} />
                </FloatingActionButton>
              ) : undefined
            }
            floatingToolbar={
              settings.showFloatingToolbar ? (
                <FloatingToolbar>
                  <IconButton
                    size={36}
                    aria-label="编辑"
                    onClick={() => showSnackbar('已点击编辑')}
                  >
                    <EditIcon size={20} />
                  </IconButton>
                  <IconButton
                    size={36}
                    aria-label="分享"
                    onClick={() => showSnackbar('已点击分享')}
                  >
                    <ShareIcon size={20} />
                  </IconButton>
                  <IconButton
                    size={36}
                    aria-label="删除"
                    onClick={() => showSnackbar('已点击删除')}
                  >
                    <TrashIcon size={20} />
                  </IconButton>
                </FloatingToolbar>
              ) : undefined
            }
            topBarHeight={tab === 4 ? 116 : 98}
            topBar={(st, oy) => renderTopBar(st, oy)}
          >
            {renderPage()}
          </Scaffold>
        </div>

        {settings.phoneFrameMode && <div className="demo-gesture-pill" aria-hidden="true" />}
      </div>
    </div>
  );
};

const COLOR_MODE_KEY = 'miuixdesign:color-mode';
const ONBOARDED_KEY = 'miuixdesign:onboarded';
const COLOR_MODES: MiuixColorMode[] = ['light', 'dark', 'monetLight', 'monetDark'];

function readStoredColorMode(): MiuixColorMode {
  try {
    const stored = window.localStorage.getItem(COLOR_MODE_KEY) as MiuixColorMode | null;
    if (stored && COLOR_MODES.includes(stored)) return stored;
  } catch { /* localStorage can be unavailable in private contexts */ }
  return 'light';
}

const AppContent: React.FC = () => {
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try { return window.localStorage.getItem(ONBOARDED_KEY) !== '1'; } catch { return true; }
  });
  const completeOnboarding = () => {
    try { window.localStorage.setItem(ONBOARDED_KEY, '1'); } catch { /* ignore */ }
    setShowOnboarding(false);
  };
  if (showOnboarding) return <Onboarding onComplete={completeOnboarding} />;
  return (
    <SnackbarProvider>
      <DemoShell onReplayOnboarding={() => setShowOnboarding(true)} />
    </SnackbarProvider>
  );
};

export const App: React.FC = () => {
  const [colorMode, setColorMode] = useState<MiuixColorMode>(readStoredColorMode);
  return (
    <MiuixTheme
      colorMode={colorMode}
      onColorModeChange={(mode) => {
        setColorMode(mode);
        try { window.localStorage.setItem(COLOR_MODE_KEY, mode); } catch { /* ignore */ }
      }}
    >
      <AppContent />
    </MiuixTheme>
  );
};

export default App;
