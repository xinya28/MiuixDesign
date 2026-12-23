import React from 'react';
import { ChevronRightIcon } from '../icons/MiuixIcons';

export interface BreadcrumbBarProps {
  items: string[];
  onItemClick?: (index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

export const BreadcrumbBar: React.FC<BreadcrumbBarProps> = ({
  items,
  onItemClick,
  className,
  style,
}) => (
  <nav
    aria-label="面包屑导航"
    className={className}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      overflowX: 'auto',
      scrollbarWidth: 'none',
      padding: '4px 0',
      ...style,
    }}
  >
    {items.map((label, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <React.Fragment key={`${label}-${idx}`}>
          <button
            type="button"
            className="miuix-pressable"
            onClick={() => onItemClick?.(idx)}
            style={{
              border: 0,
              background: isLast ? 'var(--miuix-tertiary-container)' : 'transparent',
              color: isLast
                ? 'var(--miuix-on-tertiary-container)'
                : 'var(--miuix-on-surface-variant-summary)',
              borderRadius: 10,
              padding: '5px 10px',
              fontSize: 13,
              fontWeight: isLast ? 600 : 500,
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </button>
          {!isLast && <ChevronRightIcon size={14} color="var(--miuix-on-surface-variant-actions)" />}
        </React.Fragment>
      );
    })}
  </nav>
);
