import React, { useEffect, useState } from 'react';
import { CloseIcon } from '../icons/MiuixIcons';
import { IconButton } from '../basic/IconButton';

function useAnimatedPresence(open: boolean, exitMs = 260) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setVisible(false);
      const timer = window.setTimeout(() => setMounted(false), exitMs);
      return () => window.clearTimeout(timer);
    }
  }, [open, exitMs]);

  return { mounted, visible };
}

export interface OverlayDialogProps {
  open: boolean;
  onDismiss: () => void;
  title?: React.ReactNode;
  summary?: React.ReactNode;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}

export const OverlayDialog: React.FC<OverlayDialogProps> = ({
  open,
  onDismiss,
  title,
  summary,
  children,
  actions,
}) => {
  const { mounted, visible } = useAnimatedPresence(open, 260);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onDismiss]);

  if (!mounted) return null;

  return (
    <div
      className={`miuix-overlay-backdrop miuix-dialog-backdrop${visible ? ' is-visible' : ''}`}
      role="dialog"
      aria-modal="true"
      onClick={onDismiss}
    >
      <div className="miuix-dialog-card" onClick={(e) => e.stopPropagation()}>
        {title && (
          <div
            style={{
              fontSize: 20,
              lineHeight: '26px',
              fontWeight: 600,
              textAlign: 'center',
              color: 'var(--miuix-on-surface)',
              marginBottom: summary || children ? 10 : 18,
            }}
          >
            {title}
          </div>
        )}
        {summary && (
          <div
            style={{
              fontSize: 15,
              lineHeight: '21px',
              textAlign: 'center',
              color: 'var(--miuix-on-surface-variant-summary)',
              marginBottom: children || actions ? 18 : 0,
            }}
          >
            {summary}
          </div>
        )}
        {children && <div style={{ marginBottom: actions ? 20 : 0 }}>{children}</div>}
        {actions && <div style={{ display: 'flex', gap: 12, width: '100%' }}>{actions}</div>}
      </div>
    </div>
  );
};

export const SuperDialog = OverlayDialog;

export interface OverlayBottomSheetProps {
  open: boolean;
  onDismiss: () => void;
  title?: React.ReactNode;
  startAction?: React.ReactNode;
  endAction?: React.ReactNode;
  showCloseButton?: boolean;
  children: React.ReactNode;
}

export const OverlayBottomSheet: React.FC<OverlayBottomSheetProps> = ({
  open,
  onDismiss,
  title,
  startAction,
  endAction,
  showCloseButton = true,
  children,
}) => {
  const { mounted, visible } = useAnimatedPresence(open, 280);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onDismiss]);

  if (!mounted) return null;

  return (
    <div
      className={`miuix-overlay-backdrop miuix-sheet-backdrop${visible ? ' is-visible' : ''}`}
      role="dialog"
      aria-modal="true"
      onClick={onDismiss}
    >
      <div className="miuix-sheet-card" onClick={(e) => e.stopPropagation()}>
        <div className="miuix-sheet-handle" />
        {(title || startAction || endAction || showCloseButton) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 16px 12px',
              position: 'relative',
            }}
          >
            <div style={{ minWidth: 36 }}>{startAction}</div>
            {title && (
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: 'var(--miuix-on-surface)',
                  textAlign: 'center',
                  flex: 1,
                }}
              >
                {title}
              </div>
            )}
            <div style={{ minWidth: 36, display: 'flex', justifyContent: 'flex-end' }}>
              {endAction ??
                (showCloseButton ? (
                  <IconButton size={34} aria-label="关闭" onClick={onDismiss}>
                    <CloseIcon size={20} />
                  </IconButton>
                ) : null)}
            </div>
          </div>
        )}
        <div style={{ padding: '0 20px 28px', overflowY: 'auto' }}>{children}</div>
      </div>
    </div>
  );
};

export const SuperBottomSheet = OverlayBottomSheet;
