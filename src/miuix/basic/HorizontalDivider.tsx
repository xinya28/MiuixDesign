import React from 'react';

export interface HorizontalDividerProps extends React.HTMLAttributes<HTMLHRElement> {
  color?: string;
  thickness?: number;
}

export const HorizontalDivider: React.FC<HorizontalDividerProps> = ({
  color,
  thickness = 1,
  className,
  style,
  ...rest
}) => (
  <hr
    className={`miuix-divider${className ? ` ${className}` : ''}`}
    style={{
      backgroundColor: color,
      height: `${thickness}px`,
      ...style,
    }}
    {...rest}
  />
);
