import React from 'react';

export type CheckboxState = boolean | 'indeterminate';

export interface CheckboxProps {
  state: CheckboxState;
  onStateChange?: (next: boolean) => void;
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  state,
  onStateChange,
  onClick,
  disabled = false,
  ariaLabel,
  className,
  style,
}) => {
  const ariaChecked = state === 'indeterminate' ? 'mixed' : state;

  const handleClick = () => {
    if (disabled) return;
    if (onClick) {
      onClick();
    } else if (onStateChange) {
      onStateChange(state !== true);
    }
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={ariaChecked}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`miuix-checkbox${className ? ` ${className}` : ''}`}
      style={style}
      onClick={handleClick}
    >
      <svg
        className="miuix-check-svg"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength={1} d="m3 8 3.2 3.2L13 4.8" />
      </svg>
      <svg
        className="miuix-mixed-svg"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        <path d="M3 8h10" />
      </svg>
    </button>
  );
};
