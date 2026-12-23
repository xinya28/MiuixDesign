import React from 'react';

export interface BadgeProps {
  content?: React.ReactNode;
  dot?: boolean;
  color?: string;
  textColor?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Badge: React.FC<BadgeProps> = ({
  content,
  dot = false,
  color,
  textColor,
  children,
  className,
  style,
}) => {
  const showBadge = dot || (content !== undefined && content !== null && content !== '');
  if (!children) {
    return showBadge ? (
      <span
        className={`miuix-badge${dot ? ' miuix-badge-dot' : ''}${className ? ` ${className}` : ''}`}
        style={{ backgroundColor: color, color: textColor, ...style }}
      >
        {dot ? null : content}
      </span>
    ) : null;
  }

  return (
    <span className={`miuix-badge-wrap${className ? ` ${className}` : ''}`} style={style}>
      {children}
      {showBadge && (
        <span
          className={`miuix-badge${dot ? ' miuix-badge-dot' : ''}`}
          style={{
            position: 'absolute',
            top: dot ? -2 : -5,
            right: dot ? -2 : -7,
            backgroundColor: color,
            color: textColor,
          }}
        >
          {dot ? null : content}
        </span>
      )}
    </span>
  );
};
