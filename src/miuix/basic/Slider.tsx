import React, { useRef, useState } from 'react';

export interface SliderProps {
  value: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  height?: number;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  onValueChange,
  min = 0,
  max = 1,
  step = 0,
  showKeyPoints = false,
  keyPoints,
  height = 30,
  disabled = false,
  ariaLabel,
  className,
  style,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const clampAndStep = (raw: number) => {
    let clamped = Math.max(min, Math.min(max, raw));
    if (step > 0) {
      clamped = Math.round((clamped - min) / step) * step + min;
      clamped = Math.max(min, Math.min(max, Number(clamped.toFixed(6))));
    }
    return clamped;
  };

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    onValueChange?.(clampAndStep(min + ratio * (max - min)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const fraction = max === min ? 0 : Math.max(0, Math.min(1, (value - min) / (max - min)));

  const resolvedPoints = (() => {
    if (keyPoints && keyPoints.length > 0) return keyPoints;
    if (!showKeyPoints || step <= 0) return [];
    const count = Math.floor((max - min) / step);
    if (count > 20 || count < 1) return [];
    return Array.from({ length: count + 1 }, (_, i) => min + i * step);
  })();

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-disabled={disabled || undefined}
      className={`miuix-slider${disabled ? ' is-disabled' : ''}${className ? ` ${className}` : ''}`}
      style={{
        height: `${height}px`,
        transform: dragging ? 'scaleY(1.04)' : undefined,
        ...style,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={(e) => {
        if (disabled) return;
        const delta = step > 0 ? step : (max - min) / 20;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          onValueChange?.(clampAndStep(value + delta));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          onValueChange?.(clampAndStep(value - delta));
        }
      }}
    >
      <div className="miuix-slider-fill" style={{ width: `${fraction * 100}%` }} />
      {resolvedPoints.map((pt, idx) => {
        const ptFrac = (pt - min) / (max - min);
        if (ptFrac <= 0.02 || ptFrac >= 0.98) return null;
        return (
          <span
            key={idx}
            className={`miuix-slider-keypoint${pt <= value ? ' is-active' : ''}`}
            style={{ left: `${ptFrac * 100}%` }}
          />
        );
      })}
    </div>
  );
};
