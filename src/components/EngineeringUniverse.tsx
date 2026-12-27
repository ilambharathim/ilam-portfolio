import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Wrench, FolderGit2, Compass } from 'lucide-react';
import { engineeringDomains } from '../data/portfolio';

export default function EngineeringUniverse() {
  const [selectedId, setSelectedId] = useState(engineeringDomains[0].id);
  const active =
    engineeringDomains.find((d) => d.id === selectedId) ?? engineeringDomains[0];

  return (
    <section id="universe" className="series-section bg-bg2 border-y border-white/5">
      <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
            <span className="h-px w-7 bg-cine" />
            <span>CHAPTER 02 · INTERCONNECTED DOMAINS</span>
          </div>
          <h2 className="font-display mt-2 text-5xl sm:text-6xl md:text-7xl tracking-[0.04em] text-ink leading-[0.94]">
            A WORLD BUILT AROUND ENGINEERING.
          </h2>
        </div>
        <p className="max-w-md text-sm text-mute leading-relaxed">
          Select any node in the engineering map to inspect what the domain involves, tools used, and practical exposure.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        {/* Interactive Connected Node Architecture */}
        <div className="relative rounded-2xl border border-white/10 bg-bg p-5 sm:p-7 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1)_0%,transparent_65%)]"
          />

          {/* Connected SVG bus */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 220"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35 fill-none"
          >
            <path d="M40 40 H360 M40 110 H360 M40 180 H360" stroke="#38BDF8" strokeOpacity="0.22" />
            <path d="M200 18 V202" stroke="#6366F1" strokeOpacity="0.35" strokeDasharray="4 6" />
          </svg>

          <div className="relative space-y-2.5">
            {engineeringDomains.map((dom) => {
              const isSelected = dom.id === active.id;
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setSelectedId(dom.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-accent bg-accent/12 shadow-[0_0_28px_-10px_rgba(56,189,248,0.55)]'
                      : 'border-white/10 bg-card/65 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg font-mono text-xs font-semibold ${
                        isSelected
                          ? 'bg-accent text-bg'
                          : 'border border-white/15 bg-bg text-accent'
                      }`}
                    >
                      {dom.code}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-xl sm:text-2xl tracking-[0.05em] text-ink leading-none">
                        {dom.title}
                      </span>
                      <span className="mt-1 block truncate font-mono text-[0.65rem] text-mute">
                        {dom.tools.slice(0, 4).join(' · ')}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                      isSelected ? 'bg-[#FF5A36] shadow-[0_0_10px_#FF5A36]' : 'bg-white/20'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Domain Visual Panel */}
        <AnimatePresence mode="wait">
          <motion.article
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="panel p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[0.68rem] tracking-[0.18em] text-[#FF5A36]">
                  DOMAIN {active.code}
                </span>
                <h3 className="font-display mt-1 text-3xl sm:text-4xl tracking-[0.04em] text-ink leading-none">
                  {active.title}
                </h3>
              </div>
              <Cpu className="text-accent shrink-0" size={24} aria-hidden="true" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/8 bg-bg/70 p-4">
                <p className="flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-accent">
                  <Layers size={13} /> What It Involves
                </p>
                <p className="mt-2 text-sm text-ink/90 leading-relaxed">{active.involves}</p>
              </div>
              <div className="rounded-xl border border-white/8 bg-bg/70 p-4">
                <p className="flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-accent">
                  <Compass size={13} /> Technical Interests
                </p>
                <p className="mt-2 text-sm text-ink/90 leading-relaxed">{active.interests}</p>
              </div>
            </div>

            <div>
              <p className="flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-accent mb-2">
                <Wrench size={13} /> Tools &amp; Technologies Used
              </p>
              <div className="flex flex-wrap gap-1.5">
                {active.tools.map((tool) => (
                  <span key={tool} className="tag">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-accent/20 bg-accent/5 p-4 space-y-2">
              <p className="flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-hi">
                <FolderGit2 size={13} /> Practical Exposure &amp; Projects
              </p>
              <p className="text-sm text-ink/90 leading-relaxed">{active.exposure}</p>
              <p className="font-mono text-[0.68rem] text-accent pt-1">
                Related: {active.projects.join(' · ')}
              </p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
