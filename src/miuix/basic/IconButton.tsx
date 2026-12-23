import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  floating?: boolean;
  size?: number;
}

export const IconButton: React.FC<IconButtonProps> = ({
  floating = false,
  size = 36,
  className,
  style,
  type = 'button',
  children,
  ...rest
}) => (
  <button
    type={type}
    className={`miuix-icon-button miuix-pressable${floating ? ' is-floating' : ''}${className ? ` ${className}` : ''}`}
    style={{ width: `${size}px`, height: `${size}px`, ...style }}
    {...rest}
  >
    {children}
  </button>
);
