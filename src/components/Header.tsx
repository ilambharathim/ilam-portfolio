import { useEffect, useState } from 'react';
import { Menu, SlidersHorizontal, X } from 'lucide-react';
import { me } from '../data/portfolio';

export type VisitorProfile = 'RECRUITER' | 'ENGINEER' | 'RESEARCHER';

const profileOrder: VisitorProfile[] = ['RECRUITER', 'ENGINEER', 'RESEARCHER'];

interface HeaderProps {
  profile: VisitorProfile;
  onChangeProfile: (p: VisitorProfile) => void;
  onOpenResume: () => void;
}

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'RESEARCH', href: '#research' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'ACHIEVEMENTS', href: '#achievements' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Header({ profile, onChangeProfile, onOpenResume }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const cycleProfile = () => {
    const idx = profileOrder.indexOf(profile);
    onChangeProfile(profileOrder[(idx + 1) % profileOrder.length]);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-bg/92 border-b border-white/10 backdrop-blur-xl'
          : 'bg-gradient-to-b from-bg/90 via-bg/55 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-4 px-5 py-3.5">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 group"
          aria-label="Ilam Bharathi — The Engineering Series home"
        >
          <span className="font-display text-2xl sm:text-3xl tracking-[0.06em] text-cine leading-none">
            IB
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-base tracking-[0.12em] text-ink">
              ILAM BHARATHI
            </span>
            <span className="font-mono text-[0.55rem] tracking-[0.22em] text-mute">
              {me.seriesLabel}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-[0.72rem] font-medium tracking-[0.12em]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-mute transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Sleek inline view-mode cycler (replaces blocking gate page) */}
          <button
            type="button"
            onClick={cycleProfile}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-card/80 pl-1.5 pr-3 py-1 font-mono text-[0.65rem] tracking-[0.12em] text-ink transition-colors hover:border-accent/60 cursor-pointer whitespace-nowrap"
            title="Click to cycle section priority: Recruiter → Engineer → Researcher"
          >
            <img
              src={me.portraitEditorial}
              alt=""
              className="h-6 w-6 rounded-full object-cover object-[50%_20%]"
            />
            <span>{profile}</span>
            <SlidersHorizontal size={11} className="text-accent" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="btn !p-2 xl:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-bg2/98 backdrop-blur-xl px-5 py-5 xl:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg border border-white/5 bg-card/60 px-3 py-2.5 font-mono text-[0.72rem] tracking-[0.1em] text-ink transition-colors hover:border-accent/50 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              className="btn !py-2 !px-3.5 !text-xs flex-1"
              onClick={cycleProfile}
            >
              <SlidersHorizontal size={13} className="text-accent" />
              View: {profile}
            </button>
            <button
              type="button"
              className="btn primary !py-2 !px-4 !text-xs"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
            >
              Resume PDF
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
