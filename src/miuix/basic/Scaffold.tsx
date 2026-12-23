import React, { useCallback, useEffect, useRef, useState } from 'react';
import { TOP_APP_BAR_COLLAPSE_DISTANCE } from './TopAppBar';

export interface ScaffoldProps {
  topBar?: (scrollTop: number, overscrollY: number) => React.ReactNode;
  /** Expanded topBar height in px reserved as fixed top padding on scroll content (prevents layout jitter) */
  topBarHeight?: number;
  bottomBar?: React.ReactNode;
  floatingBottomBar?: boolean;
  floatingActionButton?: React.ReactNode;
  floatingToolbar?: React.ReactNode;
  /** Automatically snap TopAppBar out of intermediate states (0 < scrollTop < collapseDistance) */
  snapTopAppBar?: boolean;
  /** Enable HyperOS rubber-band overscroll elasticity at both top and bottom edges */
  enableOverscroll?: boolean;
  collapseDistance?: number;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  contentStyle?: React.CSSProperties;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

const MAX_OVERSCROLL = 84;

function rubberBand(raw: number): number {
  const sign = raw < 0 ? -1 : 1;
  const abs = Math.abs(raw);
  return sign * MAX_OVERSCROLL * (1 - Math.exp(-abs / 160));
}

export const Scaffold: React.FC<ScaffoldProps> = ({
  topBar,
  topBarHeight = 98,
  bottomBar,
  floatingBottomBar = true,
  floatingActionButton,
  floatingToolbar,
  snapTopAppBar = true,
  enableOverscroll = true,
  collapseDistance = TOP_APP_BAR_COLLAPSE_DISTANCE,
  children,
  className,
  style,
  contentStyle,
  scrollRef,
}) => {
  const internalRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [overscrollY, setOverscrollY] = useState(0);

  const snapRafRef = useRef<number | null>(null);
  const bounceRafRef = useRef<number | null>(null);
  const snapIdleTimerRef = useRef<number | null>(null);
  const wheelBounceTimerRef = useRef<number | null>(null);
  const isPointerDownRef = useRef(false);
  const dragAnchorYRef = useRef<number | null>(null);
  const dragEdgeRef = useRef<'top' | 'bottom' | null>(null);
  const overscrollValRef = useRef(0);
  const wheelAccumRef = useRef(0);

  const setMainRef = useCallback(
    (node: HTMLDivElement | null) => {
      internalRef.current = node;
      if (scrollRef) {
        (scrollRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    },
    [scrollRef],
  );

  const cancelSnap = useCallback(() => {
    if (snapRafRef.current !== null) {
      cancelAnimationFrame(snapRafRef.current);
      snapRafRef.current = null;
    }
    if (snapIdleTimerRef.current !== null) {
      window.clearTimeout(snapIdleTimerRef.current);
      snapIdleTimerRef.current = null;
    }
  }, []);

  const cancelBounce = useCallback(() => {
    if (bounceRafRef.current !== null) {
      cancelAnimationFrame(bounceRafRef.current);
      bounceRafRef.current = null;
    }
    if (wheelBounceTimerRef.current !== null) {
      window.clearTimeout(wheelBounceTimerRef.current);
      wheelBounceTimerRef.current = null;
    }
  }, []);

  /**
   * Spring-snap TopAppBar out of intermediate state (0 < scrollTop < collapseDistance)
   */
  const settleTopAppBar = useCallback(() => {
    if (!snapTopAppBar || isPointerDownRef.current) return;
    const el = internalRef.current;
    if (!el) return;

    const current = el.scrollTop;
    if (current <= 0.5 || current >= collapseDistance - 0.5) return;

    const target = current < collapseDistance * 0.5 ? 0 : collapseDistance;
    cancelSnap();

    let pos = current;
    let vel = 0;
    const stiffness = 360;
    const damping = 32;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const force = -stiffness * (pos - target) - damping * vel;
      vel += force * dt;
      pos += vel * dt;

      if (Math.abs(pos - target) < 0.35 && Math.abs(vel) < 8) {
        el.scrollTop = target;
        setScrollTop(target);
        snapRafRef.current = null;
        return;
      }

      const clamped = Math.max(0, pos);
      el.scrollTop = clamped;
      setScrollTop(clamped);
      snapRafRef.current = requestAnimationFrame(step);
    };

    snapRafRef.current = requestAnimationFrame(step);
  }, [snapTopAppBar, collapseDistance, cancelSnap]);

  /**
   * Spring-bounce bidirectional overscrollY (positive = top, negative = bottom) back to 0
   */
  const springBackOverscroll = useCallback(() => {
    cancelBounce();
    let pos = overscrollValRef.current;
    if (Math.abs(pos) < 0.4) {
      overscrollValRef.current = 0;
      wheelAccumRef.current = 0;
      setOverscrollY(0);
      return;
    }
    let vel = 0;
    const stiffness = 300;
    const damping = 26;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const force = -stiffness * pos - damping * vel;
      vel += force * dt;
      pos += vel * dt;

      if (Math.abs(pos) < 0.3 && Math.abs(vel) < 8) {
        overscrollValRef.current = 0;
        wheelAccumRef.current = 0;
        setOverscrollY(0);
        bounceRafRef.current = null;
        return;
      }

      overscrollValRef.current = pos;
      setOverscrollY(pos);
      bounceRafRef.current = requestAnimationFrame(step);
    };
    bounceRafRef.current = requestAnimationFrame(step);
  }, [cancelBounce]);

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const top = e.currentTarget.scrollTop;
      setScrollTop(top);

      if (snapTopAppBar && snapRafRef.current === null && !isPointerDownRef.current) {
        if (snapIdleTimerRef.current !== null) window.clearTimeout(snapIdleTimerRef.current);
        if (top > 0.5 && top < collapseDistance - 0.5) {
          snapIdleTimerRef.current = window.setTimeout(() => {
            settleTopAppBar();
          }, 110);
        }
      }
    },
    [snapTopAppBar, collapseDistance, settleTopAppBar],
  );

  // Bidirectional wheel overscroll at top and bottom edges
  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      cancelSnap();
      if (!enableOverscroll) return;
      const el = internalRef.current;
      if (!el) return;

      const atTop = el.scrollTop <= 0;
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      const atBottom = el.scrollTop >= maxScroll - 1;

      if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
        cancelBounce();
        wheelAccumRef.current += -e.deltaY * 0.55;
        const next = rubberBand(wheelAccumRef.current);
        overscrollValRef.current = next;
        setOverscrollY(next);

        wheelBounceTimerRef.current = window.setTimeout(() => {
          springBackOverscroll();
        }, 90);
      } else if (Math.abs(overscrollValRef.current) > 0.5) {
        springBackOverscroll();
      }
    },
    [cancelSnap, enableOverscroll, cancelBounce, springBackOverscroll],
  );

  // Bidirectional pointer/touch drag overscroll at top and bottom edges
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      isPointerDownRef.current = true;
      cancelSnap();
      cancelBounce();
      const el = internalRef.current;
      if (!el || !enableOverscroll) {
        dragAnchorYRef.current = null;
        dragEdgeRef.current = null;
        return;
      }
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      if (el.scrollTop <= 0) {
        dragAnchorYRef.current = e.clientY;
        dragEdgeRef.current = 'top';
      } else if (el.scrollTop >= maxScroll - 1) {
        dragAnchorYRef.current = e.clientY;
        dragEdgeRef.current = 'bottom';
      } else {
        dragAnchorYRef.current = null;
        dragEdgeRef.current = null;
      }
    },
    [cancelSnap, cancelBounce, enableOverscroll],
  );

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || dragAnchorYRef.current === null || !dragEdgeRef.current) return;
    const dy = e.clientY - dragAnchorYRef.current;
    if (dragEdgeRef.current === 'top' && dy > 0) {
      const next = rubberBand(dy);
      overscrollValRef.current = next;
      setOverscrollY(next);
    } else if (dragEdgeRef.current === 'bottom' && dy < 0) {
      const next = rubberBand(dy);
      overscrollValRef.current = next;
      setOverscrollY(next);
    }
  }, []);

  const handlePointerUp = useCallback(() => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    dragAnchorYRef.current = null;
    dragEdgeRef.current = null;
    if (Math.abs(overscrollValRef.current) > 0.5) {
      springBackOverscroll();
    }
    settleTopAppBar();
  }, [springBackOverscroll, settleTopAppBar]);

  useEffect(() => {
    const el = internalRef.current;
    if (!el) return;
    const onScrollEnd = () => settleTopAppBar();
    el.addEventListener('scrollend', onScrollEnd);
    return () => {
      el.removeEventListener('scrollend', onScrollEnd);
      cancelSnap();
      cancelBounce();
    };
  }, [settleTopAppBar, cancelSnap, cancelBounce]);

  const topBarNode = topBar?.(scrollTop, overscrollY);

  return (
    <div
      className={`miuix-surface${className ? ` ${className}` : ''}`}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        ...style,
      }}
    >
      {topBarNode && (
        <div
          style={{
            position: 'absolute',
            zIndex: 15,
            top: 0,
            left: 0,
            right: 0,
            pointerEvents: 'none',
          }}
        >
          {topBarNode}
        </div>
      )}

      <main
        ref={setMainRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          overscrollBehavior: 'contain',
          scrollbarWidth: 'none',
          paddingTop: topBarNode ? `${topBarHeight}px` : 0,
          paddingBottom: bottomBar ? (floatingBottomBar ? 96 : 16) : 24,
          ...contentStyle,
        }}
      >
        <div
          style={{
            transform: overscrollY !== 0 ? `translate3d(0, ${overscrollY.toFixed(2)}px, 0)` : undefined,
            willChange: overscrollY !== 0 ? 'transform' : undefined,
          }}
        >
          {children}
        </div>
      </main>

      {floatingToolbar && (
        <div
          style={{
            position: 'absolute',
            zIndex: 18,
            left: '50%',
            bottom: bottomBar ? (floatingBottomBar ? 90 : 72) : 20,
            transform: 'translateX(-50%)',
          }}
        >
          {floatingToolbar}
        </div>
      )}

      {floatingActionButton && (
        <div
          style={{
            position: 'absolute',
            zIndex: 19,
            right: 20,
            bottom: bottomBar ? (floatingBottomBar ? 92 : 76) : 24,
          }}
        >
          {floatingActionButton}
        </div>
      )}

      {bottomBar &&
        (floatingBottomBar ? (
          <div
            style={{
              position: 'absolute',
              zIndex: 20,
              left: 16,
              right: 16,
              bottom: 18,
              pointerEvents: 'auto',
            }}
          >
            {bottomBar}
          </div>
        ) : (
          <div style={{ flexShrink: 0, zIndex: 20 }}>{bottomBar}</div>
        ))}
    </div>
  );
};
