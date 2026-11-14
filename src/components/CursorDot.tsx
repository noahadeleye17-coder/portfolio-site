import React, { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], input, .tool, .tab-btn';
const DOT = 14; // idle dot size
const PAD = 6; // how far the sticker outline extends past a hovered element

/**
 * Sticker-dot cursor companion: the native cursor stays, but a soft yellow
 * dot trails it with a springy lag and stretches over anything clickable
 * like a sticker outline. Mouse-only; skipped for touch and reduced motion.
 */
export const CursorDot: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let hovered: Element | null = null;
    let pressed = false;
    let visible = false;
    let raf = 0;

    // current rendered box, lerped toward the target each frame
    const cur = { x: -100, y: -100, w: DOT, h: DOT, r: DOT };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
      }
    };
    const onOver = (e: MouseEvent) => {
      hovered = (e.target as Element).closest?.(INTERACTIVE) ?? null;
    };
    const onLeave = () => {
      visible = false;
      dot.style.opacity = '0';
    };
    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };

    const frame = () => {
      let tx: number, ty: number, tw: number, th: number, tr: number;
      if (hovered && hovered.isConnected) {
        const rect = hovered.getBoundingClientRect();
        tx = rect.left - PAD;
        ty = rect.top - PAD;
        tw = rect.width + PAD * 2;
        th = rect.height + PAD * 2;
        const style = getComputedStyle(hovered);
        const br = parseFloat(style.borderRadius);
        tr = Number.isFinite(br) ? Math.min(br + PAD, th / 2) : 14;
      } else {
        const size = pressed ? DOT * 0.7 : DOT;
        tx = mouseX - size / 2;
        ty = mouseY - size / 2;
        tw = size;
        th = size;
        tr = size;
      }
      const k = 0.18;
      cur.x += (tx - cur.x) * k;
      cur.y += (ty - cur.y) * k;
      cur.w += (tw - cur.w) * k;
      cur.h += (th - cur.h) * k;
      cur.r += (tr - cur.r) * k;
      dot.style.transform = `translate(${cur.x}px, ${cur.y}px)`;
      dot.style.width = `${cur.w}px`;
      dot.style.height = `${cur.h}px`;
      dot.style.borderRadius = `${cur.r}px`;
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    raf = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
};
