import React from 'react';

export interface SmallTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string;
  color?: string;
}

export const SmallTitle: React.FC<SmallTitleProps> = ({
  text,
  color,
  className,
  style,
  children,
  ...rest
}) => (
  <div
    className={`miuix-small-title${className ? ` ${className}` : ''}`}
    style={{ color, ...style }}
    {...rest}
  >
    {text ?? children}
  </div>
);
