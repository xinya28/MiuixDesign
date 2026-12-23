import React from 'react';

export interface LinearProgressIndicatorProps {
  /** Progress between 0 and 1. Omit for indeterminate mode. */
  progress?: number;
  height?: number;
  color?: string;
  trackColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const LinearProgressIndicator: React.FC<LinearProgressIndicatorProps> = ({
  progress,
  height = 6,
  color,
  trackColor,
  className,
  style,
}) => {
  const isDeterminate = progress !== undefined;
  const pct = isDeterminate ? Math.max(0, Math.min(1, progress)) * 100 : 0;

  return (
    <div
      role="progressbar"
      aria-valuenow={isDeterminate ? Math.round(pct) : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`miuix-linear-progress${className ? ` ${className}` : ''}`}
      style={{ height: `${height}px`, backgroundColor: trackColor, ...style }}
    >
      {isDeterminate ? (
        <div
          className="miuix-linear-progress-bar"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      ) : (
        <div
          className="miuix-linear-progress-indeterminate"
          style={{ backgroundColor: color }}
        />
      )}
    </div>
  );
};

export interface CircularProgressIndicatorProps {
  /** Progress between 0 and 1. Omit for indeterminate spinner. */
  progress?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const CircularProgressIndicator: React.FC<CircularProgressIndicatorProps> = ({
  progress,
  size = 28,
  strokeWidth = 3,
  color = 'var(--miuix-primary)',
  trackColor = 'var(--miuix-slider-background)',
  className,
  style,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const isDeterminate = progress !== undefined;
  const clamped = isDeterminate ? Math.max(0, Math.min(1, progress)) : 0.28;
  const dashOffset = circumference * (1 - clamped);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`${!isDeterminate ? 'miuix-spinner-svg' : ''}${className ? ` ${className}` : ''}`}
      style={{ flexShrink: 0, ...style }}
      role="progressbar"
      aria-valuenow={isDeterminate ? Math.round(clamped * 100) : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: isDeterminate ? 'stroke-dashoffset 200ms ease' : undefined }}
      />
    </svg>
  );
};

export const InfiniteProgressIndicator: React.FC<Omit<CircularProgressIndicatorProps, 'progress'>> = (
  props,
) => <CircularProgressIndicator {...props} />;
