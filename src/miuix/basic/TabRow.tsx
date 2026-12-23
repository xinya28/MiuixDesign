import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface TabRowProps {
  tabs: string[];
  selectedTabIndex: number;
  onTabSelected: (index: number) => void;
  variant?: 'default' | 'contour';
  className?: string;
  style?: React.CSSProperties;
}

export const TabRow: React.FC<TabRowProps> = ({
  tabs,
  selectedTabIndex,
  onTabSelected,
  variant = 'default',
  className,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  const updateIndicator = () => {
    const active = itemRefs.current[selectedTabIndex];
    if (!active) return;
    setIndicator({
      left: active.offsetLeft,
      width: active.offsetWidth,
    });
  };

  useLayoutEffect(() => {
    updateIndicator();
  }, [selectedTabIndex, tabs.length]);

  useEffect(() => {
    const onResize = () => updateIndicator();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [selectedTabIndex]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      className={`miuix-tabrow${variant === 'contour' ? ' miuix-tabrow-contour' : ''}${className ? ` ${className}` : ''}`}
      style={style}
    >
      <span
        className="miuix-tabrow-indicator"
        aria-hidden="true"
        style={{
          width: `${indicator.width}px`,
          transform: `translateX(${indicator.left}px)`,
        }}
      />
      {tabs.map((tab, idx) => {
        const selected = idx === selectedTabIndex;
        return (
          <button
            key={`${tab}-${idx}`}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`miuix-tabrow-item${selected ? ' is-selected' : ''}`}
            onClick={() => onTabSelected(idx)}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
};

export const TabRowWithContour: React.FC<Omit<TabRowProps, 'variant'>> = (props) => (
  <TabRow {...props} variant="contour" />
);
