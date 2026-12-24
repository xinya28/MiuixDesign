import React from 'react';

export const TOP_APP_BAR_COLLAPSE_DISTANCE = 44;

export interface TopAppBarProps {
  title: string;
  subtitle?: string;
  navigationIcon?: React.ReactNode;
  actions?: React.ReactNode;
  /** Scroll offset in px (0..44) for collapsing large title into compact title */
  scrollTop?: number;
  /** Positive elastic overscroll distance (px) when pulling down past the top */
  overscrollY?: number;
  /** Compact mode without large title */
  small?: boolean;
  /** Render translucent glass blur background when scrolled */
  glass?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title,
  subtitle,
  navigationIcon,
  actions,
  scrollTop = 0,
  overscrollY = 0,
  small = false,
  glass = true,
  className,
  style,
}) => {
  const collapsePx = small
    ? TOP_APP_BAR_COLLAPSE_DISTANCE
    : Math.min(TOP_APP_BAR_COLLAPSE_DISTANCE, Math.max(0, scrollTop));
  const progress = collapsePx / TOP_APP_BAR_COLLAPSE_DISTANCE;
  const largeFade = Math.min(progress * 2.4, 1);
  const compactAlpha = small ? 1 : Math.max(0, Math.min(1, (progress - 0.35) / 0.55));
  const compactY = small ? 0 : (1 - compactAlpha) * 14;
  const isScrolled = scrollTop > 2;
  const elasticPull = !small && scrollTop <= 0 ? Math.max(0, overscrollY) : 0;
  const baseLargeHeight = subtitle ? 64 : 46;
  const compactWithSubtitle = small && Boolean(subtitle);

  return (
    <header
      className={`miuix-topbar${className ? ` ${className}` : ''}`}
      style={{
        backgroundColor:
          glass && isScrolled
            ? 'color-mix(in srgb, var(--miuix-surface) 84%, transparent)'
            : 'var(--miuix-surface)',
        backdropFilter: glass && isScrolled ? 'blur(18px) saturate(150%)' : undefined,
        WebkitBackdropFilter: glass && isScrolled ? 'blur(18px) saturate(150%)' : undefined,
        borderBottom: isScrolled ? '1px solid var(--miuix-divider-line)' : '1px solid transparent',
        ...style,
      }}
    >
      <div
        className="miuix-topbar-compact-row"
        style={compactWithSubtitle ? { height: 64 } : undefined}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, zIndex: 2 }}>
          {navigationIcon}
        </div>
        <span
          className="miuix-topbar-compact-title"
          aria-hidden={!small && compactAlpha < 0.2}
          style={{
            opacity: compactAlpha,
            top: compactWithSubtitle ? 'calc(50% - 9px)' : '50%',
            transform: `translate3d(-50%, calc(-50% + ${compactY.toFixed(2)}px), 0)`,
            filter: compactAlpha < 0.99 ? `blur(${((1 - compactAlpha) * 3).toFixed(2)}px)` : 'none',
          }}
        >
          {title}
          </span>
          {compactWithSubtitle && (
            <span className="miuix-topbar-compact-subtitle">{subtitle}</span>
          )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, zIndex: 2 }}>{actions}</div>
      </div>

      {!small && (
        <div
          className="miuix-topbar-large-wrap"
          style={{
            height: `${Math.max(0, baseLargeHeight - collapsePx + elasticPull * 0.45).toFixed(2)}px`,
            transition: 'none',
          }}
        >
          <div
            className="miuix-topbar-large-title-box"
            style={{
              opacity: 1 - largeFade,
              transform: `translate3d(0, ${(-collapsePx * 0.65 + elasticPull * 0.35).toFixed(2)}px, 0) scale(${(1 + elasticPull * 0.0018).toFixed(4)})`,
              filter: largeFade > 0.02 ? `blur(${(largeFade * 6).toFixed(2)}px)` : 'none',
            }}
          >
            <h1 className="miuix-topbar-large-title">{title}</h1>
            {subtitle && <div className="miuix-topbar-subtitle">{subtitle}</div>}
          </div>
        </div>
      )}
    </header>
  );
};

export const SmallTopAppBar: React.FC<Omit<TopAppBarProps, 'small'>> = (props) => (
  <TopAppBar {...props} small />
);
