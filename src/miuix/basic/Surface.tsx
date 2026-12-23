import React from 'react';

export interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
  cornerRadius?: number;
}

export const Surface: React.FC<SurfaceProps> = ({
  color,
  cornerRadius,
  className,
  style,
  children,
  ...rest
}) => (
  <div
    className={`miuix-surface${className ? ` ${className}` : ''}`}
    style={{
      backgroundColor: color,
      borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      ...style,
    }}
    {...rest}
  >
    {children}
  </div>
);
