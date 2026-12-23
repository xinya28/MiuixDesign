import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckIcon, ChevronUpDownIcon } from '../icons/MiuixIcons';
import { BasicComponent } from '../basic/BasicComponent';

export interface ListPopupItem {
  label: string;
  summary?: string;
  icon?: React.ReactNode;
  selected?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

export interface ListPopupProps {
  open: boolean;
  onClose: () => void;
  items: ListPopupItem[];
  anchorEl?: HTMLElement | null;
  align?: 'left' | 'right';
  dimBackdrop?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const ListPopup: React.FC<ListPopupProps> = ({
  open,
  onClose,
  items,
  anchorEl,
  align = 'right',
  dimBackdrop = true,
  className,
  style,
}) => {
  const fallbackAnchorRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; flipped: boolean } | null>(
    null,
  );

  useEffect(() => {
    if (open) {
      setMounted(true);
    } else {
      setVisible(false);
      const timer = window.setTimeout(() => {
        setMounted(false);
        setCoords(null);
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useLayoutEffect(() => {
    if (!mounted || !open) return;
    const target = anchorEl ?? fallbackAnchorRef.current?.parentElement;
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const menuWidth = menuRef.current?.offsetWidth ?? 216;
    const menuHeight = menuRef.current?.offsetHeight ?? Math.min(items.length * 52 + 12, 360);
    const margin = 12;

    const spaceBelow = window.innerHeight - rect.bottom - margin;
    const flipped = spaceBelow < menuHeight && rect.top > spaceBelow;

    let top = flipped ? rect.top - menuHeight - 6 : rect.bottom + 6;
    top = Math.max(margin, Math.min(window.innerHeight - menuHeight - margin, top));

    let left = align === 'right' ? rect.right - menuWidth - 4 : rect.left + 4;
    left = Math.max(margin, Math.min(window.innerWidth - menuWidth - margin, left));

    setCoords({ top, left, flipped });
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(raf);
  }, [mounted, open, anchorEl, align, items.length]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const portalNode =
    mounted && typeof document !== 'undefined'
      ? createPortal(
          <>
            <div
              className={`miuix-popup-backdrop${visible ? ' is-visible' : ''}`}
              style={{ background: dimBackdrop ? undefined : 'transparent' }}
              onClick={onClose}
            />
            <div
              ref={menuRef}
              role="menu"
              className={`miuix-popup-menu${coords?.flipped ? ' is-flipped' : ''}${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
              style={{
                top: coords ? `${coords.top}px` : -9999,
                left: coords ? `${coords.left}px` : -9999,
                ...style,
              }}
            >
              {items.map((item, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === items.length - 1;
                return (
                  <button
                    key={`${item.label}-${idx}`}
                    type="button"
                    role="menuitemradio"
                    aria-checked={item.selected}
                    className={`miuix-popup-item miuix-pressable${item.selected ? ' is-selected' : ''}${isFirst ? ' is-first' : ''}${isLast ? ' is-last' : ''}`}
                    style={{
                      color: item.danger ? 'var(--miuix-error)' : undefined,
                    }}
                    onClick={() => {
                      item.onClick?.();
                      onClose();
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                      {item.icon && <span style={{ flexShrink: 0 }}>{item.icon}</span>}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                        <span
                          style={{
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.label}
                        </span>
                        {item.summary && (
                          <span
                            style={{
                              fontSize: 13,
                              lineHeight: '17px',
                              fontWeight: 400,
                              color: item.selected
                                ? 'var(--miuix-on-tertiary-container)'
                                : 'var(--miuix-on-surface-variant-summary)',
                              opacity: item.selected ? 0.85 : 1,
                            }}
                          >
                            {item.summary}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      style={{
                        width: 18,
                        flexShrink: 0,
                        display: 'inline-flex',
                        justifyContent: 'flex-end',
                        opacity: item.selected ? 1 : 0,
                      }}
                    >
                      <CheckIcon size={18} color="var(--miuix-on-tertiary-container)" />
                    </span>
                  </button>
                );
              })}
            </div>
          </>,
          document.body,
        )
      : null;

  return (
    <>
      <span ref={fallbackAnchorRef} style={{ display: 'none' }} aria-hidden="true" />
      {portalNode}
    </>
  );
};

export interface DropdownPreferenceProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  startAction?: React.ReactNode;
  items: string[];
  selectedIndex: number;
  onSelectedIndexChange: (index: number) => void;
  disabled?: boolean;
}

export const DropdownPreference: React.FC<DropdownPreferenceProps> = ({
  title,
  summary,
  startAction,
  items,
  selectedIndex,
  onSelectedIndexChange,
  disabled = false,
}) => {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={anchorRef}>
      <BasicComponent
        title={title}
        summary={summary}
        startAction={startAction}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        endActions={
          <>
            <span>{items[selectedIndex] ?? ''}</span>
            <ChevronUpDownIcon size={16} color="var(--miuix-on-surface-variant-actions)" />
          </>
        }
      />
      <ListPopup
        open={open}
        onClose={() => setOpen(false)}
        anchorEl={anchorRef.current}
        align="right"
        items={items.map((label, idx) => ({
          label,
          selected: idx === selectedIndex,
          onClick: () => onSelectedIndexChange(idx),
        }))}
      />
    </div>
  );
};

export const SuperDropdown = DropdownPreference;

export interface SpinnerEntry {
  title: string;
  summary?: string;
  icon?: React.ReactNode;
}

export interface SpinnerPreferenceProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  startAction?: React.ReactNode;
  items: SpinnerEntry[];
  selectedIndex: number;
  onSelectedIndexChange: (index: number) => void;
  disabled?: boolean;
}

export const SpinnerPreference: React.FC<SpinnerPreferenceProps> = ({
  title,
  summary,
  startAction,
  items,
  selectedIndex,
  onSelectedIndexChange,
  disabled = false,
}) => {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={anchorRef}>
      <BasicComponent
        title={title}
        summary={summary}
        startAction={startAction}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        endActions={
          <>
            <span>{items[selectedIndex]?.title ?? ''}</span>
            <ChevronUpDownIcon size={16} color="var(--miuix-on-surface-variant-actions)" />
          </>
        }
      />
      <ListPopup
        open={open}
        onClose={() => setOpen(false)}
        anchorEl={anchorRef.current}
        align="right"
        style={{ minWidth: 236 }}
        items={items.map((entry, idx) => ({
          label: entry.title,
          summary: entry.summary,
          icon: entry.icon,
          selected: idx === selectedIndex,
          onClick: () => onSelectedIndexChange(idx),
        }))}
      />
    </div>
  );
};

export const SuperSpinner = SpinnerPreference;
