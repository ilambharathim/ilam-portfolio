import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronDown,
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
} from 'lucide-react';
import {
  codingPlatforms,
  educationRecord,
  experiences,
  me,
  researchDirection,
  skillArsenal,
  verifiedAchievements,
  verifiedCertifications,
} from '../data/portfolio';
import TiltCard from './TiltCard';

const ext = { target: '_blank', rel: 'noreferrer' };

export function ExperienceEpisodes() {
  const [openEp, setOpenEp] = useState(experiences[0].episode);

  return (
    <section id="experience" className="series-section bg-bg2 border-y border-white/5">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
            <span className="h-px w-7 bg-accent" />
            <span>CHAPTER 04 · CAREER TIMELINE</span>
          </div>
          <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.94]">
            EVERY EXPERIENCE BUILDS THE NEXT CHAPTER.
          </h2>
        </div>
        <p className="text-sm text-mute max-w-md">
          Each internship episode pairs hardware or simulation work with concrete tools and related projects.
        </p>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => {
          const isOpen = openEp === exp.episode;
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
                onClick={() => setOpenEp(isOpen ? '' : exp.episode)}
                className="flex w-full items-start sm:items-center justify-between gap-4 px-5 py-5 sm:px-7 text-left cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 min-w-0">
                  <span className="font-mono shrink-0 text-xs font-semibold tracking-[0.18em] text-[#FF5A36]">
                    {exp.episode}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl sm:text-3xl tracking-[0.05em] text-ink leading-tight">
                      {exp.org}
                      {exp.unit ? ` — ${exp.unit}` : ''}
                    </h3>
                    <p className="text-sm text-hi mt-0.5">
                      {exp.role} · {exp.focus}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden md:inline font-mono text-xs text-mute">
                    {exp.timeline} · {exp.location}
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
                        {exp.timeline} · {exp.location}
                      </p>
                      <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-4xl">
                        {exp.summary}
                      </p>
                      <ul className="mt-4 space-y-2 list-disc pl-5 text-sm text-mute marker:text-[#FF5A36]">
                        {exp.contributions.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/8 bg-bg/70 p-3.5">
                          <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-accent">
                            Related Skills
                          </span>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {exp.relatedSkills.map((s) => (
                              <span key={s} className="tag">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="rounded-xl border border-white/8 bg-bg/70 p-3.5">
                          <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-accent">
                            Related Projects / Work
                          </span>
                          <p className="mt-2 text-xs sm:text-sm text-ink">
                            {exp.relatedProjects.join(' · ')}
                          </p>
                        </div>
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
  );
}

export function ResearchRoom() {
  return (
    <section id="research" className="series-section circuit-grid">
      <div className="mb-8">
        <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
          <FlaskConical size={15} />
          <span>CHAPTER 05 · RESEARCH LABORATORY</span>
        </div>
        <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.94]">
          QUESTIONS THAT LEAD TO DISCOVERY.
        </h2>
      </div>

      <article className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-[#0e1726] via-bg2 to-[#0b0e17] p-6 sm:p-10 shadow-[0_32px_80px_-28px_rgba(56,189,248,0.2)]">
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
              {researchDirection.status}
            </span>
            <span className="tag">Target Journal: {researchDirection.journal}</span>
          </div>

          <h3 className="font-head text-2xl sm:text-3xl font-bold text-ink leading-snug max-w-4xl">
            {researchDirection.title}
          </h3>
          <p className="mt-4 max-w-3xl text-sm sm:text-base text-mute leading-relaxed">
            {researchDirection.summary}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {researchDirection.concepts.map((c) => (
              <div
                key={c.code}
                className="rounded-xl border border-white/10 bg-bg/75 p-4 backdrop-blur-sm transition-colors hover:border-accent/45"
              >
                <span className="font-mono text-[0.64rem] tracking-[0.16em] text-accent">
                  {c.code}
                </span>
                <h4 className="mt-1 font-head text-sm font-bold text-ink">{c.title}</h4>
                <p className="mt-1.5 text-xs text-mute leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}

export function TechnicalArsenal() {
  const [tab, setTab] = useState('ALL');
  const shown = tab === 'ALL' ? skillArsenal : skillArsenal.filter((g) => g.id === tab);

  return (
    <section id="skills" className="series-section bg-bg2 border-y border-white/5">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-accent">
            <Cpu size={15} />
            <span>CHAPTER 06 · TECHNICAL ARSENAL</span>
          </div>
          <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.94]">
            TOOLS ARE EXTENSIONS OF ENGINEERING THINKING.
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={tab === 'ALL'}
            onClick={() => setTab('ALL')}
            className={`btn !py-1.5 !px-3.5 !text-[0.68rem] uppercase tracking-[0.12em] ${
              tab === 'ALL' ? 'primary' : 'ghost'
            }`}
          >
            ALL
          </button>
          {skillArsenal.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={tab === g.id}
              onClick={() => setTab(g.id)}
              className={`btn !py-1.5 !px-3.5 !text-[0.68rem] uppercase tracking-[0.12em] ${
                tab === g.id ? 'primary' : 'ghost'
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {shown.map((group) => (
          <motion.article layout key={group.id} className="panel p-6 flex flex-col gap-4">
            <div>
              <h3 className="font-display text-3xl tracking-[0.05em] text-ink">{group.title}</h3>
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
            <div className="mt-auto border-t border-white/10 pt-3.5">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
                Linked Projects &amp; Internships:{' '}
              </span>
              <span className="font-mono text-[0.7rem] text-mute">
                {group.usedIn.join(' · ')}
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-bg/75 p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/35 bg-accent/10 text-accent">
            <Code2 size={21} />
          </span>
          <div>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-accent">
              Coding Platforms
            </p>
            <h3 className="font-display text-2xl sm:text-3xl tracking-[0.04em] text-ink">
              ALGORITHMIC PRACTICE
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
          {codingPlatforms.map((s) => (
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
  );
}

export function RecognitionWall() {
  return (
    <section id="milestones" className="series-section">
      <div className="mb-10">
        <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-cine">
          <Award size={15} className="text-cine" />
          <span>CHAPTER 07 · RECOGNITION &amp; CREDENTIALS</span>
        </div>
        <h2 className="font-display mt-2 text-5xl sm:text-6xl tracking-[0.04em] text-ink leading-[0.94]">
          MILESTONES ALONG THE JOURNEY.
        </h2>
      </div>

      {/* Verified Achievements */}
      <div className="grid gap-5 md:grid-cols-2 mb-12">
        {verifiedAchievements.map((a) => (
          <TiltCard key={a.title} className="flex">
            <article className="panel relative w-full overflow-hidden p-7 flex flex-col gap-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cine/15 blur-2xl"
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.66rem] tracking-[0.18em] text-[#FF5A36]">
                  {a.code}
                </span>
                <Award size={20} className="text-[#FF5A36]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl sm:text-4xl tracking-[0.04em] text-ink leading-none">
                {a.title}
              </h3>
              <span className="tag self-start !border-cine/40 !bg-cine/12 !text-red-200">
                {a.subtitle}
              </span>
              <p className="text-sm sm:text-base text-mute leading-relaxed mt-1">{a.detail}</p>
            </article>
          </TiltCard>
        ))}
      </div>

      {/* Education Archive + Editorial Certifications */}
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <article className="panel p-6 sm:p-8 flex flex-col gap-3">
          <div className="flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.16em] text-accent">
            <GraduationCap size={16} />
            <span>EDUCATION ARCHIVE</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl tracking-[0.04em] text-ink leading-tight">
            {educationRecord.institution}
          </h3>
          <p className="text-base text-ink/90">{educationRecord.degree}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="tag">{educationRecord.duration}</span>
            <span className="tag">CGPA: {educationRecord.cgpa}</span>
            <span className="tag">{educationRecord.location}</span>
          </div>
        </article>

        <div className="panel p-6 sm:p-8">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-accent mb-4">
            VERIFIED CERTIFICATIONS ({verifiedCertifications.length})
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {verifiedCertifications.map((cert) => (
              <li
                key={cert.title}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-bg/70 px-4 py-3"
              >
                <div className="min-w-0">
                  <span className="block text-sm font-medium text-ink leading-snug">
                    {cert.title}
                  </span>
                  <span className="block font-mono text-[0.64rem] text-mute mt-0.5">
                    {cert.issuer}
                  </span>
                </div>
                {cert.score && <span className="tag shrink-0">{cert.score}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FinalEpisode({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section id="contact" className="series-section bg-bg2 border-t border-white/5 circuit-grid">
      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-card via-bg to-bg p-7 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.22em] text-[#FF5A36]">
              <span className="h-px w-8 bg-[#FF5A36]" />
              <span>CHAPTER 08 · FINALE</span>
            </div>
            <h2 className="font-display mt-3 text-5xl sm:text-6xl md:text-7xl tracking-[0.04em] text-ink leading-[0.92]">
              TO BE CONTINUED...
            </h2>
            <blockquote className="mt-5 border-l-2 border-accent pl-4 text-base sm:text-lg text-ink/90 leading-relaxed max-w-xl">
              &ldquo;Engineering is not just about designing circuits or writing code. It is about understanding systems, solving constraints and building things that make a difference.&rdquo;
            </blockquote>
            <p className="font-display mt-5 text-2xl sm:text-3xl tracking-[0.06em] text-accent">
              THE NEXT CHAPTER STARTS HERE.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={me.linkedin}
                {...ext}
                className="btn primary !py-3 !px-5 !text-xs uppercase tracking-[0.12em]"
              >
                <Linkedin size={16} /> CONNECT WITH ME
              </a>
              <a
                href={me.github}
                {...ext}
                className="btn !py-3 !px-5 !text-xs uppercase tracking-[0.12em]"
              >
                <Github size={16} /> EXPLORE MY GITHUB
              </a>
              <a
                href={me.resume}
                download={me.resumeFilename}
                className="btn cine !py-3 !px-5 !text-xs uppercase tracking-[0.12em]"
              >
                <Download size={16} /> DOWNLOAD RESUME
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="btn ghost !py-3 !px-4 !text-xs uppercase tracking-[0.12em]"
              >
                <Eye size={15} /> PREVIEW RESUME
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2.5 border-t border-white/10 pt-5 text-xs sm:text-sm text-mute">
              <a
                href={`mailto:${me.email}`}
                className="inline-flex items-center gap-2 font-mono text-hi hover:underline break-all"
              >
                <Mail size={15} className="text-accent shrink-0" />
                {me.email}
              </a>
              <a
                href={`tel:${me.phone}`}
                className="inline-flex items-center gap-2 font-mono text-ink hover:text-accent"
              >
                <Phone size={15} className="text-accent shrink-0" />
                {me.phoneDisplay}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-accent shrink-0" />
                {me.location}
              </span>
            </div>
          </div>

          {/* Closing portrait */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-bg">
              <img
                src={me.portraitEditorial}
                alt="Ilam Bharathi M"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_15%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-85"
              />
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                <span className="font-display text-2xl tracking-[0.06em] text-ink">
                  {me.fullName}
                </span>
                <a
                  href={me.linkedin}
                  {...ext}
                  aria-label="LinkedIn"
                  className="btn !p-2"
                >
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
