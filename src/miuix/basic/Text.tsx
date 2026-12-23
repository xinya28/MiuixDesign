import React from 'react';
import { useMiuixTheme } from '../theme/MiuixTheme';
import { type MiuixTextStyleKey, textStyleToCSS } from '../theme/textStyles';

export interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  styleName?: MiuixTextStyleKey;
  color?: string;
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4';
  weight?: number;
  align?: React.CSSProperties['textAlign'];
}

export const Text: React.FC<TextProps> = ({
  styleName = 'body1',
  color,
  as: Tag = 'span',
  weight,
  align,
  style,
  children,
  ...rest
}) => {
  const { textStyles } = useMiuixTheme();
  const baseStyle = textStyleToCSS(textStyles[styleName]);
  return (
    <Tag
      style={{
        ...baseStyle,
        color,
        fontWeight: weight ?? baseStyle.fontWeight,
        textAlign: align,
        margin: 0,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
};
