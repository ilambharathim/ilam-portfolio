import { useEffect, useRef, useState, ReactNode } from 'react';
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  Github,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  heroTags,
  me,
  projects,
  ProjectCategory,
  ProjectDocumentaryData,
} from './data/portfolio';
import ParticleIntro from './components/ParticleIntro';
import HeroParticles from './components/HeroParticles';
import TiltCard from './components/TiltCard';
import ChapterNavigation, { VisitorProfile } from './components/ChapterNavigation';
import EngineeringUniverse from './components/EngineeringUniverse';
import ProjectArtwork from './components/ProjectArtwork';
import ProjectDocumentary from './components/ProjectDocumentary';
import {
  ExperienceEpisodes,
  FinalEpisode,
  RecognitionWall,
  ResearchRoom,
  TechnicalArsenal,
} from './components/DocumentarySections';
import Modal from './components/Modal';

const INTRO_STORAGE_KEY = 'ib_series_intro_done_v4';

type ChapterKey = 'universe' | 'projects' | 'experience' | 'research' | 'skills' | 'milestones';

const profileChapterOrder: Record<VisitorProfile, ChapterKey[]> = {
  RECRUITER: ['universe', 'experience', 'projects', 'skills', 'milestones', 'research'],
  ENGINEER: ['projects', 'universe', 'skills', 'experience', 'research', 'milestones'],
  RESEARCHER: ['research', 'universe', 'projects', 'experience', 'skills', 'milestones'],
};

const projectCategories: ProjectCategory[] = [
  'ALL',
  'EMBEDDED & EDGE AI',
  'VLSI & SEMICONDUCTOR',
  'RTL & VERIFICATION',
  'AI & SOFTWARE SYSTEMS',
];

const marqueeItems = [
  'AQUASENTRY (ESP32 + ST-DBSCAN)',
  'MULTILINGUAL RAG CHATBOT',
  'POLARFIRE SoC SNN',
  'RIVA SYSTEMVERILOG',
  '22 nm 6T FINFET SRAM',
  'GESTURE-TO-SPEECH FPGA',
  '180 nm CMOS CDC',
  'CADENCE VIRTUOSO & SPECTRE',
];

const floatingChips = [
  {
    label: 'ESP32 · AQUASENTRY',
    dot: 'bg-[#FF5A36]',
    pos: 'top-[30%] left-[-10%] xl:left-[-12%]',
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
    label: '22 nm · FINFET SRAM',
    dot: 'bg-indigo-400',
    pos: 'top-[20%] right-[-2%] xl:right-[-6%]',
    delay: '-2.4s',
  },
];

const ext = { target: '_blank', rel: 'noreferrer' };

export default function App() {
  const [stage, setStage] = useState<'intro' | 'site'>(() => {
    if (typeof window === 'undefined') return 'intro';
    if (window.location.hash) return 'site';
    try {
      if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') return 'site';
    } catch {}
    return 'intro';
  });

  const [profile, setProfile] = useState<VisitorProfile>('RECRUITER');
  const [activeDoc, setActiveDoc] = useState<ProjectDocumentaryData | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [projectCat, setProjectCat] = useState<ProjectCategory>('ALL');
  const railRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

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
    setStage('site');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const replayIntro = () => {
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {}
    setStage('intro');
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

  const filteredProjects =
    projectCat === 'ALL' ? projects : projects.filter((p) => p.category === projectCat);

  const chapterMap: Record<ChapterKey, ReactNode> = {
    universe: <EngineeringUniverse key="universe" />,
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
              <span>CHAPTER 03 · 06 ENGINEERING DOCUMENTARIES</span>
            </div>
            <h2 className="font-display mt-2 text-5xl sm:text-6xl md:text-7xl tracking-[0.04em] text-ink leading-[0.94]">
              PROJECTS THAT DEFINE MY ENGINEERING JOURNEY.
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
            SELECT ANY POSTER TO OPEN ITS 8-SCENE DOCUMENTARY · {filteredProjects.length} SHOWN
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
            <div
              key={p.id}
              className="w-[84vw] sm:w-[23.5rem] lg:w-[25rem] shrink-0 snap-start flex"
            >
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
                    <span className="absolute left-4 top-3.5 rounded bg-bg/85 px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.16em] text-hi backdrop-blur-sm border border-white/10">
                      PROJECT {p.letter} · {p.status.toUpperCase()}
                    </span>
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
                        {p.domainLabel}
                      </p>
                      <h3 className="font-display mt-1 text-2xl sm:text-[1.75rem] tracking-[0.04em] text-ink leading-[1.04]">
                        {p.title}
                      </h3>
                      <p className="text-xs text-accent mt-0.5">{p.subtitle}</p>
                    </div>

                    <p className="text-xs sm:text-[0.86rem] text-mute leading-relaxed line-clamp-3">
                      {p.summary}
                    </p>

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
                        onClick={() => setActiveDoc(p)}
                        className="btn primary flex-1 !py-2.5 !px-3 !text-xs uppercase tracking-[0.1em]"
                      >
                        <Play size={13} fill="currentColor" /> Open Documentary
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
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          {...ext}
                          aria-label={`${p.title} live application`}
                          title="Open Live Application"
                          className="btn !p-2.5"
                        >
                          <ExternalLink size={16} />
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
    experience: <ExperienceEpisodes key="experience" />,
    research: <ResearchRoom key="research" />,
    skills: <TechnicalArsenal key="skills" />,
    milestones: <RecognitionWall key="milestones" />,
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="film-grain" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#FF5A36] via-[#E50914] to-[#38BDF8]"
      />

      <ChapterNavigation
        profile={profile}
        onChangeProfile={setProfile}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="home" className="relative">
        {/* ================= CHAPTER 01: CINEMATIC HERO ================= */}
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
              <p className="font-mono text-[0.7rem] tracking-[0.2em] text-accent uppercase mb-2">
                {me.heroSubtitle}
              </p>

              <h1 className="font-display text-[3.8rem] sm:text-[5.2rem] xl:text-[6.2rem] leading-[0.86] tracking-[0.03em] text-ink drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)]">
                {me.displayFirst}
                <br />
                {me.displayLast}
              </h1>

              <p className="font-display mt-3 text-xl sm:text-2xl xl:text-[2.1rem] leading-[1.0] tracking-[0.08em] text-[#FF6B4A]">
                {me.tagline}
              </p>

              <div className="spec-box mt-4 max-w-md rounded-sm px-4 py-3">
                <span aria-hidden="true" className="spec-handle -left-[4px] -top-[4px]" />
                <span aria-hidden="true" className="spec-handle -right-[4px] -top-[4px]" />
                <span aria-hidden="true" className="spec-handle -left-[4px] -bottom-[4px]" />
                <span aria-hidden="true" className="spec-handle -right-[4px] -bottom-[4px]" />
                <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                  &ldquo;{me.heroDescription}&rdquo;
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
                <a
                  href="#universe"
                  className="btn cine !py-3 !px-6 !text-xs uppercase tracking-[0.14em]"
                >
                  <Play size={13} fill="currentColor" /> EXPLORE THE SERIES
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="btn !py-3 !px-5 !text-xs uppercase tracking-[0.12em]"
                >
                  <Eye size={15} /> VIEW RESUME
                </button>
                <a
                  href={me.resume}
                  download={me.resumeFilename}
                  className="btn ghost !py-3 !px-4 !text-xs uppercase tracking-[0.12em]"
                >
                  <Download size={15} /> PDF
                </a>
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
                className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 h-[80%] w-[82%] rounded-full bg-[radial-gradient(circle,rgba(255,90,54,0.26)_0%,rgba(56,189,248,0.2)_46%,transparent_72%)] blur-2xl"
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
            <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-bg2/88 px-5 py-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.68rem] tracking-[0.12em] text-ink">
                <span className="font-semibold text-ink">{me.institution}</span>
                <span className="hidden sm:inline text-white/25">|</span>
                <span className="text-accent">CGPA {me.cgpa}</span>
                <span className="hidden sm:inline text-white/25">|</span>
                <span className="text-mute">{me.degree}</span>
                <span className="hidden sm:inline text-white/25">|</span>
                <span className="text-mute">{me.batch}</span>
              </div>
              <span className="font-mono text-[0.66rem] tracking-[0.14em] text-hi">
                {me.location.toUpperCase()}
              </span>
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

        {/* ================= DOCUMENTARY CHAPTERS ================= */}
        {profileChapterOrder[profile].map((key) => chapterMap[key])}

        {/* ================= CHAPTER 08: TO BE CONTINUED... ================= */}
        <FinalEpisode onOpenResume={() => setResumeOpen(true)} />
      </main>

      <footer className="border-t border-white/10 bg-bg">
        <div className="mx-auto flex max-w-[84rem] flex-col sm:flex-row items-center justify-between gap-4 px-5 py-7 text-xs text-mute">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl tracking-[0.06em] text-cine">IB</span>
            <span className="font-mono tracking-[0.1em]">
              © 2026 {me.fullName} · {me.seriesLabel}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {(['RECRUITER', 'ENGINEER', 'RESEARCHER'] as VisitorProfile[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setProfile(p);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`btn !py-1.5 !px-3 !text-[0.66rem] uppercase tracking-[0.12em] ${
                  profile === p ? 'cine' : 'ghost'
                }`}
              >
                {p}
              </button>
            ))}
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

      {/* ================= 8-SCENE PROJECT DOCUMENTARY ================= */}
      {activeDoc && (
        <ProjectDocumentary
          project={activeDoc}
          allProjects={projects}
          onSelectProject={setActiveDoc}
          onClose={() => setActiveDoc(null)}
        />
      )}

      {/* ================= FULL-SCREEN RESUME VIEWER ================= */}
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
