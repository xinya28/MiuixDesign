import React from 'react';

export interface RadioButtonProps {
  selected: boolean;
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  selected,
  onClick,
  disabled = false,
  ariaLabel,
  className,
  style,
}) => (
  <button
    type="button"
    role="radio"
    aria-checked={selected}
    aria-label={ariaLabel}
    disabled={disabled}
    className={`miuix-radio${className ? ` ${className}` : ''}`}
    style={style}
    onClick={disabled ? undefined : onClick}
  >
    <span className="miuix-radio-dot" />
  </button>
);
