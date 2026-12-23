import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Badge } from './Badge';

export interface NavigationBarItemData {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | string | boolean;
}

export interface NavigationBarProps {
  items: NavigationBarItemData[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  floating?: boolean;
  displayMode?: 'iconAndText' | 'iconOnly' | 'iconWithSelectedLabel';
  className?: string;
  style?: React.CSSProperties;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  items,
  selectedIndex,
  onSelect,
  floating = true,
  displayMode = 'iconAndText',
  className,
  style,
}) => {
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 4, width: 56 });
  const [pressed, setPressed] = useState(false);

  const measure = () => {
    const active = itemRefs.current[selectedIndex];
    if (!active) return;
    setIndicator({
      left: active.offsetLeft,
      width: active.offsetWidth,
    });
  };

  useLayoutEffect(() => {
    if (floating) measure();
  }, [selectedIndex, items.length, floating]);

  useEffect(() => {
    if (!floating) return;
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [selectedIndex, floating]);

  return (
    <nav
      aria-label="主导航"
      className={`${floating ? 'miuix-floating-nav' : 'miuix-docked-nav'}${className ? ` ${className}` : ''}`}
      style={style}
    >
      {floating && (
        <span
          className={`miuix-floating-nav-indicator${pressed ? ' is-pressed' : ''}`}
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.left - 4}px)${pressed ? ' scale(0.92)' : ''}`,
          }}
        />
      )}
      {items.map((item, idx) => {
        const selected = idx === selectedIndex;
        const showLabel =
          displayMode === 'iconAndText' || (displayMode === 'iconWithSelectedLabel' && selected);

        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            className={`miuix-nav-item${selected ? ' is-selected' : ''}`}
            aria-current={selected ? 'page' : undefined}
            aria-label={item.label}
            onPointerDown={() => setPressed(true)}
            onPointerUp={() => setPressed(false)}
            onPointerCancel={() => setPressed(false)}
            onPointerLeave={() => setPressed(false)}
            onClick={() => onSelect(idx)}
          >
            <Badge
              dot={item.badge === true}
              content={typeof item.badge === 'boolean' ? undefined : item.badge}
            >
              {item.icon}
            </Badge>
            {showLabel && <span>{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
};

export const FloatingNavigationBar: React.FC<Omit<NavigationBarProps, 'floating'>> = (props) => (
  <NavigationBar {...props} floating />
);
