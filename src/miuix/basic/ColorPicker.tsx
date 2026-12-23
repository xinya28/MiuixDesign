import React from 'react';
import { Slider } from './Slider';

export interface ColorPickerProps {
  color: string;
  onColorChange: (hex: string) => void;
  presets?: string[];
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_PRESETS = [
  '#3482FF',
  '#FF6700',
  '#18C943',
  '#E94634',
  '#8B5CF6',
  '#EC4899',
  '#06B6D4',
  '#F59E0B',
];

function hexToHslValues(hex: string): { h: number; s: number; l: number } {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslValuesToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const light = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) [r, g, b] = [c, x, 0];
  else if (hue < 120) [r, g, b] = [x, c, 0];
  else if (hue < 180) [r, g, b] = [0, c, x];
  else if (hue < 240) [r, g, b] = [0, x, c];
  else if (hue < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  color,
  onColorChange,
  presets = DEFAULT_PRESETS,
  className,
  style,
}) => {
  const { h, s, l } = hexToHslValues(color);

  return (
    <div
      className={className}
      style={{ display: 'flex', flexDirection: 'column', gap: 14, ...style }}
    >
      {/* Preview Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: color,
            border: '1px solid var(--miuix-outline)',
            flexShrink: 0,
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600, fontFamily: 'monospace' }}>
            {color.toUpperCase()}
          </div>
          <div style={{ fontSize: 12, color: 'var(--miuix-on-surface-variant-summary)' }}>
            HSL({h}°, {s}%, {l}%)
          </div>
        </div>
      </div>

      {/* Hue Track */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 12,
            color: 'var(--miuix-on-surface-variant-summary)',
          }}
        >
          <span>色相</span>
          <span>{h}°</span>
        </div>
        <div
          style={{
            borderRadius: 999,
            background:
              'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
            padding: 2,
          }}
        >
          <Slider
            value={h}
            min={0}
            max={359}
            step={1}
            height={22}
            ariaLabel="色相"
            onValueChange={(nextH) => onColorChange(hslValuesToHex(nextH, s, l))}
            style={{ background: 'transparent' }}
          />
        </div>
      </div>

      {/* Saturation */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 12,
            color: 'var(--miuix-on-surface-variant-summary)',
          }}
        >
          <span>饱和度</span>
          <span>{s}%</span>
        </div>
        <Slider
          value={s}
          min={0}
          max={100}
          step={1}
          height={24}
          ariaLabel="饱和度"
          onValueChange={(nextS) => onColorChange(hslValuesToHex(h, nextS, l))}
        />
      </div>

      {/* Lightness */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 12,
            color: 'var(--miuix-on-surface-variant-summary)',
          }}
        >
          <span>明度</span>
          <span>{l}%</span>
        </div>
        <Slider
          value={l}
          min={15}
          max={85}
          step={1}
          height={24}
          ariaLabel="明度"
          onValueChange={(nextL) => onColorChange(hslValuesToHex(h, s, nextL))}
        />
      </div>

      {/* Presets */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 2 }}>
        {presets.map((swatch) => {
          const active = swatch.toUpperCase() === color.toUpperCase();
          return (
            <button
              key={swatch}
              type="button"
              aria-label={`Select color ${swatch}`}
              onClick={() => onColorChange(swatch)}
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                border: active ? '2.5px solid var(--miuix-on-surface)' : '1.5px solid var(--miuix-outline)',
                padding: 2,
                background: 'transparent',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  backgroundColor: swatch,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
