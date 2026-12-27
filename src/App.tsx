import { useEffect, useRef, useState, ReactNode } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  aboutParagraphs,
  awards,
  certifications,
  compactProfile,
  developerStats,
  educationList,
  experiences,
  heroTags,
  me,
  projects,
  researchFeature,
  skillLibrary,
  Project,
  ProjectCategory,
} from './data/portfolio';
import ParticleIntro from './components/ParticleIntro';
import HeroParticles from './components/HeroParticles';
import TiltCard from './components/TiltCard';
import ProfileGate, { VisitorProfile } from './components/ProfileGate';
import Header from './components/Header';
import ProjectArtwork from './components/ProjectArtwork';
import Modal from './components/Modal';

const INTRO_STORAGE_KEY = 'ib_series_intro_done_v4';

type SectionKey = 'about' | 'projects' | 'experience' | 'research' | 'skills' | 'achievements';

const profileSectionOrder: Record<VisitorProfile, SectionKey[]> = {
  RECRUITER: ['about', 'experience', 'projects', 'skills', 'achievements', 'research'],
  ENGINEER: ['projects', 'skills', 'experience', 'research', 'about', 'achievements'],
  RESEARCHER: ['research', 'about', 'projects', 'experience', 'skills', 'achievements'],
};

const projectCategories: ProjectCategory[] = [
  'ALL',
  'VLSI & ANALOG',
  'RTL & VERIFICATION',
  'EDGE AI & FPGA',
];

const marqueeItems = [
  'VLSI DESIGN',
  '180 nm CMOS CDC',
  '90 nm INTEGER-N PLL',
  '22 nm FINFET SRAM',
  'SYSTEMVERILOG RTL',
  'POLARFIRE SoC FPGA',
  'SPIKING NEURAL NETWORKS',
  'CADENCE VIRTUOSO',
  'SPECTRE SIMULATION',
  'EDGE AI ACCELERATORS',
];

const floatingChips = [
  {
    label: '180 nm · CMOS CDC',
    dot: 'bg-[#FF5A36]',
    pos: 'top-[32%] left-[-10%] xl:left-[-12%]',
    delay: '0s',
  },
  {
    label: 'POLARFIRE · SNN',
    dot: 'bg-sky-400',
    pos: 'top-[52%] right-[-4%] xl:right-[-8%]',
    delay: '-1.8s',
  },
  {
    label: 'RTL · SYSTEMVERILOG',
    dot: 'bg-emerald-400',
    pos: 'bottom-[22%] left-[-2%] xl:left-[-8%]',
    delay: '-3.1s',
  },
  {
    label: '22 nm · FINFET',
    dot: 'bg-indigo-400',
    pos: 'top-[22%] right-[-2%] xl:right-[-6%]',
    delay: '-2.4s',
  },
];

const ext = { target: '_blank', rel: 'noreferrer' };

export default function App() {
  const [stage, setStage] = useState<'intro' | 'pick' | 'site'>(() => {
    if (typeof window === 'undefined') return 'intro';
    if (window.location.hash) return 'site';
    try {
      if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') return 'pick';
    } catch {}
    return 'intro';
  });

  const [profile, setProfile] = useState<VisitorProfile>('RECRUITER');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [projectCat, setProjectCat] = useState<ProjectCategory>('ALL');
  const [skillTab, setSkillTab] = useState<string>('ALL');
  const [openEpisode, setOpenEpisode] = useState<string>(experiences[0].episode);
  const railRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const megaWordY = useTransform(heroProgress, [0, 1], ['0%', '22%']);
  const megaWordScale = useTransform(heroProgress, [0, 1], [1, 1.08]);
  const portraitY = useTransform(heroProgress, [0, 1], ['0%', '-6%']);

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {}
    setStage('pick');
  };

  const replayIntro = () => {
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {}
    setStage('intro');
  };

  const selectProfile = (p: VisitorProfile) => {
    setProfile(p);
    setStage('site');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    if (stage !== 'site' || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
    return () => window.clearTimeout(t);
  }, [stage]);

  const scrollRail = (dir: number) => {
    railRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  if (stage === 'intro') {
    return (
      <MotionConfig reducedMotion="user">
        <div className="film-grain" aria-hidden="true" />
        <ParticleIntro onComplete={finishIntro} />
      </MotionConfig>
    );
  }

  if (stage === 'pick') {
    return (
      <MotionConfig reducedMotion="user">
        <div className="film-grain" aria-hidden="true" />
        <ProfileGate onSelect={selectProfile} onReplayIntro={replayIntro} />
      </MotionConfig>
    );
  }

  const filteredProjects =
    projectCat === 'ALL' ? projects : projects.filter((p) => p.category === projectCat);

  const filteredSkills =
    skillTab === 'ALL' ? skillLibrary : skillLibrary.filter((s) => s.id === skillTab);

  const sections: Record<SectionKey, ReactNode> = {
    about: (
      <section id="about" key="about" className="series-section bg-bg2 border-y border-white/5">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <TiltCard>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-bg shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)]">
                <img
                  src={me.portraitEditorial}
                  alt="Ilam Bharathi M — Editorial portrait"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_15%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[0.65rem] tracking-[0.2em] text-accent">
                      PROFILE DOSSIER
                    </span>
                    <p className="font-display text-2xl tracking-[0.06em] text-ink">
                      {me.fullName}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-bg/80 px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.12em] text-hi backdrop-blur-sm">
                    ECE · 2024–2028
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
              <span className="h-px w-7 bg-cine" />
              <span>ABOUT THE ENGINEER</span>
            </div>
            <h2 className="font-display mt-3 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.95]">
              THE PERSON BEHIND
              <br />
              THE CIRCUITS.
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-mute leading-relaxed max-w-2xl">
              {aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {compactProfile.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/8 bg-card/75 px-4 py-3 transition-colors hover:border-accent/40"
                >
                  <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>
    ),

    projects: (
      <section id="projects" key="projects" className="series-section overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-cine">
              <span className="h-2 w-2 rounded-full bg-cine animate-pulse" />
              <span>FEATURED SERIES · 06 ORIGINALS</span>
            </div>
            <h2 className="font-display mt-2 text-5xl sm:text-6xl md:text-7xl tracking-[0.04em] text-ink leading-[0.95]">
              ORIGINALS BY ILAM BHARATHI
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={projectCat === cat}
                onClick={() => setProjectCat(cat)}
                className={`btn !py-1.5 !px-3.5 !text-[0.68rem] uppercase tracking-[0.12em] ${
                  projectCat === cat ? 'cine' : 'ghost'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="font-mono text-[0.7rem] tracking-[0.12em] text-mute">
            HOVER FOR 3D TILT · SCROLL OR USE ARROWS · {filteredProjects.length} SHOWN
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll posters left"
              className="btn !p-2"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll posters right"
              className="btn !p-2"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div ref={railRef} className="poster-rail">
          {filteredProjects.map((p) => (
            <div key={p.id} className="w-[84vw] sm:w-[23.5rem] lg:w-[24.5rem] shrink-0 snap-start flex">
              <TiltCard className="w-full flex">
                <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] transition-colors hover:border-[#FF5A36]/55">
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-bg">
                    <ProjectArtwork
                      id={p.id}
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/15 to-transparent"
                    />
                    <span className="absolute left-4 top-3.5 rounded bg-bg/80 px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.16em] text-hi backdrop-blur-sm border border-white/10">
                      {p.seasonTag}
                    </span>
                    {p.status && (
                      <span className="absolute right-4 top-3.5 rounded bg-cine/90 px-2 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white">
                        {p.status}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="poster-num absolute -bottom-2 right-3 text-7xl sm:text-8xl"
                    >
                      {p.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-5 pt-3">
                    <div>
                      <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[#FF6B4A]">
                        PROJECT {p.number} · {p.category}
                      </p>
                      <h3 className="font-display mt-1 text-2xl sm:text-[1.7rem] tracking-[0.04em] text-ink leading-[1.05]">
                        {p.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[0.86rem] text-mute leading-relaxed line-clamp-3">
                      {p.summary}
                    </p>

                    {p.highlight && (
                      <p className="font-mono text-[0.72rem] text-hi">
                        ★ {p.highlight}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveProject(p)}
                        className="btn primary flex-1 !py-2.5 !px-3 !text-xs uppercase tracking-[0.1em]"
                      >
                        <Play size={13} fill="currentColor" /> View Case Study
                      </button>
                      {p.repo && (
                        <a
                          href={p.repo}
                          {...ext}
                          aria-label={`${p.title} GitHub repository`}
                          title="Open GitHub repository"
                          className="btn !p-2.5"
                        >
                          <Github size={17} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>
      </section>
    ),

    experience: (
      <section id="experience" key="experience" className="series-section bg-bg2 border-y border-white/5">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
              <span className="h-px w-7 bg-accent" />
              <span>SEASON 01 · INTERNSHIPS</span>
            </div>
            <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.95]">
              THE JOURNEY SO FAR.
            </h2>
          </div>
          <p className="text-sm text-mute max-w-sm">
            Select any episode below to expand role details, tools, and engineering focus.
          </p>
        </div>

        <div className="space-y-4">
          {experiences.map((exp) => {
            const isOpen = openEpisode === exp.episode;
            return (
              <motion.article
                key={exp.episode}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#FF5A36]/55 bg-card'
                    : 'border-white/10 bg-card/55 hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenEpisode(isOpen ? '' : exp.episode)}
                  className="flex w-full items-start sm:items-center justify-between gap-4 px-5 py-5 sm:px-7 text-left cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 min-w-0">
                    <span className="font-mono shrink-0 text-xs font-semibold tracking-[0.18em] text-[#FF5A36]">
                      {exp.episode}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl sm:text-3xl tracking-[0.05em] text-ink leading-tight">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-hi mt-0.5">
                        {exp.role}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden md:inline font-mono text-xs text-mute">
                      {exp.period}
                    </span>
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-bg/60 text-ink transition-transform duration-300 ${
                        isOpen ? 'rotate-180 border-[#FF5A36]/70 text-[#FF5A36]' : ''
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 px-5 pb-6 pt-5 sm:px-7">
                        <p className="mb-3 md:hidden font-mono text-xs text-accent">
                          {exp.period}
                        </p>
                        <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-4xl">
                          {exp.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 list-disc pl-5 text-sm text-mute marker:text-[#FF5A36]">
                          {exp.details.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2">
                          <span className="tag !border-cine/40 !bg-cine/12 !text-red-200">
                            {exp.domain}
                          </span>
                          {exp.tags.map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </section>
    ),

    research: (
      <section id="research" key="research" className="series-section circuit-grid">
        <div className="mb-8">
          <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
            <FlaskConical size={15} className="text-accent" />
            <span>RESEARCH LABORATORY</span>
          </div>
          <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.95]">
            BEYOND IMPLEMENTATION.
            <br />
            INTO RESEARCH.
          </h2>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-[#0e1726] via-bg2 to-[#0b0e17] p-6 sm:p-10 shadow-[0_32px_80px_-28px_rgba(56,189,248,0.22)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 600 120"
            className="pointer-events-none absolute -right-12 top-6 w-72 sm:w-96 opacity-25 fill-none"
          >
            <path
              d="M0 60 Q25 10 50 60 T100 60 T150 60 T200 60 T250 60 T300 60 T350 60 T400 60 T450 60 T500 60 T550 60 T600 60"
              stroke="#38BDF8"
              strokeWidth="2"
              className="trace-flow"
            />
          </svg>

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-[0.68rem] tracking-[0.14em] text-amber-200">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                {researchFeature.status}
              </span>
              <span className="tag">Target Journal: {researchFeature.journal}</span>
            </div>

            <h3 className="font-head text-2xl sm:text-3xl font-bold text-ink leading-snug max-w-4xl">
              {researchFeature.title}
            </h3>

            <p className="mt-4 max-w-3xl text-sm sm:text-base text-mute leading-relaxed">
              {researchFeature.description}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {researchFeature.pillars.map((pillar, i) => (
                <div
                  key={pillar.label}
                  className="rounded-xl border border-white/10 bg-bg/70 p-4 backdrop-blur-sm transition-colors hover:border-accent/45"
                >
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
                    0{i + 1} · {pillar.label}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-ink">{pillar.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.article>
      </section>
    ),

    skills: (
      <section id="skills" key="skills" className="series-section bg-bg2 border-y border-white/5">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
              <Cpu size={15} />
              <span>INTERACTIVE TOOLCHAIN</span>
            </div>
            <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.95]">
              TECHNICAL SKILLS LIBRARY
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={skillTab === 'ALL'}
              onClick={() => setSkillTab('ALL')}
              className={`btn !py-1.5 !px-3.5 !text-[0.68rem] uppercase tracking-[0.12em] ${
                skillTab === 'ALL' ? 'primary' : 'ghost'
              }`}
            >
              ALL
            </button>
            {skillLibrary.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={skillTab === g.id}
                onClick={() => setSkillTab(g.id)}
                className={`btn !py-1.5 !px-3.5 !text-[0.68rem] uppercase tracking-[0.12em] ${
                  skillTab === g.id ? 'primary' : 'ghost'
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredSkills.map((group) => (
            <motion.article layout key={group.id} className="panel p-6 flex flex-col gap-4">
              <div>
                <h3 className="font-display text-3xl tracking-[0.05em] text-ink">
                  {group.title}
                </h3>
                <p className="text-xs text-mute mt-1">{group.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-bg/80 px-3 py-1.5 text-xs sm:text-[0.82rem] text-ink transition-colors hover:border-accent/55 hover:text-hi"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-auto border-t border-white/10 pt-3.5 font-mono text-[0.7rem] text-mute">
                <span className="text-accent">APPLIED IN → </span>
                {group.appliedIn}
              </p>
            </motion.article>
          ))}
        </div>
      </section>
    ),

    achievements: (
      <section id="achievements" key="achievements" className="series-section">
        <div className="mb-10">
          <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-cine">
            <Award size={15} className="text-cine" />
            <span>HONORS &amp; RECOGNITION</span>
          </div>
          <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.95]">
            AWARDS &amp; ACHIEVEMENTS
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((item) => (
            <TiltCard key={item.event} className="flex">
              <article className="panel relative w-full overflow-hidden p-6 flex flex-col gap-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-cine/15 blur-2xl"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-mute">
                    {item.code}
                  </span>
                  <Award size={18} className="text-[#FF5A36] shrink-0" aria-hidden="true" />
                </div>
                <h3 className="font-display text-3xl tracking-[0.05em] text-ink leading-none">
                  {item.event}
                </h3>
                <span className="tag self-start !border-cine/40 !bg-cine/12 !text-red-200">
                  {item.distinction}
                </span>
                <p className="text-sm text-mute leading-relaxed mt-1">{item.detail}</p>
              </article>
            </TiltCard>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="film-grain" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#FF5A36] via-[#E50914] to-[#38BDF8]"
      />

      <Header
        profile={profile}
        onSwitchProfile={() => setStage('pick')}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="home" className="relative">
        <section
          ref={heroRef}
          className="relative min-h-screen w-full overflow-hidden bg-bg circuit-grid pt-20 pb-6 flex flex-col justify-between"
        >
          <HeroParticles />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[8%] top-[6%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.22)_0%,rgba(255,90,54,0.08)_38%,transparent_72%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[4%] bottom-[12%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,transparent_70%)] blur-3xl"
          />

          <motion.div
            aria-hidden="true"
            style={{ y: megaWordY, scale: megaWordScale }}
            className="pointer-events-none hidden lg:flex inset-x-0 top-[8%] z-0 justify-center overflow-hidden px-2 absolute"
          >
            <span className="hero-mega-word text-[clamp(10rem,22vw,20.5rem)] tracking-[0.025em] whitespace-nowrap opacity-95">
              PORTFOLIO
            </span>
          </motion.div>

          <div className="relative z-10 mx-auto grid w-full max-w-[84rem] flex-1 items-end gap-8 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-4 pt-6 lg:pt-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start lg:self-end lg:pb-8"
            >
              <p className="font-serif-italic text-2xl sm:text-3xl text-ink/90 leading-none mb-1">
                Hello, I&apos;m
              </p>

              <h1 className="font-display text-[3.8rem] sm:text-[5.2rem] xl:text-[6.2rem] leading-[0.86] tracking-[0.03em] text-ink drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)]">
                {me.displayFirst}
                <br />
                {me.displayLast}
              </h1>

              <p className="font-display mt-3 text-xl sm:text-2xl xl:text-[1.95rem] leading-[1.0] tracking-[0.08em] text-[#FF6B4A]">
                VLSI &amp; EMBEDDED ENGINEER
              </p>

              <div className="spec-box mt-4 max-w-md rounded-sm px-4 py-3">
                <span aria-hidden="true" className="spec-handle -left-[4px] -top-[4px]" />
                <span aria-hidden="true" className="spec-handle -right-[4px] -top-[4px]" />
                <span aria-hidden="true" className="spec-handle -left-[4px] -bottom-[4px]" />
                <span aria-hidden="true" className="spec-handle -right-[4px] -bottom-[4px]" />
                <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                  {me.heroDescription}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {heroTags.map((tag) => (
                  <span key={tag} className="tag !bg-bg/75 backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn cine !py-3 !px-6 !text-xs uppercase tracking-[0.14em]">
                  <Play size={13} fill="currentColor" /> VIEW WORK
                </a>
                <a
                  href={me.resume}
                  download={me.resumeFilename}
                  className="btn !py-3 !px-5 !text-xs uppercase tracking-[0.12em]"
                >
                  <Download size={15} /> RESUME
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="btn ghost !py-3 !px-4 !text-xs uppercase tracking-[0.12em]"
                >
                  <Eye size={15} /> PREVIEW
                </button>
              </div>
            </motion.div>

            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, scale: 0.96, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center self-end"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 h-[80%] w-[82%] rounded-full bg-[radial-gradient(circle,rgba(255,90,54,0.28)_0%,rgba(56,189,248,0.18)_46%,transparent_72%)] blur-2xl"
              />

              {floatingChips.map((chip) => (
                <div
                  key={chip.label}
                  style={{ animationDelay: chip.delay }}
                  className={`float-chip pointer-events-none absolute z-20 hidden md:flex items-center gap-2 rounded-full border border-white/15 bg-bg/85 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.12em] text-ink shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)] backdrop-blur-md ${chip.pos}`}
                >
                  <span className={`h-2 w-2 rounded-full ${chip.dot}`} />
                  {chip.label}
                </div>
              ))}

              {/* Mobile-only crimson PORTFOLIO wordmark layered strictly behind the portrait */}
              <span
                aria-hidden="true"
                className="hero-mega-word pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-0 text-[5.4rem] sm:text-[7.5rem] whitespace-nowrap lg:hidden opacity-90"
              >
                PORTFOLIO
              </span>

              <img
                src={me.portraitCutout}
                alt="Ilam Bharathi M"
                className="portrait-blend relative z-10 mt-6 lg:mt-0 h-[25rem] sm:h-[32rem] lg:h-[min(78vh,45rem)] w-auto aspect-[3/4] object-contain object-bottom drop-shadow-[0_28px_54px_rgba(0,0,0,0.95)] select-none"
              />
            </motion.div>
          </div>

          <div className="relative z-20 mx-auto mt-2 w-full max-w-[84rem] px-5 space-y-3">
            <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-bg2/88 px-5 py-3.5 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.68rem] tracking-[0.12em] text-ink">
                <span className="font-semibold text-ink">{me.institution}</span>
                <span className="hidden sm:inline text-white/25">|</span>
                <span className="text-mute">{me.degree}</span>
                <span className="hidden sm:inline text-white/25">|</span>
                <span className="text-accent">CGPA {me.cgpa}</span>
                <span className="hidden sm:inline text-white/25">|</span>
                <span className="text-mute">{me.batch}</span>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.14em] text-emerald-300 shrink-0">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                {me.availability}
              </div>
            </div>

            <div className="marquee-wrap py-1" aria-hidden="true">
              <div className="marquee-track font-mono text-[0.66rem] tracking-[0.22em] text-mute/80">
                {[...marqueeItems, ...marqueeItems].map((item, i) => (
                  <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
                    <span>{item}</span>
                    <span className="h-1 w-1 rounded-full bg-[#FF5A36]" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {profileSectionOrder[profile].map((key) => sections[key])}

        <section id="education" className="series-section bg-bg2 border-y border-white/5">
          <div className="mb-8">
            <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
              <GraduationCap size={15} />
              <span>ACADEMIC CREDENTIALS</span>
            </div>
            <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.95]">
              EDUCATION &amp; CERTIFICATIONS
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {educationList.map((edu) => (
              <article key={edu.school} className="panel p-6 flex flex-col gap-2">
                <span className="font-mono text-[0.68rem] tracking-[0.14em] text-accent">
                  {edu.period}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl tracking-[0.04em] text-ink leading-tight">
                  {edu.school}
                </h3>
                <p className="text-sm text-mute">{edu.program}</p>
                <span className="tag self-start mt-2">{edu.metric}</span>
              </article>
            ))}
          </div>

          <h3 className="font-mono mt-12 mb-4 text-xs tracking-[0.2em] text-accent uppercase">
            Verified Certifications (08)
          </h3>
          <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c) => (
              <li key={c.name} className="panel p-4 flex flex-col gap-2">
                <span className="text-sm font-semibold text-ink leading-snug">{c.name}</span>
                <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                  <span className="text-xs text-mute">{c.issuer}</span>
                  {c.score && <span className="tag">{c.score}</span>}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-white/10 bg-bg/75 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/35 bg-accent/10 text-accent">
                <Code2 size={21} />
              </span>
              <div>
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-accent">
                  Developer Profile
                </p>
                <h3 className="font-display text-2xl sm:text-3xl tracking-[0.04em] text-ink">
                  ALGORITHMIC PROBLEM SOLVING
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
              {developerStats.map((s) => (
                <div
                  key={s.platform}
                  className="rounded-xl border border-white/10 bg-card px-5 py-3.5 min-w-[10.5rem]"
                >
                  <span className="block font-mono text-[0.62rem] tracking-[0.16em] text-accent">
                    {s.platform}
                  </span>
                  <span className="font-display block text-4xl tracking-[0.04em] text-ink leading-none mt-1">
                    {s.value}
                  </span>
                  <span className="block text-[0.72rem] text-mute mt-1">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="series-section circuit-grid">
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-card via-bg2 to-bg p-8 sm:p-12 shadow-[0_36px_90px_-30px_rgba(0,0,0,0.9)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cine/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            />

            <div className="relative">
              <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-[#FF5A36]">
                <span className="h-px w-8 bg-[#FF5A36]" />
                <span>SEASON FINALE · CONNECT</span>
              </div>
              <h2 className="font-display mt-3 text-5xl sm:text-6xl md:text-7xl tracking-[0.04em] text-ink leading-[0.95]">
                THE NEXT CHAPTER
                <br />
                STARTS HERE.
              </h2>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-mute leading-relaxed">
                Interested in semiconductor design, hardware verification, embedded systems or intelligent computing? Let&apos;s connect.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={me.linkedin} {...ext} className="btn primary !py-3 !px-5 !text-xs uppercase tracking-[0.12em]">
                  <Linkedin size={16} /> CONNECT ON LINKEDIN
                </a>
                <a href={me.github} {...ext} className="btn !py-3 !px-5 !text-xs uppercase tracking-[0.12em]">
                  <Github size={16} /> EXPLORE GITHUB
                </a>
                <a href={`mailto:${me.email}`} className="btn !py-3 !px-5 !text-xs uppercase tracking-[0.12em]">
                  <Mail size={16} /> SEND EMAIL
                </a>
                <a href={me.resume} download={me.resumeFilename} className="btn cine !py-3 !px-5 !text-xs uppercase tracking-[0.12em]">
                  <Download size={16} /> DOWNLOAD RESUME
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="btn ghost !py-3 !px-5 !text-xs uppercase tracking-[0.12em]"
                >
                  <Eye size={16} /> PREVIEW RESUME
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-mute">
                <a href={`mailto:${me.email}`} className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-hi hover:underline break-all">
                  <Mail size={15} className="text-accent shrink-0" />
                  {me.email}
                </a>
                <a href={`tel:${me.phone}`} className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-ink hover:text-accent">
                  <Phone size={15} className="text-accent shrink-0" />
                  {me.phoneDisplay}
                </a>
                <span className="inline-flex items-center gap-2 text-xs">
                  <MapPin size={15} className="text-accent shrink-0" />
                  {me.location}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-bg">
        <div className="mx-auto flex max-w-[82rem] flex-col sm:flex-row items-center justify-between gap-4 px-5 py-7 text-xs text-mute">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl tracking-[0.06em] text-cine">IB</span>
            <span className="font-mono tracking-[0.1em]">
              © 2026 {me.fullName} · {me.seriesLabel}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setStage('pick')}
              className="btn ghost !py-1.5 !px-3 !text-[0.68rem] uppercase tracking-[0.12em]"
            >
              Switch Profile
            </button>
            <button
              type="button"
              onClick={replayIntro}
              className="btn ghost !py-1.5 !px-3 !text-[0.68rem] uppercase tracking-[0.12em]"
            >
              <RotateCcw size={12} /> Replay Intro
            </button>
            <a href="#home" aria-label="Back to top" className="btn !p-2">
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>

      {activeProject && (
        <Modal
          title={activeProject.title}
          subtitle={`PROJECT ${activeProject.number} · ${activeProject.domain}${activeProject.status ? ` · ${activeProject.status}` : ''}`}
          onClose={() => setActiveProject(null)}
        >
          <div className="relative mb-6 aspect-[21/9] w-full overflow-hidden rounded-xl border border-white/10 bg-bg">
            <ProjectArtwork id={activeProject.id} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[0.7rem] tracking-[0.12em] text-hi">
                {activeProject.hardwareOrNode}
              </span>
              {activeProject.highlight && (
                <span className="tag !border-cine/45 !bg-cine/20 !text-white">
                  {activeProject.highlight}
                </span>
              )}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent mb-2.5">
              System Architecture Flow
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {activeProject.archFlow.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-lg border border-white/12 bg-card px-3 py-1.5 font-mono text-xs text-ink">
                    {step}
                  </span>
                  {i < activeProject.archFlow.length - 1 && (
                    <ArrowRight size={14} className="text-accent shrink-0" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {(
              [
                ['Overview', activeProject.overview],
                ['Problem Statement', activeProject.problem],
                ['Engineering Objective', activeProject.objective],
                ['Architecture', activeProject.architecture],
                ['Methodology', activeProject.methodology],
                ['Verified Results', activeProject.results],
              ] as [string, string][]
            ).map(([label, text]) => (
              <div key={label} className="rounded-xl border border-white/8 bg-card/60 p-4">
                <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent mb-1.5">
                  {label}
                </h3>
                <p className="text-sm text-ink/90 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent mb-2">
              Technologies &amp; Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {activeProject.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            {activeProject.repo ? (
              <a href={activeProject.repo} {...ext} className="btn primary !py-2.5 !px-5 !text-xs uppercase tracking-[0.12em]">
                <Github size={15} /> Open GitHub Repository <ExternalLink size={13} />
              </a>
            ) : (
              <span className="font-mono text-xs text-mute">
                Hardware prototype — no public repository linked
              </span>
            )}
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="btn ghost !py-2.5 !px-4 !text-xs uppercase tracking-[0.12em]"
            >
              Close
            </button>
          </div>
        </Modal>
      )}

      {resumeOpen && (
        <Modal
          title="RESUME"
          subtitle={`${me.fullName} · ${me.resumeFilename}`}
          fullScreen
          onClose={() => setResumeOpen(false)}
          headerActions={
            <>
              <a
                href={me.resume}
                download={me.resumeFilename}
                className="btn primary !py-2 !px-3.5 !text-[0.7rem] uppercase tracking-[0.1em] hidden sm:inline-flex"
              >
                <Download size={14} /> Download PDF
              </a>
              <a
                href={me.resume}
                {...ext}
                className="btn !py-2 !px-3.5 !text-[0.7rem] uppercase tracking-[0.1em] hidden sm:inline-flex"
              >
                <ExternalLink size={14} /> Open Tab
              </a>
            </>
          }
        >
          <div className="flex flex-wrap gap-2 mb-3 sm:hidden">
            <a
              href={me.resume}
              download={me.resumeFilename}
              className="btn primary !py-2 !px-3 !text-xs flex-1"
            >
              <Download size={14} /> Download PDF
            </a>
            <a href={me.resume} {...ext} className="btn !py-2 !px-3 !text-xs flex-1">
              <ExternalLink size={14} /> Open Tab
            </a>
          </div>
          <iframe
            title="Ilam Bharathi M Resume PDF"
            src={`${me.resume}#view=FitH`}
            className="w-full flex-1 min-h-[65vh] rounded-lg border border-white/10 bg-white"
          />
        </Modal>
      )}
    </MotionConfig>
  );
}
