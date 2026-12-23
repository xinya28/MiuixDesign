import React, { useRef, useState } from 'react';

export interface SwitchProps {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onCheckedChange,
  disabled = false,
  ariaLabel,
  className,
  style,
}) => {
  const [pressed, setPressed] = useState(false);
  const [dragPos, setDragPos] = useState<number | null>(null);
  const dragState = useRef<{
    id: number;
    startX: number;
    startVal: number;
    dragged: boolean;
    pos: number;
  } | null>(null);
  const suppressClick = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    setPressed(true);
    dragState.current = {
      id: e.pointerId,
      startX: e.clientX,
      startVal: checked ? 1 : 0,
      dragged: false,
      pos: checked ? 1 : 0,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unsupported
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const state = dragState.current;
    if (!state || state.id !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    if (!state.dragged && Math.abs(dx) < 4) return;
    state.dragged = true;
    const nextPos = Math.max(0, Math.min(1, state.startVal + dx / 22));
    state.pos = nextPos;
    setDragPos(nextPos);
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>, cancelled = false) => {
    const state = dragState.current;
    if (!state || state.id !== e.pointerId) return;
    if (!cancelled && state.dragged) {
      const nextChecked = state.pos >= 0.5;
      if (nextChecked !== checked) {
        onCheckedChange?.(nextChecked);
      }
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 80);
    }
    dragState.current = null;
    setDragPos(null);
    setPressed(false);
  };

  const handleClick = () => {
    if (disabled || suppressClick.current) return;
    onCheckedChange?.(!checked);
  };

  const inlineVars: React.CSSProperties =
    dragPos !== null ? ({ '--switch-pos': String(dragPos) } as React.CSSProperties) : {};

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`miuix-switch${pressed ? ' is-pressed' : ''}${className ? ` ${className}` : ''}`}
      style={{ ...inlineVars, ...style }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishDrag(e, false)}
      onPointerCancel={(e) => finishDrag(e, true)}
      onClick={handleClick}
    />
  );
};
