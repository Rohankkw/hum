import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../animations/motion';

type StudyFocus = 'all' | 'kandivali' | 'borivali';

function StaticElevationFallback() {
  return (
    <div className="flex h-full w-full flex-col justify-between border border-[#B08D57]/30 bg-[#141311] p-6 text-[#F6EEE1]">
      <div className="flex items-center justify-between border-b border-[#B08D57]/25 pb-3 text-xs tracking-[0.16em] text-[#C8C1B4] uppercase">
        <span>Architectural Massing Study</span>
        <span className="text-[#B08D57]">Mumbai</span>
      </div>
      <svg
        viewBox="0 0 280 220"
        fill="none"
        aria-label="Architectural tower elevation diagram"
        className="mx-auto my-4 h-48 w-full max-w-[260px]"
      >
        <line x1="20" y1="200" x2="260" y2="200" stroke="#B08D57" strokeWidth="1" />
        <rect x="64" y="54" width="62" height="146" stroke="#B08D57" strokeWidth="1.2" />
        <rect x="142" y="28" width="74" height="172" stroke="#F6EEE1" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1="84" y1="54" x2="84" y2="200" stroke="#B08D57" strokeOpacity="0.35" />
        <line x1="104" y1="54" x2="104" y2="200" stroke="#B08D57" strokeOpacity="0.35" />
        <line x1="166" y1="28" x2="166" y2="200" stroke="#F6EEE1" strokeOpacity="0.25" />
        <line x1="190" y1="28" x2="190" y2="200" stroke="#F6EEE1" strokeOpacity="0.25" />
        {[70, 96, 122, 148, 174].map((y) => (
          <line key={y} x1="64" y1={y} x2="216" y2={y} stroke="#B08D57" strokeOpacity="0.22" />
        ))}
      </svg>
      <div className="flex items-center justify-between border-t border-[#B08D57]/25 pt-3 text-xs text-[#C8C1B4]">
        <span>Structural Proportion</span>
        <span>Kandivali · Borivali</span>
      </div>
    </div>
  );
}

export function ArchitecturalMassingCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<StudyFocus>('all');
  const [focus, setFocus] = useState<StudyFocus>('all');
  const [useStaticFallback, setUseStaticFallback] = useState(true);

  useEffect(() => {
    focusRef.current = focus;
  }, [focus]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateCapability = () => {
      const isNarrow = window.innerWidth < 768;
      const lowPower =
        navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 2;
      if (isNarrow || lowPower || prefersReducedMotion()) {
        setUseStaticFallback(true);
        return;
      }

      let canvasTest: HTMLCanvasElement | null = document.createElement('canvas');
      const gl = canvasTest.getContext('webgl2') || canvasTest.getContext('webgl');
      canvasTest = null;
      setUseStaticFallback(!gl);
    };

    evaluateCapability();
    motionQuery.addEventListener('change', evaluateCapability);
    window.addEventListener('resize', evaluateCapability);
    return () => {
      motionQuery.removeEventListener('change', evaluateCapability);
      window.removeEventListener('resize', evaluateCapability);
    };
  }, []);

  useEffect(() => {
    if (useStaticFallback || !containerRef.current) return;

    let cancelled = false;
    let frameId = 0;
    let isVisible = true;
    let cleanupFn: (() => void) | undefined;

    import('three').then((THREE) => {
      if (cancelled || !containerRef.current) return;

      const el = containerRef.current;
      const width = el.clientWidth || 360;
      const height = el.clientHeight || 320;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
      camera.position.set(4.8, 3.2, 6.2);
      camera.lookAt(0, 0.3, 0);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(width, height);
      el.innerHTML = '';
      el.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const kandivaliMat = new THREE.LineBasicMaterial({
        color: 0xb08d57,
        transparent: true,
        opacity: 0.85,
      });
      const borivaliMat = new THREE.LineBasicMaterial({
        color: 0xf6eee1,
        transparent: true,
        opacity: 0.45,
      });
      const plinthMat = new THREE.LineBasicMaterial({
        color: 0xb08d57,
        transparent: true,
        opacity: 0.6,
      });

      const edgeGeometries: Array<InstanceType<typeof THREE.EdgesGeometry>> = [];

      const addWireTower = (
        w: number,
        h: number,
        d: number,
        x: number,
        z: number,
        mat: InstanceType<typeof THREE.LineBasicMaterial>
      ) => {
        const box = new THREE.BoxGeometry(w, h, d);
        const edges = new THREE.EdgesGeometry(box);
        edgeGeometries.push(edges);
        const lines = new THREE.LineSegments(edges, mat);
        lines.position.set(x, h / 2 - 1.1, z);
        group.add(lines);
        box.dispose();
      };

      addWireTower(1.15, 2.7, 0.95, -1.25, 0.25, kandivaliMat);
      addWireTower(1.25, 3.4, 1.05, 0.05, -0.15, kandivaliMat);
      addWireTower(1.0, 2.35, 0.9, 1.35, 0.35, borivaliMat);
      addWireTower(4.1, 0.32, 2.2, 0.05, 0.1, plinthMat);

      let baseRotY = 0.35;
      let pointerOffsetY = 0;
      let pointerOffsetX = 0.04;
      let lastTime = performance.now();

      const onPointerMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        pointerOffsetY = nx * 0.42;
        pointerOffsetX = 0.04 + ny * 0.14;
      };

      const onPointerLeave = () => {
        pointerOffsetY = 0;
        pointerOffsetX = 0.04;
      };

      const onResize = () => {
        if (!el) return;
        const w = el.clientWidth || 360;
        const h = el.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const startLoop = () => {
        if (frameId || cancelled || !isVisible) return;
        lastTime = performance.now();
        const tick = (now: number) => {
          if (cancelled || !isVisible) {
            frameId = 0;
            return;
          }
          frameId = requestAnimationFrame(tick);
          const dt = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;

          // Frame-rate independent rotation & damping
          baseRotY += 0.08 * dt;
          const lerpAlpha = 1 - Math.exp(-3.6 * dt);
          group.rotation.y += (baseRotY + pointerOffsetY - group.rotation.y) * lerpAlpha;
          group.rotation.x += (pointerOffsetX - group.rotation.x) * lerpAlpha;

          const activeFocus = focusRef.current;
          kandivaliMat.opacity +=
            ((activeFocus === 'borivali' ? 0.22 : 0.9) - kandivaliMat.opacity) * lerpAlpha;
          borivaliMat.opacity +=
            ((activeFocus === 'kandivali' ? 0.2 : 0.72) - borivaliMat.opacity) * lerpAlpha;

          renderer.render(scene, camera);
        };
        frameId = requestAnimationFrame(tick);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? false;
          if (isVisible) {
            startLoop();
          } else if (frameId) {
            cancelAnimationFrame(frameId);
            frameId = 0;
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(el);

      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('resize', onResize);
      startLoop();

      cleanupFn = () => {
        observer.disconnect();
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('resize', onResize);
        cancelAnimationFrame(frameId);
        edgeGeometries.forEach((g) => g.dispose());
        renderer.dispose();
        kandivaliMat.dispose();
        borivaliMat.dispose();
        plinthMat.dispose();
      };
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      cleanupFn?.();
    };
  }, [useStaticFallback]);

  if (useStaticFallback) {
    return <StaticElevationFallback />;
  }

  return (
    <div className="relative flex h-full min-h-[300px] w-full flex-col border border-[#B08D57]/35 bg-[#141311]">
      <div
        ref={containerRef}
        className="flex-1 min-h-[260px] w-full"
        aria-label="Interactive 3D architectural massing study of HUM Developers residential volumes"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#B08D57]/25 bg-[#141311]/95 px-4 py-2.5 text-[11px] tracking-[0.12em] text-[#C8C1B4] uppercase">
        <span>Massing Study</span>
        <div className="flex items-center gap-2">
          {(['all', 'kandivali', 'borivali'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFocus(item)}
              className={`btn-press border px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase cursor-pointer ${
                focus === item
                  ? 'border-[#B08D57] bg-[#B08D57] text-[#141311] font-medium'
                  : 'border-[#B08D57]/35 text-[#C8C1B4] hover:border-[#B08D57]'
              }`}
            >
              {item === 'all' ? 'All' : item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
