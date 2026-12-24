import React from 'react';
import {
  Card,
  getRelativeLuminance,
  type MiuixColors,
  SmallTitle,
  useMiuixTheme,
  useSnackbar,
} from '../miuix';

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
  if (partner in colors) return colors[partner as keyof MiuixColors];
  return getRelativeLuminance(colors[key]) > 0.5 ? '#000000' : '#FFFFFF';
}

export const ColorPage: React.FC = () => {
  const { colorScheme } = useMiuixTheme();
  const { showSnackbar } = useSnackbar();

  return (
    <div style={{ padding: '0 12px', marginTop: 4 }}>
      <SmallTitle text="当前主题颜色" style={{ paddingLeft: 16 }} />
      <Card
        color={colorScheme.surfaceContainer}
        insidePadding={12}
        style={{ marginBottom: 16 }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
          {COLOR_KEYS.map((key) => {
            const bg = colorScheme[key];
            const fg = getPartnerTextColor(colorScheme, key);
            const label = formatTokenName(key);
            return (
              <button
                key={key}
                type="button"
                title={`${label} · ${bg}`}
                onClick={() => {
                  if (navigator.clipboard?.writeText) {
                    navigator.clipboard.writeText(`${key}: ${bg}`).catch(() => {});
                  }
                  showSnackbar(`已复制 ${key}: ${bg}`);
                }}
                style={{
                  height: 82,
                  borderRadius: 12,
                  backgroundColor: bg,
                  border: `1px solid ${fg}`,
                  color: fg,
                  padding: '8px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  textAlign: 'center',
                  fontSize: 14,
                  fontWeight: 500,
                  lineHeight: '19px',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
};