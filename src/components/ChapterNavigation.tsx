import { useEffect, useState } from 'react';
import { FileText, Menu, SlidersHorizontal, X } from 'lucide-react';
import { me } from '../data/portfolio';

export type VisitorProfile = 'RECRUITER' | 'ENGINEER' | 'RESEARCHER';

const profileOrder: VisitorProfile[] = ['RECRUITER', 'ENGINEER', 'RESEARCHER'];

export const chapters = [
  { id: 'home', code: '01', label: 'HERO' },
  { id: 'universe', code: '02', label: 'UNIVERSE' },
  { id: 'projects', code: '03', label: 'PROJECTS' },
  { id: 'experience', code: '04', label: 'EXPERIENCE' },
  { id: 'research', code: '05', label: 'RESEARCH' },
  { id: 'skills', code: '06', label: 'ARSENAL' },
  { id: 'milestones', code: '07', label: 'MILESTONES' },
  { id: 'contact', code: '08', label: 'FINALE' },
];

interface ChapterNavigationProps {
  profile: VisitorProfile;
  onChangeProfile: (p: VisitorProfile) => void;
  onOpenResume: () => void;
}

export default function ChapterNavigation({
  profile,
  onChangeProfile,
  onOpenResume,
}: ChapterNavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-aware active chapter tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [profile]);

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
      <div className="mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-5 py-3.5">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5"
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

        {/* Scroll-responsive Chapter Bar */}
        <nav
          aria-label="Documentary chapters"
          className="hidden xl:flex items-center gap-4 text-[0.68rem] font-mono tracking-[0.12em]"
        >
          {chapters.map((ch) => {
            const active = activeId === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className={`relative whitespace-nowrap py-1 transition-colors ${
                  active ? 'text-ink' : 'text-mute hover:text-ink'
                }`}
              >
                <span className={active ? 'text-accent mr-1' : 'text-white/30 mr-1'}>
                  {ch.code}
                </span>
                {ch.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF5A36] to-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={cycleProfile}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-card/80 pl-1.5 pr-3 py-1 font-mono text-[0.64rem] tracking-[0.12em] text-ink transition-colors hover:border-accent/60 cursor-pointer whitespace-nowrap"
            title="Cycle section order: Recruiter → Engineer → Researcher"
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
            onClick={onOpenResume}
            className="hidden md:inline-flex btn !py-1.5 !px-3.5 !text-[0.68rem] uppercase tracking-[0.12em]"
          >
            <FileText size={13} /> Resume
          </button>

          <button
            type="button"
            className="btn !p-2 xl:hidden"
            aria-label={menuOpen ? 'Close chapter menu' : 'Open chapter menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-chapter-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-chapter-drawer"
          aria-label="Mobile chapters"
          className="border-t border-white/10 bg-bg2/98 backdrop-blur-xl px-5 py-5 xl:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {chapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg border px-3 py-2.5 font-mono text-[0.7rem] tracking-[0.1em] transition-colors ${
                  activeId === ch.id
                    ? 'border-accent/60 bg-accent/10 text-ink'
                    : 'border-white/5 bg-card/60 text-mute hover:border-accent/40 hover:text-ink'
                }`}
              >
                <span className="text-accent mr-1.5">{ch.code}</span>
                {ch.label}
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
