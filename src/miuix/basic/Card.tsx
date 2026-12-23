import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
  cornerRadius?: number;
  insidePadding?: string | number;
  pressable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  color,
  cornerRadius = 16,
  insidePadding,
  pressable = false,
  className,
  style,
  children,
  onClick,
  ...rest
}) => {
  const isClickable = pressable || Boolean(onClick);
  return (
    <div
      className={`miuix-card${isClickable ? ' miuix-pressable miuix-card-pressable' : ''}${className ? ` ${className}` : ''}`}
      style={{
        backgroundColor: color,
        borderRadius: `${cornerRadius}px`,
        padding:
          insidePadding !== undefined
            ? typeof insidePadding === 'number'
              ? `${insidePadding}px`
              : insidePadding
            : undefined,
        ...style,
      }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e as unknown as React.MouseEvent<HTMLDivElement>);
              }
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </div>
  );
};
