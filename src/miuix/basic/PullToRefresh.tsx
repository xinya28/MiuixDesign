import React, { useRef, useState } from 'react';
import { CircularProgressIndicator } from './ProgressIndicator';

export interface PullToRefreshProps {
  refreshing: boolean;
  onRefresh: () => void;
  threshold?: number;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  refreshing,
  onRefresh,
  threshold = 68,
  children,
  className,
  style,
}) => {
  const [pullPx, setPullPx] = useState(0);
  const startY = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (refreshing) return;
    startY.current = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startY.current === null || refreshing) return;
    const dy = e.clientY - startY.current;
    if (dy > 0) {
      const damped = Math.min(threshold * 1.4, dy * 0.48);
      setPullPx(damped);
    }
  };

  const handlePointerUp = () => {
    if (startY.current === null) return;
    startY.current = null;
    if (pullPx >= threshold && !refreshing) {
      onRefresh();
    }
    setPullPx(0);
  };

  const indicatorHeight = refreshing ? 48 : pullPx;
  const progress = Math.min(1, pullPx / threshold);

  return (
    <div
      className={className}
      style={{ position: 'relative', ...style }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div
        style={{
          height: `${indicatorHeight}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          overflow: 'hidden',
          transition: startY.current === null ? 'height 220ms cubic-bezier(0.2, 0.8, 0.25, 1)' : 'none',
          color: 'var(--miuix-on-surface-variant-summary)',
          fontSize: 13,
        }}
      >
        {(refreshing || pullPx > 12) && (
          <>
            <CircularProgressIndicator
              size={20}
              strokeWidth={2.5}
              progress={refreshing ? undefined : progress}
            />
            <span>
              {refreshing
                ? 'Refreshing...'
                : progress >= 1
                  ? 'Release to refresh'
                  : 'Pull to refresh'}
            </span>
          </>
        )}
      </div>
      {children}
    </div>
  );
};
