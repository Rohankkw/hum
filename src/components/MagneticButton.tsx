import { useRef, type PointerEvent, type ReactNode } from 'react';
import { isDesktopPointerViewport, prefersReducedMotion } from '../animations/motion';

interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Fine-pointer magnetic offset (±6px X / ±4px Y).
 * Measures the static outer wrapper on pointerenter so tracking never suffers
 * coordinate feedback jitter or restarts a CSS transition on every pointermove.
 */
export function MagneticWrap({
  children,
  className = 'inline-block',
  strength = 0.18,
}: MagneticWrapProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<{ cx: number; cy: number } | null>(null);

  const handlePointerEnter = () => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || !isDesktopPointerViewport() || prefersReducedMotion()) {
      boundsRef.current = null;
      return;
    }
    const rect = outer.getBoundingClientRect();
    boundsRef.current = {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
    };
    inner.style.transition = 'none';
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const inner = innerRef.current;
    const bounds = boundsRef.current;
    if (!inner || !bounds) return;
    const dx = Math.max(-6, Math.min(6, (e.clientX - bounds.cx) * strength));
    const dy = Math.max(-4, Math.min(4, (e.clientY - bounds.cy) * strength));
    inner.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    boundsRef.current = null;
    const inner = innerRef.current;
    if (!inner) return;
    inner.style.transition = 'transform 220ms cubic-bezier(0.23, 1, 0.32, 1)';
    inner.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={outerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
