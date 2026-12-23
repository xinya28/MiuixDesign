import type { CSSProperties } from 'react';

export interface MiuixTextStyle {
  fontSize: number;
  lineHeight?: number | string;
  fontWeight?: number;
  letterSpacing?: number;
}

export interface MiuixTextStyles {
  main: MiuixTextStyle;
  paragraph: MiuixTextStyle;
  body1: MiuixTextStyle;
  body2: MiuixTextStyle;
  button: MiuixTextStyle;
  footnote1: MiuixTextStyle;
  footnote2: MiuixTextStyle;
  headline1: MiuixTextStyle;
  headline2: MiuixTextStyle;
  subtitle: MiuixTextStyle;
  title1: MiuixTextStyle;
  title2: MiuixTextStyle;
  title3: MiuixTextStyle;
  title4: MiuixTextStyle;
}

export type MiuixTextStyleKey = keyof MiuixTextStyles;

/**
 * Exact defaultTextStyles() from compose-miuix-ui/miuix TextStyles.kt
 */
export function defaultTextStyles(overrides?: Partial<MiuixTextStyles>): MiuixTextStyles {
  return {
    main: { fontSize: 17, lineHeight: 22, fontWeight: 400 },
    paragraph: { fontSize: 17, lineHeight: '1.2em', fontWeight: 400 },
    body1: { fontSize: 16, lineHeight: 21, fontWeight: 400 },
    body2: { fontSize: 14, lineHeight: 19, fontWeight: 400 },
    button: { fontSize: 17, lineHeight: 22, fontWeight: 500 },
    footnote1: { fontSize: 13, lineHeight: 17, fontWeight: 400 },
    footnote2: { fontSize: 11, lineHeight: 14, fontWeight: 400 },
    headline1: { fontSize: 17, lineHeight: 22, fontWeight: 500 },
    headline2: { fontSize: 16, lineHeight: 20, fontWeight: 500 },
    subtitle: { fontSize: 14, lineHeight: 18, fontWeight: 700, letterSpacing: -0.15 },
    title1: { fontSize: 32, lineHeight: 38, fontWeight: 400, letterSpacing: -0.8 },
    title2: { fontSize: 24, lineHeight: 30, fontWeight: 400, letterSpacing: -0.5 },
    title3: { fontSize: 20, lineHeight: 25, fontWeight: 500, letterSpacing: -0.35 },
    title4: { fontSize: 18, lineHeight: 23, fontWeight: 500, letterSpacing: -0.2 },
    ...overrides,
  };
}

export function textStyleToCSS(style: MiuixTextStyle): CSSProperties {
  return {
    fontSize: `${style.fontSize}px`,
    lineHeight:
      style.lineHeight === undefined
        ? undefined
        : typeof style.lineHeight === 'number'
          ? `${style.lineHeight}px`
          : style.lineHeight,
    fontWeight: style.fontWeight,
    letterSpacing: style.letterSpacing !== undefined ? `${style.letterSpacing}px` : undefined,
  };
}
