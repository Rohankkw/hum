import { useEffect, useRef } from 'react';
import { isDesktopPointerViewport, prefersReducedMotion } from '../animations/motion';

/**
 * Desktop-only contextual cursor follower for architectural plates and links.
 * Runs rAF strictly while visible and converging toward pointer coordinates;
 * stops scheduling frames when hidden or settled (< 0.05px delta).
 */
export function ArchitecturalCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!isDesktopPointerViewport() || prefersReducedMotion()) return;

    const el = cursorRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (!visible) {
        frameId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const alpha = 1 - Math.exp(-16 * dt);
      curX += (mouseX - curX) * alpha;
      curY += (mouseY - curY) * alpha;

      const settled =
        Math.abs(mouseX - curX) <= 0.05 && Math.abs(mouseY - curY) <= 0.05;
      if (settled) {
        curX = mouseX;
        curY = mouseY;
      }

      el.style.transform = `translate3d(${curX + 14}px, ${curY + 14}px, 0)`;

      if (!settled) {
        frameId = requestAnimationFrame(tick);
      } else {
        frameId = 0;
      }
    };

    const ensureLoop = () => {
      if (!frameId && visible) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const updateLabelFromTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const carrier = target.closest<HTMLElement>('[data-cursor-label]');
      const nextLabel = carrier?.getAttribute('data-cursor-label') ?? '';
      if (nextLabel) {
        if (textEl.textContent !== nextLabel) {
          textEl.textContent = nextLabel;
        }
        if (!visible) {
          visible = true;
          curX = mouseX;
          curY = mouseY;
          el.style.transform = `translate3d(${curX + 14}px, ${curY + 14}px, 0)`;
          el.style.opacity = '1';
        }
        ensureLoop();
      } else if (visible) {
        visible = false;
        el.style.opacity = '0';
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      updateLabelFromTarget(e.target);
      ensureLoop();
    };

    const onPointerLeaveWindow = () => {
      visible = false;
      el.style.opacity = '0';
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeaveWindow);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeaveWindow);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        opacity: 0,
        transform: 'translate3d(-100px, -100px, 0)',
        transition: 'opacity 160ms cubic-bezier(0.23, 1, 0.32, 1)',
      }}
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:flex items-center gap-2 border border-[#B08D57] bg-[#141311]/95 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#F6EEE1] uppercase shadow-xl"
    >
      <span className="h-1.5 w-1.5 bg-[#B08D57]" />
      <span ref={textRef}>Explore</span>
    </div>
  );
}
