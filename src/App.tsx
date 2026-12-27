import { useEffect, useRef, useState, ReactNode } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Phone,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  achievements,
  certs,
  education,
  experience,
  me,
  problemSolving,
  projects,
  quickStats,
  skills,
  Project,
  ProjectCategory,
} from './data/portfolio';
import Modal from './components/Modal';
import Intro from './components/Intro';

type SectionKey = 'experience' | 'skills' | 'achievements' | 'projects' | 'research';
type Profile = 'Recruiter' | 'Engineer' | 'Researcher';

const profiles: Record<Profile, SectionKey[]> = {
  Recruiter: ['experience', 'projects', 'skills', 'achievements', 'research'],
  Engineer: ['projects', 'skills', 'experience', 'research', 'achievements'],
  Researcher: ['research', 'projects', 'experience', 'skills', 'achievements'],
};

const profileMeta: { id: Profile; desc: string; icon: typeof Briefcase }[] = [
  { id: 'Recruiter', desc: 'Experience, impact, skills & resume', icon: Briefcase },
  { id: 'Engineer', desc: 'Projects, architectures & EDA tools', icon: Cpu },
  { id: 'Researcher', desc: 'Publication work & simulation studies', icon: Microscope },
];

const projectFilters: ('All' | ProjectCategory)[] = [
  'All',
  'VLSI & Analog',
  'RTL & Verification',
  'Edge AI & FPGA',
];

const ext = { target: '_blank', rel: 'noreferrer' };

const sectionLabels: Record<string, string> = {
  projects: 'Projects',
  experience: 'Experience',
  research: 'Research',
  skills: 'Skills',
  achievements: 'Achievements',
  education: 'Education',
  contact: 'Contact',
};

export default function App() {
  const [stage, setStage] = useState<'intro' | 'pick' | 'site'>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return 'site';
    }
    return 'intro';
  });
  const [profile, setProfile] = useState<Profile>('Recruiter');
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [skillCat, setSkillCat] = useState<string>('All');
  const [projectCat, setProjectCat] = useState<'All' | ProjectCategory>('All');
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        ringRef.current.classList.add('visible');
      }
    };
    const onLeave = () => ringRef.current?.classList.remove('visible');
    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const copyEmail = () => {
    navigator.clipboard.writeText(me.email).then(
      () => {
        setCopied('copied');
        window.setTimeout(() => setCopied('idle'), 2200);
      },
      () => {
        setCopied('failed');
        window.setTimeout(() => setCopied('idle'), 2200);
      }
    );
  };

  const downloadBtn = (label = 'Download resume', variant = 'btn') => (
    <a className={variant} href={me.resume} download={me.resumeFilename}>
      <Download size={16} />
      {label}
    </a>
  );

  if (stage === 'intro') {
    return (
      <MotionConfig reducedMotion="user">
        <Intro done={() => setStage('pick')} />
      </MotionConfig>
    );
  }

  if (stage === 'pick') {
    return (
      <MotionConfig reducedMotion="user">
        <main className="min-h-screen die-grid grid place-content-center gap-8 p-6 text-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.1)_0%,transparent_55%)]"
          />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {me.name} · Portfolio
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-ink">
              Who’s exploring my portfolio?
            </h1>
            <p className="mt-2 text-sm text-mute max-w-md mx-auto">
              Choose a perspective to prioritize the most relevant sections first. You can switch anytime.
            </p>
          </div>
          <div className="relative grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto w-full">
            {profileMeta.map(({ id, desc, icon: Icon }) => (
              <motion.button
                key={id}
                type="button"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.99 }}
                className="card cursor-pointer text-left flex flex-col gap-3 w-full"
                onClick={() => {
                  setProfile(id);
                  setStage('site');
                  window.scrollTo(0, 0);
                }}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Icon size={20} />
                </span>
                <div>
                  <strong className="font-head text-xl block text-ink">{id}</strong>
                  <span className="text-mute text-sm mt-1 block">{desc}</span>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 font-mono text-xs text-hi">
                  Enter view <ArrowRight size={13} />
                </span>
              </motion.button>
            ))}
          </div>
          <button
            type="button"
            className="relative mx-auto font-mono text-xs text-mute hover:text-accent cursor-pointer inline-flex items-center gap-1.5"
            onClick={() => setStage('intro')}
          >
            <RotateCcw size={13} /> Replay intro
          </button>
        </main>
      </MotionConfig>
    );
  }

  const filteredProjects =
    projectCat === 'All' ? projects : projects.filter((p) => p.category === projectCat);

  const sections: Record<SectionKey, ReactNode> = {
    experience: (
      <section id="experience" key="experience">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Internships</p>
            <h2 className="mt-1">Experience</h2>
          </div>
          <p className="text-sm text-mute max-w-md">
            Hands-on roles spanning edge AI accelerators, analog CMOS IC simulation, and embedded hardware interfacing.
          </p>
        </div>
        <ol className="relative border-l border-accent/35 space-y-6 pl-6 sm:pl-8">
          {experience.map((item) => (
            <li key={`${item.role}-${item.org}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[1.92rem] sm:-left-[2.42rem] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg"
              />
              <article className="card">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-ink">{item.role}</h3>
                    <p className="text-sm text-hi mt-0.5">{item.org}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="chip">{item.focus}</span>
                    <span className="font-mono text-xs text-mute">{item.period}</span>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-sm sm:text-[0.95rem] text-mute list-disc pl-5 marker:text-accent">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </section>
    ),

    projects: (
      <section id="projects" key="projects" className="bg-bg2 border-y border-white/5">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Hardware, Analog &amp; RTL Portfolio
            </p>
            <h2 className="mt-1">Projects</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={projectCat === filter}
                className={`btn !py-1.5 !px-3 !text-xs ${projectCat === filter ? 'solid' : ''}`}
                onClick={() => setProjectCat(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((p) => (
            <motion.article
              layout
              whileHover={{ y: -4 }}
              key={p.id}
              className="card flex h-full flex-col gap-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[0.7rem] uppercase tracking-wider text-accent">
                  {p.category}
                </span>
                {p.status && (
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[0.68rem] text-amber-200">
                    {p.status}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-ink leading-snug">{p.name}</h3>
                <p className="mt-1.5 font-mono text-xs text-hi">{p.headlineMetric}</p>
              </div>

              <p className="text-sm text-mute leading-relaxed">{p.summary}</p>

              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  className="btn !py-2 !px-3.5 !text-xs flex-1"
                  onClick={() => setOpenProject(p)}
                >
                  View details <ArrowRight size={14} />
                </button>
                {p.repo ? (
                  <a
                    className="btn !p-2"
                    href={p.repo}
                    {...ext}
                    aria-label={`Open ${p.name} on GitHub`}
                    title="View repository on GitHub"
                  >
                    <Github size={17} />
                  </a>
                ) : (
                  <span
                    className="font-mono text-[0.68rem] text-mute px-1.5"
                    title={p.repoNote}
                  >
                    HW only
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    ),

    research: (
      <section id="research" key="research" className="bg-bg2 border-y border-white/5">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Publication Track</p>
          <h2 className="mt-1">Beyond implementation, into research</h2>
        </div>
        <article className="card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs text-hi">
              Manuscript in preparation (ongoing)
            </span>
            <span className="chip">Target journal: Measurement (Elsevier)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-ink leading-snug max-w-4xl">
            Provenance-Aware Evidence Reconstruction and Parameter Identifiability in a Switched-Capacitor Time-Encoded CDC
          </h3>
          <p className="mt-3 text-sm sm:text-base text-mute max-w-3xl leading-relaxed">
            A research study combining archived Cadence simulation evidence, analytical charge-balance modelling, and parameter identifiability analysis for time-encoded capacitance-to-digital converters.
          </p>
        </article>
      </section>
    ),

    skills: (
      <section id="skills" key="skills">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Toolchain &amp; Foundations
            </p>
            <h2 className="mt-1">Technical skills</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
            {['All', ...skills.map((s) => s.category)].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={skillCat === c}
                className={`btn !py-1.5 !px-3 !text-xs ${skillCat === c ? 'solid' : ''}`}
                onClick={() => setSkillCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {skills
            .filter((group) => skillCat === 'All' || group.category === skillCat)
            .map((group) => (
              <article key={group.category} className="card flex flex-col gap-3">
                <h3 className="text-lg font-bold text-ink">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-bg/70 px-2.5 py-1 text-xs sm:text-[0.8rem] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-auto pt-3 border-t border-white/10 text-xs text-mute">
                  <span className="font-mono text-accent">Applied in: </span>
                  {group.usedIn}
                </p>
              </article>
            ))}
        </div>

        <div className="mt-5 card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
              <Code2 size={19} />
            </span>
            <div>
              <h3 className="text-base font-bold text-ink">Algorithmic Problem Solving</h3>
              <p className="text-xs text-mute">Consistent practice in C, C++ and Python alongside hardware engineering.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {problemSolving.map((ps) => (
              <div
                key={ps.platform}
                className="rounded-lg border border-white/10 bg-bg/70 px-4 py-2 text-left"
              >
                <span className="block font-mono text-[0.7rem] text-accent">{ps.platform}</span>
                <span className="font-head text-lg font-bold text-ink">{ps.value}</span>
                <span className="block text-[0.72rem] text-mute">{ps.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),

    achievements: (
      <section id="achievements" key="achievements">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Recognition</p>
          <h2 className="mt-1">Achievements</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((a) => (
            <article key={a.title} className="card flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-ink">{a.title}</h3>
                <Award size={18} className="shrink-0 text-accent mt-0.5" aria-hidden="true" />
              </div>
              <span className="chip self-start">{a.badge}</span>
              <p className="text-sm text-mute mt-1">{a.detail}</p>
            </article>
          ))}
        </div>
      </section>
    ),
  };

  const navItems = [...profiles[profile].slice(0, 4), 'education', 'contact'];

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ringRef} className="ring" aria-hidden="true" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[74rem] items-center justify-between gap-4 px-5 py-3">
          <a
            href="#top"
            className="flex items-center gap-2 font-head font-bold text-ink tracking-tight"
            aria-label="Ilam Bharathi M home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-md border border-accent/45 bg-card text-sm text-accent">
              IB
            </span>
            <span className="hidden sm:inline text-sm">Ilam Bharathi M</span>
          </a>

          <nav className="hidden md:flex items-center gap-3.5 lg:gap-5 text-xs lg:text-sm">
            {navItems.map((key) => (
              <a
                key={key}
                href={`#${key}`}
                className="whitespace-nowrap text-mute transition-colors hover:text-accent"
              >
                {sectionLabels[key]}
              </a>
            ))}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-xs text-hi transition-colors hover:bg-accent/20 cursor-pointer whitespace-nowrap"
              onClick={() => setStage('pick')}
            >
              <SlidersHorizontal size={12} />
              {profile} view
            </button>
          </nav>

          <button
            type="button"
            className="btn !p-2 md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            className="border-t border-white/10 bg-bg2 px-5 py-4 flex flex-col gap-3 md:hidden"
          >
            {navItems.map((key) => (
              <a
                key={key}
                href={`#${key}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm text-ink hover:bg-white/5 hover:text-accent"
              >
                {sectionLabels[key]}
              </a>
            ))}
            <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
              <button
                type="button"
                className="btn !text-xs flex-1"
                onClick={() => {
                  setMenuOpen(false);
                  setStage('pick');
                }}
              >
                <SlidersHorizontal size={14} /> Switch view ({profile})
              </button>
              <button
                type="button"
                className="btn !text-xs"
                onClick={() => {
                  setMenuOpen(false);
                  setResumeOpen(true);
                }}
              >
                <FileText size={14} /> Resume
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative overflow-hidden die-grid pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <div className="inline-flex max-w-full items-center gap-2 rounded-2xl sm:rounded-full border border-accent/30 bg-card/80 px-3 py-1.5 font-mono text-[0.72rem] text-hi mb-5 leading-snug">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{me.availability}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.05]">
                ILAM BHARATHI M
              </h1>
              <p className="mt-3 font-head text-xl sm:text-2xl font-medium text-accent">
                {me.tagline}
              </p>
              <p className="mt-4 max-w-xl text-sm sm:text-base text-ink/90">
                {me.roleLine}
              </p>
              <p className="mt-2 max-w-xl text-sm text-mute leading-relaxed">
                Building at the intersection of transistor-level CMOS design, hardware verification, FPGA-based edge AI, and embedded intelligence.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a className="btn solid" href="#projects">
                  Explore my work <ArrowRight size={16} />
                </a>
                {downloadBtn('Download resume')}
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setResumeOpen(true)}
                >
                  <Eye size={16} /> Preview resume
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={me.github}
                  {...ext}
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-card/60 text-mute transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Github size={18} />
                </a>
                <a
                  href={me.linkedin}
                  {...ext}
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-card/60 text-mute transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${me.email}`}
                  aria-label="Send email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-card/60 text-mute transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Mail size={18} />
                </a>
                <span className="ml-1 inline-flex items-center gap-1.5 text-xs text-mute">
                  <MapPin size={14} className="text-accent" aria-hidden="true" />
                  {me.location}
                </span>
              </div>
            </div>

            <div className="hidden sm:flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[23rem] aspect-square rounded-2xl border border-accent/25 bg-card/45 p-5 backdrop-blur-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 400"
                  className="h-full w-full fill-none"
                >
                  {[
                    'M0 70H100L140 140',
                    'M400 85H305L260 145',
                    'M0 320H95L140 260',
                    'M400 330H295L260 255',
                    'M200 0V140',
                    'M200 400V260',
                    'M0 200H140',
                    'M400 200H260',
                  ].map((d, i) => (
                    <g key={d}>
                      <path d={d} stroke="#1e3a5f" strokeWidth="1.75" />
                      <path
                        d={d}
                        stroke="#A5F3FC"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="trace"
                        style={{ animationDelay: `${-i * 0.55}s` }}
                      />
                    </g>
                  ))}
                  {[160, 180, 200, 220, 240].map((pos) => (
                    <g key={pos}>
                      <line x1={pos} y1="130" x2={pos} y2="140" stroke="#38BDF8" strokeWidth="2" />
                      <line x1={pos} y1="260" x2={pos} y2="270" stroke="#38BDF8" strokeWidth="2" />
                      <line x1="130" y1={pos} x2="140" y2={pos} stroke="#38BDF8" strokeWidth="2" />
                      <line x1="260" y1={pos} x2="270" y2={pos} stroke="#38BDF8" strokeWidth="2" />
                    </g>
                  ))}
                  <rect
                    x="140"
                    y="140"
                    width="120"
                    height="120"
                    rx="12"
                    fill="#0C1424"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  <rect
                    x="152"
                    y="152"
                    width="96"
                    height="96"
                    rx="8"
                    fill="#111D30"
                    stroke="#6366F1"
                    strokeOpacity="0.6"
                  />
                  <text
                    x="200"
                    y="212"
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="40"
                    fontWeight="700"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    IB
                  </text>
                  <text
                    x="200"
                    y="236"
                    textAnchor="middle"
                    fill="#38BDF8"
                    fontSize="9"
                    letterSpacing="2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    ECE · VLSI
                  </text>
                </svg>
              </div>
            </div>
          </div>

          <div className="relative mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {quickStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-card/70 px-4 py-3.5 backdrop-blur-sm"
              >
                <span className="font-mono text-[0.7rem] uppercase tracking-wider text-accent">
                  {stat.label}
                </span>
                <p className="mt-1 font-head text-2xl font-bold text-ink">{stat.value}</p>
                <p className="text-xs text-mute">{stat.sub}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-white/5 !py-12">
          <p className="max-w-4xl text-base sm:text-lg text-ink/90 leading-relaxed">
            I am an Electronics and Communication Engineering student focused on VLSI design, semiconductor technologies, RTL verification, and embedded intelligence. My work spans transistor-level CMOS analog circuits, 22 nm FinFET SRAM layout scaling, FPGA-based spiking neural network accelerators, and SystemVerilog verification tooling — translating theory into simulation-verified and hardware-oriented engineering systems.
          </p>
        </section>

        {profiles[profile].map((key) => sections[key])}

        <section id="education" className="bg-bg2 border-y border-white/5">
          <div className="mb-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Academics</p>
            <h2 className="mt-1">Education</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {education.map((edu) => (
              <article key={edu.institution} className="card flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent shrink-0">
                    <GraduationCap size={18} />
                  </span>
                  <span className="font-mono text-xs text-mute">{edu.period}</span>
                </div>
                <h3 className="text-lg font-bold text-ink mt-1">{edu.institution}</h3>
                <p className="text-sm text-mute">{edu.degree}</p>
                <span className="chip self-start mt-1">{edu.score}</span>
              </article>
            ))}
          </div>

          <div className="mt-12 mb-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Continuous Learning
            </p>
            <h2 className="mt-1">Certifications</h2>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {certs.map((c) => (
              <li key={`${c.title}-${c.issuer}`} className="card flex flex-col gap-1.5 !p-4">
                <span className="text-sm font-semibold text-ink leading-snug">{c.title}</span>
                <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                  <span className="text-xs text-mute">{c.issuer}</span>
                  {c.score && <span className="chip">{c.score}</span>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <div className="card p-6 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Get in touch</p>
            <h2 className="mt-2">Let’s build what’s next.</h2>
            <p className="mt-2 text-sm sm:text-base text-mute max-w-2xl leading-relaxed">
              Open to internships and research collaborations in semiconductor engineering, VLSI design, RTL verification, analog/mixed-signal IC, and embedded intelligence.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn solid" href={me.linkedin} {...ext}>
                <Linkedin size={16} /> Connect on LinkedIn
              </a>
              <a className="btn" href={me.github} {...ext}>
                <Github size={16} /> Explore GitHub
              </a>
              <a className="btn" href={`mailto:${me.email}`}>
                <Mail size={16} /> Send an email
              </a>
              <button type="button" className="btn" onClick={copyEmail}>
                {copied === 'copied' ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                <span aria-live="polite">
                  {copied === 'copied'
                    ? 'Email copied'
                    : copied === 'failed'
                    ? 'Copy failed'
                    : 'Copy email'}
                </span>
              </button>
              <a className="btn" href={`tel:${me.phone}`}>
                <Phone size={16} /> {me.phoneDisplay}
              </a>
              {downloadBtn('Download resume')}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-mute">
              <a href={`mailto:${me.email}`} className="font-mono text-xs sm:text-sm text-hi hover:underline break-all">
                {me.email}
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <MapPin size={14} className="text-accent" aria-hidden="true" />
                {me.location}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-bg2/60">
        <div className="mx-auto flex max-w-[74rem] flex-col sm:flex-row items-center justify-between gap-4 px-5 py-6 text-sm text-mute">
          <span>© 2026 {me.name}. All rights reserved.</span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              className="btn ghost !py-1.5 !px-3 !text-xs"
              onClick={() => setStage('pick')}
            >
              <SlidersHorizontal size={13} /> Switch view
            </button>
            <button
              type="button"
              className="btn ghost !py-1.5 !px-3 !text-xs"
              onClick={() => setStage('intro')}
            >
              <RotateCcw size={13} /> Replay intro
            </button>
            <a
              href="#top"
              className="btn !p-2"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </footer>

      {openProject && (
        <Modal
          title={openProject.name}
          subtitle={`${openProject.domain}${openProject.status ? ` · ${openProject.status}` : ''}`}
          onClose={() => setOpenProject(null)}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {openProject.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-accent/20 bg-card/80 px-3 py-2.5"
              >
                <span className="block font-mono text-[0.68rem] uppercase tracking-wider text-accent">
                  {m.label}
                </span>
                <span className="mt-1 block font-head text-sm font-bold text-ink">{m.value}</span>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent mb-2.5">
              Architecture Flow
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {openProject.archSteps.map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-md border border-white/15 bg-card px-2.5 py-1.5 text-xs font-medium text-ink">
                    {step}
                  </span>
                  {idx < openProject.archSteps.length - 1 && (
                    <ArrowRight size={14} className="text-accent shrink-0" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-[0.95rem]">
            {(
              [
                ['Problem Statement', openProject.problem],
                ['Objective', openProject.goal],
                ['Architecture', openProject.arch],
                ['Methodology', openProject.method],
                ['Tools & Technologies', openProject.stack],
                ['Outcome & Verification', openProject.result],
              ] as [string, string][]
            ).map(([heading, body]) => (
              <div key={heading} className="rounded-lg border border-white/5 bg-card/40 p-3.5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-accent mb-1">
                  {heading}
                </h3>
                <p className="text-ink/90 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            {openProject.repo ? (
              <a className="btn solid" href={openProject.repo} {...ext}>
                <Github size={16} /> View GitHub repository <ExternalLink size={14} />
              </a>
            ) : (
              <span className="text-xs text-mute">{openProject.repoNote}</span>
            )}
            <button type="button" className="btn ghost" onClick={() => setOpenProject(null)}>
              Close
            </button>
          </div>
        </Modal>
      )}

      {resumeOpen && (
        <Modal
          title="Resume Preview"
          subtitle={me.resumeFilename}
          onClose={() => setResumeOpen(false)}
          headerActions={
            <>
              <a
                className="btn solid !py-1.5 !px-3 !text-xs hidden sm:inline-flex"
                href={me.resume}
                download={me.resumeFilename}
              >
                <Download size={14} /> Download
              </a>
              <a
                className="btn !py-1.5 !px-3 !text-xs hidden sm:inline-flex"
                href={me.resume}
                {...ext}
              >
                <ExternalLink size={14} /> Open tab
              </a>
            </>
          }
        >
          <div className="flex flex-wrap gap-2 mb-3 sm:hidden">
            {downloadBtn('Download PDF', 'btn solid !py-2 !px-3 !text-xs flex-1')}
            <a className="btn !py-2 !px-3 !text-xs flex-1" href={me.resume} {...ext}>
              <ExternalLink size={14} /> Open in new tab
            </a>
          </div>
          <p className="text-xs text-mute mb-3 sm:hidden">
            If your mobile browser cannot display the PDF inline below, tap Download PDF or Open in new tab.
          </p>
          <iframe
            title="Ilam Bharathi M Resume PDF"
            src={`${me.resume}#view=FitH`}
            className="w-full h-[68vh] rounded-lg border border-white/10 bg-white"
          />
        </Modal>
      )}
    </MotionConfig>
  );
}
