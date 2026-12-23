import React, { useMemo } from 'react';
import {
  Card,
  darkColorScheme,
  getRelativeLuminance,
  lightColorScheme,
  type MiuixColors,
  monetDarkColorScheme,
  monetLightColorScheme,
  SmallTitle,
  TopAppBar,
  useMiuixTheme,
  useSnackbar,
} from '../miuix';

export interface ColorPageProps {
  scrollTop: number;
  overscrollY?: number;
  showTopAppBar: boolean;
}

const COLOR_KEYS: (keyof MiuixColors)[] = [
  'primary',
  'onPrimary',
  'primaryVariant',
  'onPrimaryVariant',
  'error',
  'onError',
  'errorContainer',
  'onErrorContainer',
  'disabledPrimary',
  'disabledOnPrimary',
  'disabledPrimaryButton',
  'disabledOnPrimaryButton',
  'disabledPrimarySlider',
  'primaryContainer',
  'onPrimaryContainer',
  'secondary',
  'onSecondary',
  'secondaryVariant',
  'onSecondaryVariant',
  'disabledSecondary',
  'disabledOnSecondary',
  'secondaryContainer',
  'onSecondaryContainer',
  'tertiaryContainer',
  'onTertiaryContainer',
  'background',
  'onBackground',
  'onBackgroundVariant',
  'surface',
  'onSurface',
  'surfaceVariant',
  'onSurfaceSecondary',
  'onSurfaceVariantSummary',
  'onSurfaceVariantActions',
  'disabledOnSurface',
  'surfaceContainer',
  'onSurfaceContainer',
  'onSurfaceContainerVariant',
  'surfaceContainerHigh',
  'onSurfaceContainerHigh',
  'surfaceContainerHighest',
  'onSurfaceContainerHighest',
  'outline',
  'dividerLine',
  'windowDimming',
  'sliderKeyPoint',
  'sliderKeyPointForeground',
  'sliderBackground',
];

function formatTokenName(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .replace(/^./, (c) => c.toUpperCase());
}

function getPartnerTextColor(colors: MiuixColors, key: keyof MiuixColors): string {
  const partner = key.startsWith('on')
    ? key.slice(2).replace(/^./, (c) => c.toLowerCase())
    : `on${key.replace(/^./, (c) => c.toUpperCase())}`;

  if (partner in colors) {
    return colors[partner as keyof MiuixColors];
  }
  const lum = getRelativeLuminance(colors[key]);
  return lum > 0.5 ? '#000000' : '#FFFFFF';
}

interface PaletteSectionProps {
  title: string;
  colors: MiuixColors;
  onCopy: (text: string) => void;
}

const PaletteSection: React.FC<PaletteSectionProps> = ({ title, colors, onCopy }) => (
  <>
    <SmallTitle text={title} style={{ paddingLeft: 16 }} />
    <Card color={colors.surfaceContainer} insidePadding={14} style={{ marginBottom: 14 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 12,
        }}
      >
        {COLOR_KEYS.map((key) => {
          const bg = colors[key];
          const fg = getPartnerTextColor(colors, key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => onCopy(`${key}: ${bg}`)}
              style={{
                height: 82,
                borderRadius: 12,
                backgroundColor: bg,
                border: `1px solid ${fg}`,
                color: fg,
                padding: '8px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 600, lineHeight: '15px' }}>
                {formatTokenName(key)}
              </span>
              <span style={{ fontSize: 10, opacity: 0.78, fontFamily: 'monospace' }}>{bg}</span>
            </button>
          );
        })}
      </div>
    </Card>
  </>
);

export const ColorPage: React.FC = () => {
  const { colorScheme, seedColor } = useMiuixTheme();
  const { showSnackbar } = useSnackbar();

  const lightColors = useMemo(() => lightColorScheme(), []);
  const darkColors = useMemo(() => darkColorScheme(), []);
  const dynLight = useMemo(() => monetLightColorScheme(seedColor), [seedColor]);
  const dynDark = useMemo(() => monetDarkColorScheme(seedColor), [seedColor]);

  const handleCopy = (text: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showSnackbar(`已复制 ${text}`);
  };

  return (
    <div style={{ padding: '0 12px' }}>
      <PaletteSection title="当前主题颜色" colors={colorScheme} onCopy={handleCopy} />
      <PaletteSection title="浅色主题颜色" colors={lightColors} onCopy={handleCopy} />
      <PaletteSection title="动态浅色" colors={dynLight} onCopy={handleCopy} />
      <PaletteSection title="深色主题颜色" colors={darkColors} onCopy={handleCopy} />
      <PaletteSection title="动态深色" colors={dynDark} onCopy={handleCopy} />
    </div>
  );
};
