import React from 'react';

export interface FloatingToolbarProps {
  children: React.ReactNode;
  orientation?: 'horizontal' | 'vertical';
  glass?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  children,
  orientation = 'horizontal',
  glass = true,
  className,
  style,
}) => (
  <div
    role="toolbar"
    className={`${glass ? 'miuix-glass' : ''}${className ? ` ${className}` : ''}`}
    style={{
      display: 'inline-flex',
      flexDirection: orientation === 'vertical' ? 'column' : 'row',
      alignItems: 'center',
      gap: 6,
      padding: 6,
      borderRadius: 28,
      background: glass ? undefined : 'var(--miuix-surface-container)',
      boxShadow: glass ? undefined : '0 6px 24px rgba(0, 0, 0, 0.12)',
      border: glass ? undefined : '1px solid var(--miuix-divider-line)',
      ...style,
    }}
  >
    {children}
  </div>
);
