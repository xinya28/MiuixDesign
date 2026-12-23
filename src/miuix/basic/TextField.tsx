import React, { useState } from 'react';
import { ClearCircleIcon } from '../icons/MiuixIcons';

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onValueChange: (value: string) => void;
  label?: string;
  helperText?: string;
  error?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  clearable?: boolean;
  containerClassName?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  value,
  onValueChange,
  label,
  helperText,
  error = false,
  leadingIcon,
  trailingIcon,
  clearable = false,
  disabled = false,
  containerClassName,
  className,
  onFocus,
  onBlur,
  ...rest
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className={`miuix-textfield-wrap${containerClassName ? ` ${containerClassName}` : ''}`}>
      {label && <label className="miuix-textfield-label">{label}</label>}
      <div
        className={`miuix-textfield${focused ? ' is-focused' : ''}${error ? ' is-error' : ''}${disabled ? ' is-disabled' : ''}`}
      >
        {leadingIcon && (
          <span style={{ color: 'var(--miuix-on-surface-container-high)', display: 'flex' }}>
            {leadingIcon}
          </span>
        )}
        <input
          className={`miuix-textfield-input${className ? ` ${className}` : ''}`}
          value={value}
          disabled={disabled}
          onChange={(e) => onValueChange(e.target.value)}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
        {clearable && value.length > 0 && !disabled && (
          <button
            type="button"
            aria-label="清除输入"
            onClick={() => onValueChange('')}
            style={{
              border: 0,
              background: 'transparent',
              padding: 2,
              cursor: 'pointer',
              color: 'var(--miuix-on-surface-container-high)',
              display: 'flex',
            }}
          >
            <ClearCircleIcon size={18} />
          </button>
        )}
        {trailingIcon && (
          <span style={{ color: 'var(--miuix-on-surface-container-high)', display: 'flex' }}>
            {trailingIcon}
          </span>
        )}
      </div>
      {helperText && (
        <span className={`miuix-textfield-helper${error ? ' is-error' : ''}`}>{helperText}</span>
      )}
    </div>
  );
};
