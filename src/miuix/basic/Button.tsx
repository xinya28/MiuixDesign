import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'danger';
  cornerRadius?: number;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  cornerRadius,
  fullWidth = false,
  className,
  style,
  type = 'button',
  children,
  ...rest
}) => {
  const variantClass =
    variant === 'primary'
      ? ' miuix-button-primary'
      : variant === 'danger'
        ? ' miuix-button-danger'
        : '';

  return (
    <button
      type={type}
      className={`miuix-button miuix-pressable${variantClass}${className ? ` ${className}` : ''}`}
      style={{
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
        width: fullWidth ? '100%' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
};

export interface TextButtonProps extends ButtonProps {
  text: string;
}

export const TextButton: React.FC<TextButtonProps> = ({ text, ...rest }) => (
  <Button {...rest}>{text}</Button>
);
