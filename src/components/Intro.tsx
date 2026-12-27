import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface IntroProps {
  done: () => void;
}

export default function Intro({ done }: IntroProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(done, reduced ? 500 : 2500);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') done();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [done, reduced]);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.15 : 0.45, delay: reduced ? 0 : delay, ease: 'easeOut' },
  });

  return (
    <div
      className="fixed inset-0 z-50 grid place-content-center bg-bg die-grid p-6 text-center overflow-hidden"
      role="dialog"
      aria-label="Portfolio introduction"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12)_0%,transparent_60%)]"
      />
      <div className="relative flex flex-col items-center">
        <motion.div
          {...fadeUp(0.1)}
          className="relative grid h-24 w-24 place-items-center rounded-2xl border border-accent/50 bg-card shadow-[0_0_50px_-12px_rgba(56,189,248,0.45)]"
        >
          <span className="font-head text-4xl font-bold tracking-tight text-accent">IB</span>
          <span aria-hidden="true" className="absolute -left-2 top-4 h-1 w-2 rounded-l bg-accent/60" />
          <span aria-hidden="true" className="absolute -left-2 bottom-4 h-1 w-2 rounded-l bg-accent/60" />
          <span aria-hidden="true" className="absolute -right-2 top-4 h-1 w-2 rounded-r bg-accent/60" />
          <span aria-hidden="true" className="absolute -right-2 bottom-4 h-1 w-2 rounded-r bg-accent/60" />
        </motion.div>

        <motion.h1
          {...fadeUp(0.6)}
          className="mt-6 text-3xl sm:text-4xl font-bold tracking-[0.08em] text-ink"
        >
          ILAM BHARATHI M
        </motion.h1>

        <motion.p
          {...fadeUp(1.15)}
          className="mt-2 font-mono text-xs sm:text-sm tracking-[0.18em] text-hi"
        >
          ENGINEERING BEYOND SILICON.
        </motion.p>

        <motion.div {...fadeUp(0.25)} className="mt-8 flex items-center gap-3">
          <button autoFocus className="btn" onClick={done}>
            Skip intro
          </button>
        </motion.div>
      </div>
    </div>
  );
}
