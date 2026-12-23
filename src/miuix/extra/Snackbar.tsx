import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

export interface SnackbarMessage {
  id: number;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface SnackbarContextValue {
  showSnackbar: (text: string, options?: { actionLabel?: string; onAction?: () => void; duration?: number }) => void;
}

const SnackbarContext = createContext<SnackbarContextValue>({
  showSnackbar: () => {},
});

export const SnackbarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [message, setMessage] = useState<SnackbarMessage | null>(null);
  const timerRef = useRef<number | null>(null);

  const showSnackbar = useCallback(
    (text: string, options?: { actionLabel?: string; onAction?: () => void; duration?: number }) => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setMessage({
        id: Date.now(),
        text,
        actionLabel: options?.actionLabel,
        onAction: options?.onAction,
      });
      timerRef.current = window.setTimeout(() => {
        setMessage(null);
      }, options?.duration ?? 2200);
    },
    [],
  );

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      {message && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            zIndex: 200,
            left: '50%',
            bottom: 94,
            transform: 'translateX(-50%)',
            maxWidth: 'min(90vw, 380px)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 16px',
            borderRadius: 20,
            background: 'rgba(28, 28, 30, 0.92)',
            color: '#FFFFFF',
            fontSize: 14,
            lineHeight: '20px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.24)',
            animation: 'miuix-pop-in 180ms cubic-bezier(0.2, 0.8, 0.25, 1)',
          }}
        >
          <span>{message.text}</span>
          {message.actionLabel && (
            <button
              type="button"
              onClick={() => {
                message.onAction?.();
                setMessage(null);
              }}
              style={{
                border: 0,
                background: 'transparent',
                color: '#6EB5FF',
                fontWeight: 600,
                fontSize: 14,
                padding: 0,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {message.actionLabel}
            </button>
          )}
        </div>
      )}
    </SnackbarContext.Provider>
  );
};

export function useSnackbar() {
  return useContext(SnackbarContext);
}
