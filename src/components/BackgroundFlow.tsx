import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

interface FlowPreset {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
  x3: string;
  y3: string;
  speed: number;
  waveOffset: number;
}

const ROUTE_FLOW_PRESETS: Record<string, FlowPreset> = {
  '/': { x1: '72%', y1: '28%', x2: '16%', y2: '72%', x3: '48%', y3: '88%', speed: 1, waveOffset: 0 },
  '/skills': { x1: '22%', y1: '30%', x2: '82%', y2: '68%', x3: '52%', y3: '14%', speed: 1.15, waveOffset: 2.1 },
  '/projects': { x1: '68%', y1: '22%', x2: '18%', y2: '76%', x3: '82%', y3: '82%', speed: 1.1, waveOffset: 3.6 },
  '/education': { x1: '24%', y1: '48%', x2: '78%', y2: '24%', x3: '54%', y3: '86%', speed: 0.9, waveOffset: 4.9 },
  '/experience': { x1: '74%', y1: '58%', x2: '22%', y2: '24%', x3: '48%', y3: '78%', speed: 1.05, waveOffset: 6.1 },
  '/certifications': { x1: '28%', y1: '36%', x2: '76%', y2: '66%', x3: '50%', y3: '18%', speed: 0.95, waveOffset: 6.8 },
  '/contact': { x1: '50%', y1: '32%', x2: '26%', y2: '74%', x3: '76%', y3: '70%', speed: 0.85, waveOffset: 7.4 },
};

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

export function BackgroundFlow() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const presetRef = useRef<FlowPreset>(ROUTE_FLOW_PRESETS['/']);
  const themeRef = useRef(theme);

  useEffect(() => {
    presetRef.current = ROUTE_FLOW_PRESETS[pathname] ?? ROUTE_FLOW_PRESETS['/'];
  }, [pathname]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = {
      x: width * 0.5,
      y: height * 0.45,
      targetX: width * 0.5,
      targetY: height * 0.45,
    };

    const nodeCount = Math.min(48, Math.max(22, Math.floor((width * height) / 30000)));
    const nodes: NodePoint[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.2 - 0.08,
      phase: Math.random() * Math.PI * 2,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let frameId = 0;
    let time = 0;

    const drawRibbon = (
      baseY: number,
      amplitude: number,
      frequency: number,
      speed: number,
      strokeStyle: string | CanvasGradient,
      lineWidth: number,
      offset: number
    ) => {
      ctx.beginPath();
      const step = 28;
      for (let x = -step; x <= width + step; x += step) {
        const scrollShift = window.scrollY * 0.15;
        const pointerInfluence =
          Math.exp(-Math.pow((x - pointer.x) / (width * 0.28), 2)) *
          ((pointer.y - height * 0.5) * 0.08);
        const y =
          baseY +
          Math.sin(x * frequency + time * speed + offset) * amplitude +
          Math.cos(x * frequency * 0.55 - time * speed * 0.6 + offset * 1.4) * (amplitude * 0.45) +
          pointerInfluence -
          scrollShift * (offset * 0.06);
        if (x === -step) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const render = () => {
      const preset = presetRef.current;
      const isDark = themeRef.current === 'dark';
      time += prefersReduced ? 0 : 0.0085 * preset.speed;

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Royal blue in light mode, desaturated royal blue in dark mode
      const rgbPrimary = isDark ? '118, 147, 198' : '37, 99, 235';
      const rgbSecondary = isDark ? '148, 163, 184' : '29, 78, 216';
      const alphaScale = isDark ? 1.1 : 1.5;

      const ribbons = [
        { y: height * 0.26, amp: 38, freq: 0.0022, spd: 1.0, alpha: 0.24 * alphaScale, lw: 1.5, off: 0.2 },
        { y: height * 0.42, amp: 54, freq: 0.0018, spd: 0.75, alpha: 0.28 * alphaScale, lw: 1.8, off: 1.6 },
        { y: height * 0.58, amp: 44, freq: 0.0025, spd: 1.2, alpha: 0.22 * alphaScale, lw: 1.4, off: 3.1 },
        { y: height * 0.76, amp: 58, freq: 0.0016, spd: 0.68, alpha: 0.26 * alphaScale, lw: 1.6, off: 4.5 },
        { y: height * 0.88, amp: 34, freq: 0.0028, spd: 0.92, alpha: 0.18 * alphaScale, lw: 1.3, off: 5.9 },
      ];

      ribbons.forEach((ribbon, idx) => {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, `rgba(${rgbPrimary}, ${ribbon.alpha * 0.3})`);
        grad.addColorStop(0.5, `rgba(${rgbPrimary}, ${ribbon.alpha})`);
        grad.addColorStop(1, `rgba(${rgbSecondary}, ${ribbon.alpha * 0.35})`);
        drawRibbon(
          ribbon.y,
          ribbon.amp,
          ribbon.freq,
          ribbon.spd,
          grad,
          ribbon.lw,
          ribbon.off + preset.waveOffset + idx * 0.18
        );
      });

      // Delicate drifting connecting lines only (no bubbles or dots)
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(time + p.phase) * 0.15;
          p.y += p.vy + Math.cos(time * 0.8 + p.phase) * 0.12;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const lineAlpha = (1 - dist / 145) * (isDark ? 0.18 : 0.28);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgbPrimary}, ${lineAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [theme]);

  const preset = ROUTE_FLOW_PRESETS[pathname] ?? ROUTE_FLOW_PRESETS['/'];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(135deg,#c9d6e5_0%,#dde5ef_48%,#c2d1e2_100%)] dark:bg-[linear-gradient(135deg,#101214_0%,#15181b_52%,#111316_100%)] transition-colors duration-300"
    >
      {/* Subtle route-reactive ambient light drifts behind glass panels */}
      <motion.div
        animate={{ left: preset.x1, top: preset.y1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute h-[56vw] w-[56vw] max-h-[760px] max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.24)_0%,rgba(59,130,246,0.1)_48%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(118,147,198,0.13)_0%,rgba(74,98,140,0.04)_48%,transparent_72%)] blur-3xl"
      />
      <motion.div
        animate={{ left: preset.x2, top: preset.y2 }}
        transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute h-[52vw] w-[52vw] max-h-[700px] max-w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(100,116,139,0.28)_0%,rgba(148,163,184,0.12)_50%,transparent_74%)] dark:bg-[radial-gradient(circle,rgba(82,91,100,0.16)_0%,rgba(39,43,48,0.06)_50%,transparent_74%)] blur-3xl"
      />

      {/* Live flowing wave and connecting lines */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
