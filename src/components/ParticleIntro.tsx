import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { me } from '../data/portfolio';

interface ParticleIntroProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  color: string;
  alpha: number;
  angle: number;
  radius: number;
  spin: number;
}

const PALETTE = ['#FFFFFF', '#FFFBEB', '#FDE68A', '#BAE6FD', '#38BDF8', '#FF6B4A'];

function sampleTextPoints(
  text: string,
  width: number,
  height: number,
  maxPoints: number
): { x: number; y: number }[] {
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  const fontSize = Math.min(width * 0.21, height * 0.34, 230);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `900 ${fontSize}px "Bebas Neue", Impact, "Arial Narrow", sans-serif`;
  ctx.fillText(text, width / 2, height * 0.44);

  const img = ctx.getImageData(0, 0, width, height).data;
  const step = Math.max(4, Math.floor(Math.sqrt((width * height) / 42000)));
  const pts: { x: number; y: number }[] = [];

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (img[(y * width + x) * 4 + 3] > 128) {
        pts.push({ x, y });
      }
    }
  }

  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  return pts.slice(0, maxPoints);
}

export default function ParticleIntro({ onComplete }: ParticleIntroProps) {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const phaseRef = useRef<1 | 2 | 3>(reduced ? 3 : 1);
  const [phase, setPhase] = useState<1 | 2 | 3>(reduced ? 3 : 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKey);
    if (reduced) {
      return () => window.removeEventListener('keydown', onKey);
    }

    const t1 = window.setTimeout(() => {
      phaseRef.current = 2;
      setPhase(2);
    }, 1000);
    const t2 = window.setTimeout(() => {
      phaseRef.current = 3;
      setPhase(3);
    }, 3000);

    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete, reduced]);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let alive = true;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let particles: Particle[] = [];
    const COUNT = w < 640 ? 1100 : 2200;

    const assignTargets = () => {
      const textPts = sampleTextPoints('ILAM BHARATHI', w, h, COUNT);
      if (textPts.length === 0) return;
      for (let i = 0; i < particles.length; i++) {
        const target = textPts[i % textPts.length];
        particles[i].tx = target.x + (Math.random() - 0.5) * 2.2;
        particles[i].ty = target.y + (Math.random() - 0.5) * 2.2;
      }
    };

    const buildParticles = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = w / 2;
      const cy = h * 0.44;
      const textPts = sampleTextPoints('ILAM BHARATHI', w, h, COUNT);

      particles = Array.from({ length: COUNT }, (_, i) => {
        // Dense glowing core + wide cosmic stardust disk (like reference)
        const angle = Math.random() * Math.PI * 2;
        const spread = Math.pow(Math.random(), 0.72) * Math.max(w, h) * 0.58;
        const target =
          textPts.length > 0
            ? textPts[i % textPts.length]
            : { x: cx + Math.cos(angle) * spread * 0.4, y: cy + Math.sin(angle) * spread * 0.25 };
        return {
          x: cx + Math.cos(angle) * spread,
          y: cy + Math.sin(angle) * spread * 0.66,
          vx: 0,
          vy: 0,
          tx: target.x + (Math.random() - 0.5) * 2.2,
          ty: target.y + (Math.random() - 0.5) * 2.2,
          size: Math.random() * 2.1 + 0.85,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          alpha: Math.random() * 0.6 + 0.4,
          angle,
          radius: spread,
          spin: (Math.random() * 0.008 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
        };
      });
    };

    buildParticles();

    // Re-sample points crisply once Bebas Neue finishes loading without delaying first frame!
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (alive) assignTargets();
      });
    }

    const onResize = () => buildParticles();
    const onMove = (e: PointerEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);

    let tick = 0;
    const render = () => {
      if (!alive) return;
      tick += 0.016;
      const mode = phaseRef.current;
      const cx = w / 2;
      const cy = h * 0.44;
      const m = mouseRef.current;

      // Subtle motion trail
      ctx.fillStyle = mode === 1 ? 'rgba(8, 9, 13, 0.28)' : 'rgba(8, 9, 13, 0.38)';
      ctx.fillRect(0, 0, w, h);

      // Luminous warm-gold/cyan core flare
      const glowR = mode === 1 ? Math.min(w, h) * 0.36 : Math.min(w, h) * 0.28;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      grad.addColorStop(0, mode === 1 ? 'rgba(255, 250, 220, 0.34)' : 'rgba(255, 244, 196, 0.16)');
      grad.addColorStop(0.28, mode === 1 ? 'rgba(253, 230, 138, 0.16)' : 'rgba(56, 189, 248, 0.12)');
      grad.addColorStop(0.65, 'rgba(56, 189, 248, 0.05)');
      grad.addColorStop(1, 'rgba(8, 9, 13, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - glowR, cy - glowR, glowR * 2, glowR * 2);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (mode === 1) {
          // Swirl dense galactic vortex
          p.angle += p.spin * 2.2;
          const swirlR = p.radius * 0.85;
          const gx = cx + Math.cos(p.angle) * swirlR;
          const gy = cy + Math.sin(p.angle) * swirlR * 0.62;
          p.vx = (p.vx + (gx - p.x) * 0.045) * 0.82;
          p.vy = (p.vy + (gy - p.y) * 0.045) * 0.82;
        } else if (mode === 2) {
          // Magnetic coalesce into crisp "ILAM BHARATHI"
          const jitterX = Math.sin(tick * 3.2 + i) * 0.45;
          const jitterY = Math.cos(tick * 2.8 + i) * 0.45;
          p.vx = (p.vx + (p.tx + jitterX - p.x) * 0.11) * 0.76;
          p.vy = (p.vy + (p.ty + jitterY - p.y) * 0.11) * 0.76;
        } else {
          // Ambient drift ring framing the portrait reveal
          p.angle += p.spin * 0.75;
          const hx = cx + Math.cos(p.angle) * (p.radius * 0.88 + 90);
          const hy = cy + Math.sin(p.angle) * (p.radius * 0.58 + 50);
          p.vx = (p.vx + (hx - p.x) * 0.022) * 0.88;
          p.vy = (p.vy + (hy - p.y) * 0.022) * 0.88;
        }

        if (m.active) {
          const dx = p.x - m.x;
          const dy = p.y - m.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 18000 && dist2 > 1) {
            const dist = Math.sqrt(dist2);
            const force = (1 - dist / 134) * 4.6;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        ctx.globalAlpha = mode === 3 ? p.alpha * 0.62 : p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(render);
    };

    // Start rendering IMMEDIATELY on frame 1!
    rafId = window.requestAnimationFrame(render);

    return () => {
      alive = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-bg"
      role="dialog"
      aria-label="Ilam Bharathi — Particle introduction"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      <div className="pointer-events-none absolute left-5 top-6 z-20 hidden sm:flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-mute">
        <span className="h-2 w-2 rounded-full bg-cine animate-pulse" />
        <span>
          {phase === 1
            ? 'IGNITING SILICON CORE'
            : phase === 2
            ? 'ASSEMBLING IDENTITY'
            : 'READY TO EXPLORE'}
        </span>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="btn ghost absolute right-5 top-5 z-20 !py-2 !px-4 !text-xs uppercase tracking-[0.16em]"
      >
        Skip Intro
      </button>

      {phase < 3 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          className="pointer-events-none relative z-10 mt-[52vh] font-mono text-[0.7rem] tracking-[0.26em] text-hi uppercase"
        >
          {phase === 1 ? 'MOVE CURSOR TO DISTURB PARTICLES' : 'THE ENGINEERING SERIES'}
        </motion.p>
      )}

      {phase === 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center px-6 text-center"
        >
          <div className="relative h-64 w-52 sm:h-80 sm:w-64 md:h-[22rem] md:w-72">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,77,46,0.34)_0%,rgba(56,189,248,0.22)_48%,transparent_72%)] blur-2xl"
            />
            <motion.img
              src={me.portraitCutout}
              alt="Ilam Bharathi M"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24, clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: reduced ? 0.15 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="portrait-blend relative h-full w-full object-contain object-bottom drop-shadow-[0_22px_40px_rgba(0,0,0,0.9)]"
            />
          </div>

          <p className="font-mono -mt-2 text-[0.68rem] tracking-[0.28em] text-[#FF5A36]">
            {me.seriesLabel}
          </p>
          <h1 className="font-display mt-1 text-5xl sm:text-7xl tracking-[0.06em] text-ink leading-none">
            ILAM BHARATHI
          </h1>
          <p className="mt-2 font-mono text-xs sm:text-sm tracking-[0.24em] text-mute">
            {me.tagline}
          </p>

          <button
            type="button"
            autoFocus
            onClick={onComplete}
            className="btn cine mt-7 !px-8 !py-3.5 !text-xs uppercase tracking-[0.2em]"
          >
            Enter Portfolio <ArrowRight size={16} />
          </button>
        </motion.div>
      )}
    </div>
  );
}
