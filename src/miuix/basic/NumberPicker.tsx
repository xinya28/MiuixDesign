import React from 'react';
import { MinusIcon, PlusIcon } from '../icons/MiuixIcons';

export interface NumberPickerProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const NumberPicker: React.FC<NumberPickerProps> = ({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  unit,
  className,
  style,
}) => {
  const decDisabled = value - step < min;
  const incDisabled = value + step > max;

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: 4,
        borderRadius: 16,
        background: 'var(--miuix-surface-container-high)',
        ...style,
      }}
    >
      <button
        type="button"
        aria-label="减少"
        disabled={decDisabled}
        className="miuix-pressable"
        onClick={() => onValueChange(Math.max(min, value - step))}
        style={{
          width: 34,
          height: 34,
          borderRadius: 12,
          border: 0,
          background: 'var(--miuix-surface-container)',
          color: decDisabled ? 'var(--miuix-disabled-on-surface)' : 'var(--miuix-on-surface)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <MinusIcon size={16} />
      </button>
      <span
        style={{
          minWidth: 48,
          textAlign: 'center',
          fontSize: 16,
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          color: 'var(--miuix-on-surface)',
        }}
      >
        {value}
        {unit ? <span style={{ fontSize: 12, opacity: 0.6, marginLeft: 2 }}>{unit}</span> : null}
      </span>
      <button
        type="button"
        aria-label="增加"
        disabled={incDisabled}
        className="miuix-pressable"
        onClick={() => onValueChange(Math.min(max, value + step))}
        style={{
          width: 34,
          height: 34,
          borderRadius: 12,
          border: 0,
          background: 'var(--miuix-surface-container)',
          color: incDisabled ? 'var(--miuix-disabled-on-surface)' : 'var(--miuix-on-surface)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <PlusIcon size={16} />
      </button>
    </div>
  );
};
