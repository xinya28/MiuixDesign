import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  EditIcon,
  FloatingActionButton,
  FloatingToolbar,
  HomeIcon,
  IconButton,
  ImageIcon,
  MiuixTheme,
  NavigationBar,
  type MiuixColorMode,
  type NavigationBarItemData,
  PaletteIcon,
  PlusIcon,
  Scaffold,
  SettingsIcon,
  ShareIcon,
  SnackbarProvider,
  SparklesIcon,
  TextStyleIcon,
  TopAppBar,
  TrashIcon,
  TuneIcon,
  useSnackbar,
} from '../miuix';
import { HomePage, HomeTopBarActions } from './HomePage';
import { IconPage } from './IconPage';
import { ColorPage } from './ColorPage';
import { TextStylePage } from './TextStylePage';
import { type DemoSettings, SettingsPage } from './SettingsPage';
import { Onboarding } from './Onboarding';
import { AboutPage } from './AboutPage';
import './demo.css';

function useWideLayout(): boolean {
  const read = () =>
    typeof window !== 'undefined' &&
    (window.innerWidth >= 840 ||
      (window.innerWidth >= 600 && window.innerHeight / window.innerWidth < 1.2));
  const [wide, setWide] = useState(read);
  useEffect(() => {
    const onChange = () => setWide(read());
    window.addEventListener('resize', onChange);
    window.addEventListener('orientationchange', onChange);
    return () => {
      window.removeEventListener('resize', onChange);
      window.removeEventListener('orientationchange', onChange);
    };
  }, []);
  return wide;
}

type NavItem = { id: string; label: string; icon: React.ReactNode };

const Sidebar: React.FC<{
  items: { id: string; label: string; icon: React.ReactNode }[];
  selected: number;
  onSelect: (index: number) => void;
  onAnchor: (id: string) => void;
}> = ({ items, selected, onSelect, onAnchor }) => (
  <aside className="demo-sidebar" aria-label="侧边导航栏">
    <div className="demo-sidebar-brand" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4.5" /><path d="M7 7h6" strokeWidth="2.4" strokeLinecap="round" /></svg>
    </div>
    <nav className="demo-sidebar-nav" aria-label="主导航">
      {items.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          className={`demo-sidebar-item${selected === idx ? ' is-selected' : ''}`}
          aria-current={selected === idx ? 'page' : undefined}
          onClick={() => onSelect(idx)}
          title={item.label}
        >
          <span className="demo-sidebar-icon">{item.icon}</span>
          <span className="demo-sidebar-label">{item.label}</span>
        </button>
      ))}
    </nav>
    <div className="demo-sidebar-divider" role="separator" />
    <nav className="demo-sidebar-extra" aria-label="扩展页面">
      <button type="button" className="demo-sidebar-item" onClick={() => onAnchor('home-preferences')} title="偏好设置">
        <span className="demo-sidebar-icon"><TuneIcon size={24} /></span>
        <span className="demo-sidebar-label">偏好设置</span>
      </button>
      <button type="button" className="demo-sidebar-item" onClick={() => onAnchor('home-glass')} title="玻璃">
        <span className="demo-sidebar-icon"><SparklesIcon size={24} /></span>
        <span className="demo-sidebar-label">玻璃</span>
      </button>
    </nav>
  </aside>
);

const DemoShell: React.FC<{ onReplayOnboarding: () => void }> = ({ onReplayOnboarding }) => {
  const isWide = useWideLayout();
  const { showSnackbar } = useSnackbar();
  const [tab, setTab] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [settings, setSettings] = useState<DemoSettings>({
    showTopAppBar: true,
    showNavigationBar: true,
    useFloatingNavigationBar: true,
    showNavigationBadge: false,
    navDisplayMode: 'iconAndText',
    showFloatingToolbar: false,
    showFloatingActionButton: false,
  });

  const updateSettings = (patch: Partial<DemoSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const navItems = useMemo<NavigationBarItemData[]>(
    () => [
      { id: 'home', label: '首页', icon: <HomeIcon size={22} /> },
      { id: 'icon', label: '图标', icon: <ImageIcon size={22} /> },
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
      setAboutOpen(false);
      window.setTimeout(() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' }), 0);
      return;
    }
    setAboutOpen(false);
    setTab(nextIdx);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };

  const jumpToSection = (id: string) => {
    setAboutOpen(false);
    if (tab !== 0) setTab(0);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, tab === 0 ? 0 : 140);
  };

  const renderTopBar = (currentScrollTop: number, currentOverscrollY: number) => {
    if (!settings.showTopAppBar) return null;
    const common = { small: isWide, scrollTop: currentScrollTop, overscrollY: currentOverscrollY };
    switch (tab) {
      case 0:
        return (
          <TopAppBar
            {...common}
            title="首页"
            actions={<HomeTopBarActions floating={currentScrollTop > 4} />}
          />
        );
      case 1:
        return <TopAppBar {...common} title="图标" />;
      case 2:
        return <TopAppBar {...common} title="颜色" />;
      case 3:
        return <TopAppBar {...common} title="文字样式" />;
      case 4:
      default:
        return <TopAppBar {...common} title="设置" subtitle="v0.1.0 (1)" />;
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
        return (
          <SettingsPage
            settings={settings}
            onUpdateSettings={updateSettings}
            onReplayOnboarding={onReplayOnboarding}
            onOpenAbout={() => setAboutOpen(true)}
          />
        );
    }
  };

  return (
    <div className={`demo-shell${isWide ? ' is-wide' : ''}`}>
      {isWide && settings.showNavigationBar && (
        <Sidebar
          items={navItems.map((item) => ({ id: item.id, label: item.label, icon: item.icon }))}
          selected={tab}
          onSelect={handleTabSelect}
          onAnchor={jumpToSection}
        />
      )}
      <div className="demo-main">
        <div className="demo-screen-body">
          {aboutOpen ? (
            <AboutPage onBack={() => setAboutOpen(false)} />
          ) : (
          <Scaffold
            className="demo-scaffold"
            scrollRef={scrollRef}
            floatingBottomBar={settings.useFloatingNavigationBar}
            bottomBar={
              !isWide && settings.showNavigationBar ? (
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
                  <IconButton size={36} aria-label="编辑" onClick={() => showSnackbar('已点击编辑')}>
                    <EditIcon size={20} />
                  </IconButton>
                  <IconButton size={36} aria-label="分享" onClick={() => showSnackbar('已点击分享')}>
                    <ShareIcon size={20} />
                  </IconButton>
                  <IconButton size={36} aria-label="删除" onClick={() => showSnackbar('已点击删除')}>
                    <TrashIcon size={20} />
                  </IconButton>
                </FloatingToolbar>
              ) : undefined
            }
            topBarHeight={isWide ? (tab === 4 ? 64 : 52) : tab === 4 ? 116 : 98}
            topBar={(st, oy) => renderTopBar(st, oy)}
          >
            {renderPage()}
          </Scaffold>
          )}
        </div>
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
  } catch {
    /* localStorage can be unavailable in private contexts */
  }
  return 'light';
}

const AppContent: React.FC = () => {
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(ONBOARDED_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const completeOnboarding = () => {
    try {
      window.localStorage.setItem(ONBOARDED_KEY, '1');
    } catch {
      /* ignore */
    }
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
        try {
          window.localStorage.setItem(COLOR_MODE_KEY, mode);
        } catch {
          /* ignore */
        }
      }}
    >
      <AppContent />
    </MiuixTheme>
  );
};

export default App;