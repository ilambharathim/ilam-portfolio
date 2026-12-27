import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { me } from '../data/portfolio';

export type VisitorProfile = 'RECRUITER' | 'ENGINEER' | 'RESEARCHER';

interface ProfileGateProps {
  onSelect: (profile: VisitorProfile) => void;
  onReplayIntro: () => void;
}

const profileCards: {
  id: VisitorProfile;
  title: string;
  desc: string;
  ring: string;
  badge: string;
  filter: string;
  tint: string;
}[] = [
  {
    id: 'RECRUITER',
    title: 'RECRUITER',
    desc: 'Discover my professional experience and qualifications.',
    ring: 'group-hover:ring-sky-400/90 group-hover:shadow-[0_0_40px_-8px_rgba(56,189,248,0.65)]',
    badge: 'EXPERIENCE FIRST',
    filter: 'contrast(1.04) saturate(1.04)',
    tint: 'bg-gradient-to-t from-sky-500/25 via-transparent to-transparent',
  },
  {
    id: 'ENGINEER',
    title: 'ENGINEER',
    desc: 'Explore my technical projects and engineering work.',
    ring: 'group-hover:ring-indigo-400/90 group-hover:shadow-[0_0_40px_-8px_rgba(99,102,241,0.7)]',
    badge: 'PROJECTS FIRST',
    filter: 'contrast(1.08) saturate(0.95)',
    tint: 'bg-gradient-to-t from-indigo-500/30 via-transparent to-sky-500/10',
  },
  {
    id: 'RESEARCHER',
    title: 'RESEARCHER',
    desc: 'Explore my research interests and technical investigations.',
    ring: 'group-hover:ring-red-500/90 group-hover:shadow-[0_0_40px_-8px_rgba(229,9,20,0.65)]',
    badge: 'RESEARCH FIRST',
    filter: 'contrast(1.1) saturate(0.82)',
    tint: 'bg-gradient-to-t from-red-600/28 via-transparent to-transparent',
  },
];

export default function ProfileGate({ onSelect, onReplayIntro }: ProfileGateProps) {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-bg circuit-grid flex flex-col items-center justify-center px-6 py-14 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12)_0%,transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg via-bg/80 to-transparent"
      />

      {/* Brand header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative mb-10 flex flex-col items-center"
      >
        <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.28em] text-mute">
          <span className="font-display text-2xl tracking-[0.08em] text-cine">IB</span>
          <span className="h-4 w-px bg-white/20" />
          <span>{me.seriesLabel}</span>
        </div>
        <h1 className="font-display mt-5 text-5xl sm:text-6xl md:text-7xl tracking-[0.06em] text-ink">
          WHO’S EXPLORING?
        </h1>
        <p className="mt-2 max-w-md text-sm text-mute">
          Select a viewing profile to personalize the order of featured sections. You can switch anytime.
        </p>
      </motion.div>

      {/* Profile cards with real portrait avatars */}
      <div className="relative grid w-full max-w-4xl grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-8">
        {profileCards.map((card, i) => (
          <motion.button
            key={card.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(card.id)}
            className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-offset-8 rounded-2xl p-2"
          >
            <div
              className={`relative h-44 w-44 sm:h-48 sm:w-48 overflow-hidden rounded-2xl ring-2 ring-white/15 bg-card transition-all duration-300 ${card.ring}`}
            >
              <img
                src={me.portraitEditorial}
                alt={`Ilam Bharathi M — ${card.title} profile`}
                style={{ filter: card.filter }}
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-105"
              />
              <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${card.tint}`} />
              <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-bg/85 px-2.5 py-0.5 font-mono text-[0.6rem] tracking-[0.14em] text-ink backdrop-blur-sm">
                {card.badge}
              </span>
            </div>

            <strong className="font-display mt-5 text-3xl tracking-[0.08em] text-ink transition-colors group-hover:text-accent">
              {card.title}
            </strong>
            <span className="mt-1.5 max-w-[14.5rem] text-xs sm:text-sm text-mute leading-relaxed">
              {card.desc}
            </span>
          </motion.button>
        ))}
      </div>

      <button
        type="button"
        onClick={onReplayIntro}
        className="btn ghost relative mt-12 !py-2 !px-4 !text-xs uppercase tracking-[0.14em]"
      >
        <RotateCcw size={13} /> Replay Intro
      </button>
    </main>
  );
}
