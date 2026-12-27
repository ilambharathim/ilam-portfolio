import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Target,
  X,
} from 'lucide-react';
import { ProjectDocumentaryData } from '../data/portfolio';
import ProjectArtwork from './ProjectArtwork';

interface ProjectDocumentaryProps {
  project: ProjectDocumentaryData;
  onClose: () => void;
  onSelectProject: (p: ProjectDocumentaryData) => void;
  allProjects: ProjectDocumentaryData[];
}

const sceneLabels = [
  '01 Title',
  '02 Problem',
  '03 Objective',
  '04 Architecture',
  '05 Implementation',
  '06 Stack',
  '07 Outcomes',
  '08 Resources',
];

export default function ProjectDocumentary({
  project,
  onClose,
  onSelectProject,
  allProjects,
}: ProjectDocumentaryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  useEffect(() => {
    setActiveLayer(0);
    setActiveStep(0);
    containerRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [project.id]);

  // Subtle pipeline pulse animation
  useEffect(() => {
    const len = project.scene04Pipeline.length;
    if (len === 0) return;
    const t = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % len);
    }, 1500);
    return () => window.clearInterval(t);
  }, [project.id, project.scene04Pipeline.length]);

  const jumpToScene = (num: string) => {
    const el = containerRef.current?.querySelector(`#doc-scene-${num}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — Technical Documentary`}
      className="fixed inset-0 z-50 overflow-y-auto bg-bg text-ink"
    >
      {/* Sticky Documentary Top Bar */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-bg/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[78rem] items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs font-semibold text-cine shrink-0">
              PROJECT {project.letter}
            </span>
            <span className="h-4 w-px bg-white/15 shrink-0" />
            <span className="font-display truncate text-xl sm:text-2xl tracking-[0.05em] text-ink">
              {project.title}
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            {sceneLabels.map((lbl, idx) => {
              const code = `0${idx + 1}`;
              return (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => jumpToScene(code)}
                  className="rounded px-2 py-1 font-mono text-[0.62rem] tracking-[0.08em] text-mute hover:bg-white/8 hover:text-ink cursor-pointer"
                >
                  {lbl}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close documentary"
            className="btn !py-2 !px-3.5 !text-xs uppercase tracking-[0.12em] shrink-0"
          >
            <X size={15} /> Close
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[74rem] px-5 pb-24">
        {/* ================= SCENE 01: FULL-SCREEN CINEMATIC TITLE ================= */}
        <section
          id="doc-scene-01"
          className="relative py-12 sm:py-16 border-b border-white/10"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-bg2">
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              <ProjectArtwork id={project.id} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/65 to-transparent"
            />
            <div className="relative sm:absolute sm:inset-x-8 sm:bottom-8 p-6 sm:p-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="tag !border-cine/45 !bg-cine/20 !text-white">
                  SCENE 01 · DOCUMENTARY
                </span>
                <span className="tag">{project.domainLabel}</span>
                <span className="rounded-full border border-white/20 bg-bg/80 px-3 py-0.5 font-mono text-[0.66rem] text-hi">
                  Status: {project.status}
                </span>
              </div>
              <h1 className="font-display text-5xl sm:text-7xl tracking-[0.04em] text-ink leading-[0.92]">
                {project.title}
              </h1>
              <p className="mt-2 font-head text-lg sm:text-2xl text-accent">
                {project.subtitle}
              </p>
              <p className="mt-3 max-w-3xl text-sm sm:text-base text-mute leading-relaxed">
                {project.scene01Subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* ================= SCENE 02 & 03: PROBLEM & OBJECTIVE ================= */}
        <div className="grid gap-6 py-12 border-b border-white/10 md:grid-cols-2">
          <section id="doc-scene-02" className="panel p-6 sm:p-8 flex flex-col gap-4">
            <span className="font-mono text-[0.68rem] tracking-[0.18em] text-[#FF5A36]">
              SCENE 02 · PROBLEM STATEMENT &amp; CONTEXT
            </span>
            <h2 className="font-display text-3xl sm:text-4xl tracking-[0.04em] text-ink">
              WHY THIS PROBLEM MATTERS
            </h2>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
              {project.scene02Problem}
            </p>
            <div className="mt-auto rounded-xl border border-white/8 bg-bg/70 p-4">
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-accent">
                Existing Workflow Limitations
              </span>
              <p className="mt-1.5 text-sm text-mute leading-relaxed">
                {project.scene02Limitations}
              </p>
            </div>
          </section>

          <section id="doc-scene-03" className="panel p-6 sm:p-8 flex flex-col gap-4">
            <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent">
              SCENE 03 · ENGINEERING OBJECTIVE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl tracking-[0.04em] text-ink">
              SYSTEM GOAL
            </h2>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
              {project.scene03Objective}
            </p>
            <div className="mt-auto rounded-xl border border-accent/20 bg-accent/5 p-4 flex items-start gap-3">
              <Target size={18} className="text-accent shrink-0 mt-0.5" />
              <p className="font-mono text-xs text-hi leading-relaxed">
                Target Hardware / Platform: {project.hardwareOrNode}
              </p>
            </div>
          </section>
        </div>

        {/* ================= SCENE 04: INTERACTIVE SYSTEM ARCHITECTURE ================= */}
        <section id="doc-scene-04" className="py-12 border-b border-white/10">
          <div className="mb-6">
            <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent">
              SCENE 04 · INTERACTIVE SYSTEM ARCHITECTURE
            </span>
            <h2 className="font-display mt-1 text-4xl sm:text-5xl tracking-[0.04em] text-ink">
              ANIMATED DATA &amp; SIGNAL FLOW
            </h2>
          </div>

          {/* Animated pipeline nodes */}
          <div className="rounded-2xl border border-white/10 bg-bg2 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.scene04Pipeline.map((node, idx) => {
                const isPulse = idx === activeStep;
                return (
                  <div key={node} className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`rounded-lg border px-3.5 py-2.5 font-mono text-[0.7rem] tracking-[0.1em] transition-all cursor-pointer ${
                        isPulse
                          ? 'border-accent bg-accent/18 text-ink shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)] scale-[1.03]'
                          : 'border-white/12 bg-card text-mute hover:border-white/30 hover:text-ink'
                      }`}
                    >
                      <span className="text-accent mr-1.5">0{idx + 1}</span>
                      {node}
                    </button>
                    {idx < project.scene04Pipeline.length - 1 && (
                      <ArrowRight
                        size={15}
                        className={`shrink-0 transition-colors ${
                          isPulse ? 'text-[#FF5A36]' : 'text-white/30'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Multi-layer interactive tabs when available (e.g. AquaSentry 5 layers) */}
          {project.scene04Layers && project.scene04Layers.length > 0 && (
            <div className="mt-6 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="space-y-2">
                {project.scene04Layers.map((layer, idx) => (
                  <button
                    key={layer.code}
                    type="button"
                    onClick={() => setActiveLayer(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                      activeLayer === idx
                        ? 'border-accent bg-accent/10 text-ink'
                        : 'border-white/10 bg-card/60 text-mute hover:border-white/25'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">
                        {layer.code}
                      </span>
                      <p className="font-head text-base font-bold text-ink">{layer.title}</p>
                    </div>
                    <Layers size={16} className={activeLayer === idx ? 'text-accent' : 'text-white/25'} />
                  </button>
                ))}
              </div>

              <motion.div
                key={project.scene04Layers[activeLayer].code}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="panel p-6"
              >
                <span className="font-mono text-[0.66rem] tracking-[0.16em] text-[#FF5A36]">
                  {project.scene04Layers[activeLayer].code} ·{' '}
                  {project.scene04Layers[activeLayer].subtitle}
                </span>
                <h3 className="font-display mt-1 text-3xl tracking-[0.04em] text-ink">
                  {project.scene04Layers[activeLayer].title}
                </h3>
                <ul className="mt-4 space-y-2.5 list-disc pl-5 text-sm sm:text-base text-ink/90 marker:text-accent">
                  {project.scene04Layers[activeLayer].bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            </div>
          )}
        </section>

        {/* ================= SCENE 05 & 06: IMPLEMENTATION & STACK ================= */}
        <div className="grid gap-6 py-12 border-b border-white/10 lg:grid-cols-[1.15fr_0.85fr]">
          <section id="doc-scene-05" className="panel p-6 sm:p-8">
            <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent">
              SCENE 05 · TECHNICAL IMPLEMENTATION
            </span>
            <h2 className="font-display mt-1 text-4xl tracking-[0.04em] text-ink">
              HOW THE SYSTEM WORKS
            </h2>
            <ol className="mt-5 space-y-4">
              {project.scene05Implementation.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-3.5 rounded-xl border border-white/8 bg-bg/65 p-4"
                >
                  <span className="font-mono text-xs font-semibold text-accent shrink-0 pt-0.5">
                    0{i + 1}
                  </span>
                  <p className="text-sm sm:text-[0.95rem] text-ink/90 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="doc-scene-06" className="panel p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent">
                SCENE 06 · TECHNOLOGY STACK
              </span>
              <h2 className="font-display mt-1 text-4xl tracking-[0.04em] text-ink">
                TOOLS &amp; HARDWARE
              </h2>
            </div>
            <div className="space-y-4">
              {project.scene06Stack.map((grp) => (
                <div key={grp.group} className="rounded-xl border border-white/8 bg-bg/65 p-4">
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-accent mb-2.5">
                    {grp.group}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ================= SCENE 07: VERIFIED OUTCOMES & LIMITATIONS ================= */}
        <section id="doc-scene-07" className="py-12 border-b border-white/10">
          <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent">
            SCENE 07 · VERIFIED OUTCOMES &amp; LIMITATIONS
          </span>
          <h2 className="font-display mt-1 text-4xl sm:text-5xl tracking-[0.04em] text-ink mb-6">
            EVIDENCE &amp; HONEST SCOPE
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="panel p-6">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-emerald-300 mb-3">
                <CheckCircle2 size={16} /> Verified Outcomes
              </p>
              <ul className="space-y-2.5 list-disc pl-5 text-sm text-ink/90 marker:text-emerald-400">
                {project.scene07Outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
            <div className="panel p-6">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-amber-300 mb-3">
                <AlertTriangle size={16} /> Current Scope &amp; Limitations
              </p>
              <ul className="space-y-2.5 list-disc pl-5 text-sm text-mute marker:text-amber-400">
                {project.scene07Limitations.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= SCENE 08: GITHUB REPOSITORY & RESOURCES ================= */}
        <section id="doc-scene-08" className="pt-12">
          <div className="panel p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <span className="font-mono text-[0.68rem] tracking-[0.18em] text-cine">
                SCENE 08 · REPOSITORY &amp; NEXT EPISODE
              </span>
              <h2 className="font-display mt-1 text-3xl sm:text-4xl tracking-[0.04em] text-ink">
                INSPECT SOURCE &amp; CONTINUE
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn primary !py-2.5 !px-5 !text-xs uppercase tracking-[0.12em]"
                  >
                    <Github size={15} /> GitHub Repository <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-mute py-2">
                    No public repository linked for this project
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn accent !py-2.5 !px-5 !text-xs uppercase tracking-[0.12em]"
                  >
                    Live Application <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="btn !py-3 !px-5 !text-xs uppercase tracking-[0.12em] shrink-0"
            >
              Next: {nextProject.title} <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
