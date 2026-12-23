import React from 'react';

export interface BasicComponentProps {
  title?: React.ReactNode;
  summary?: React.ReactNode;
  startAction?: React.ReactNode;
  endActions?: React.ReactNode;
  bottomAction?: React.ReactNode;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  style?: React.CSSProperties;
}

export const BasicComponent: React.FC<BasicComponentProps> = ({
  title,
  summary,
  startAction,
  endActions,
  bottomAction,
  disabled = false,
  onClick,
  className,
  style,
}) => {
  const clickable = Boolean(onClick) && !disabled;

  return (
    <div
      className={`miuix-basic-component${clickable ? ' miuix-pressable' : ''}${disabled ? ' is-disabled' : ''}${className ? ` ${className}` : ''}`}
      style={style}
      onClick={clickable ? onClick : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-disabled={disabled || undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.(e as unknown as React.MouseEvent<HTMLElement>);
              }
            }
          : undefined
      }
    >
      {startAction && <div className="miuix-basic-component-start">{startAction}</div>}
      <div className="miuix-basic-component-body">
        {title !== undefined && <div className="miuix-basic-component-title">{title}</div>}
        {summary !== undefined && <div className="miuix-basic-component-summary">{summary}</div>}
        {bottomAction && <div style={{ marginTop: 8 }}>{bottomAction}</div>}
      </div>
      {endActions && <div className="miuix-basic-component-end">{endActions}</div>}
    </div>
  );
};
