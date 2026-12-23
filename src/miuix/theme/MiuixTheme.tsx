import React, { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import {
  type MiuixColors,
  type MiuixColorMode,
  resolveColorScheme,
  isDarkColorMode,
} from './colors';
import { type MiuixTextStyles, defaultTextStyles } from './textStyles';

export interface MiuixThemeContextValue {
  colorScheme: MiuixColors;
  textStyles: MiuixTextStyles;
  colorMode: MiuixColorMode;
  isDark: boolean;
  seedColor: string;
  setColorMode: (mode: MiuixColorMode) => void;
  setSeedColor: (hex: string) => void;
}

const MiuixThemeContext = createContext<MiuixThemeContextValue | null>(null);

export interface MiuixThemeProps {
  /** Controlled or initial color mode */
  colorMode?: MiuixColorMode;
  /** Controlled or initial Monet seed color */
  seedColor?: string;
  /** Optional custom color scheme override */
  colors?: MiuixColors;
  /** Optional custom text styles override */
  textStyles?: MiuixTextStyles;
  /** Optional callback when colorMode changes */
  onColorModeChange?: (mode: MiuixColorMode) => void;
  /** Optional callback when seedColor changes */
  onSeedColorChange?: (hex: string) => void;
  /** Apply CSS variables to :root document element as well */
  applyToRoot?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

function toKebab(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

export function buildThemeCssVars(
  colors: MiuixColors,
  isDark: boolean,
): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(colors)) {
    vars[`--miuix-${toKebab(k)}`] = v;
  }
  vars['--miuix-is-dark'] = isDark ? '1' : '0';
  vars['--miuix-press-overlay'] = isDark ? 'rgba(255, 255, 255, 0.10)' : 'rgba(0, 0, 0, 0.078)';
  vars['--miuix-glass-bg'] = isDark ? 'rgba(36, 36, 40, 0.76)' : 'rgba(255, 255, 255, 0.78)';
  vars['--miuix-glass-border'] = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.90)';
  vars['--miuix-glass-inner-border'] = isDark
    ? 'rgba(255, 255, 255, 0.06)'
    : 'rgba(255, 255, 255, 0.35)';
  vars['--miuix-glass-shadow'] = isDark
    ? '0 4px 16px rgba(0, 0, 0, 0.45)'
    : '0 2px 10px rgba(0, 0, 0, 0.075)';
  vars['--miuix-nav-indicator'] = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.06)';
  vars['--miuix-nav-indicator-pressed'] = isDark
    ? 'rgba(255, 255, 255, 0.22)'
    : 'rgba(0, 0, 0, 0.15)';
  return vars;
}

export const MiuixTheme: React.FC<MiuixThemeProps> = ({
  colorMode: controlledMode,
  seedColor: controlledSeed,
  colors: customColors,
  textStyles: customTextStyles,
  onColorModeChange,
  onSeedColorChange,
  applyToRoot = true,
  className,
  style,
  children,
}) => {
  const [internalMode, setInternalMode] = useState<MiuixColorMode>(controlledMode ?? 'light');
  const [internalSeed, setInternalSeed] = useState<string>(controlledSeed ?? '#3482FF');

  const colorMode = controlledMode ?? internalMode;
  const seedColor = controlledSeed ?? internalSeed;
  const isDark = isDarkColorMode(colorMode);

  const setColorMode = useCallback(
    (mode: MiuixColorMode) => {
      setInternalMode(mode);
      onColorModeChange?.(mode);
    },
    [onColorModeChange],
  );

  const setSeedColor = useCallback(
    (hex: string) => {
      setInternalSeed(hex);
      onSeedColorChange?.(hex);
    },
    [onSeedColorChange],
  );

  const colorScheme = useMemo(
    () => customColors ?? resolveColorScheme(colorMode, seedColor),
    [customColors, colorMode, seedColor],
  );

  const textStyles = useMemo(
    () => customTextStyles ?? defaultTextStyles(),
    [customTextStyles],
  );

  const cssVars = useMemo(() => buildThemeCssVars(colorScheme, isDark), [colorScheme, isDark]);

  useEffect(() => {
    if (!applyToRoot || typeof document === 'undefined') return;
    const root = document.documentElement;
    for (const [k, v] of Object.entries(cssVars)) {
      root.style.setProperty(k, v);
    }
    root.style.colorScheme = isDark ? 'dark' : 'light';
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', colorScheme.surface);
    }
  }, [applyToRoot, cssVars, isDark, colorScheme.surface]);

  const value = useMemo<MiuixThemeContextValue>(
    () => ({
      colorScheme,
      textStyles,
      colorMode,
      isDark,
      seedColor,
      setColorMode,
      setSeedColor,
    }),
    [colorScheme, textStyles, colorMode, isDark, seedColor, setColorMode, setSeedColor],
  );

  return (
    <MiuixThemeContext.Provider value={value}>
      <div
        className={`miuix-theme-root ${isDark ? 'miuix-dark' : 'miuix-light'}${className ? ` ${className}` : ''}`}
        data-miuix-theme={isDark ? 'dark' : 'light'}
        style={{ ...(cssVars as React.CSSProperties), ...style }}
      >
        {children}
      </div>
    </MiuixThemeContext.Provider>
  );
};

export function useMiuixTheme(): MiuixThemeContextValue {
  const ctx = useContext(MiuixThemeContext);
  if (!ctx) {
    throw new Error('useMiuixTheme must be used within a <MiuixTheme> provider');
  }
  return ctx;
}
