import React from 'react';

export interface FloatingActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  glass?: boolean;
  size?: number;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  glass = false,
  size = 56,
  className,
  style,
  type = 'button',
  children,
  ...rest
}) => (
  <button
    type={type}
    className={`miuix-pressable${glass ? ' miuix-glass' : ''}${className ? ` ${className}` : ''}`}
    style={{
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
      border: glass ? undefined : 0,
      background: glass ? undefined : 'var(--miuix-primary)',
      color: glass ? 'var(--miuix-on-surface)' : 'var(--miuix-on-primary)',
      display: 'inline-grid',
      placeItems: 'center',
      boxShadow: glass ? undefined : '0 6px 20px rgba(52, 130, 255, 0.35)',
      ...style,
    }}
    {...rest}
  >
    {children}
  </button>
);
