'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaCheck,
  FaExternalLinkAlt,
  FaGooglePlay,
  FaChevronLeft,
  FaChevronRight,
  FaGlobe,
  FaServer,
  FaMobileAlt,
} from 'react-icons/fa';
import { apps, caseStudies, type AppProject, type AppStory, type CaseStudy } from '@/data/portfolio';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

function AppIcon({ app }: { app: AppProject }) {
  if (app.appIcon) {
    return (
      <Image src={app.appIcon} alt={app.name} width={48} height={48} className="rounded-2xl" />
    );
  }
  return <span className="text-3xl">{app.icon}</span>;
}

function ScreenshotCarousel({ app }: { app: AppProject }) {
  const [active, setActive] = useState(0);
  const shots = app.screenshots;
  const currentShot = shots[active] || shots[0];

  const prev = () => setActive((i) => (i - 1 + shots.length) % shots.length);
  const next = () => setActive((i) => (i + 1) % shots.length);

  return (
    <div className="featured-device flex flex-col items-center gap-3">
      <div className="relative">
        <div className="featured-phone relative w-[210px] rounded-[2rem] border-2 bg-[var(--bg-card)] p-2 md:w-[230px]">
          <div className="phone-speaker" />
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.6rem] bg-black">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Image
                  src={currentShot.src}
                  alt={currentShot.alt}
                  fill
                  className="object-contain object-center bg-black"
                  unoptimized
                  sizes="(min-width: 768px) 230px, 210px"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="featured-pedestal" />

      {shots.length > 1 && (
        <div className="flex items-center gap-3">
          <button
            onClick={prev}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#080817] text-white/70 hover:text-white"
            aria-label="Previous screenshot"
          >
            <FaChevronLeft size={10} />
          </button>
          <div className="flex gap-1.5">
            {shots.map((shot, i) => (
              <button
                key={shot.src}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active
                    ? 'w-4 bg-[var(--accent2)]'
                    : 'w-1.5 bg-white/20'
                }`}
                aria-label={shot.caption || `Screenshot ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#080817] text-white/70 hover:text-white"
            aria-label="Next screenshot"
          >
            <FaChevronRight size={10} />
          </button>
        </div>
      )}
    </div>
  );
}

function StoryPanel({ story, accent }: { story: AppStory; accent: string }) {
  if (story.kind === 'engineering') {
    return (
      <div className="story-block p-3.5">
        <p className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">Technical Focus</p>
        <ul className="space-y-1.5 text-xs text-white/80">
          {story.items?.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <FaCheck className="mt-0.5 flex-shrink-0" size={10} style={{ color: accent }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (story.kind === 'problem') {
    return (
      <div className="story-block p-3.5 space-y-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/60">Challenge</p>
          <p className="text-xs text-white/80 mt-0.5">{story.problem}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent2)]">Approach</p>
          <p className="text-xs text-white/80 mt-0.5">{story.response}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="story-block p-3.5">
      <p className="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">Architecture</p>
      <ul className="grid grid-cols-2 gap-1.5 text-xs text-white/80">
        {(story.items || story.contribution)?.map((item) => (
          <li key={item} className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AppLinks({ app }: { app: AppProject }) {
  if (!app.website && !app.playStore) {
    return (
      <div className="flex flex-wrap gap-2.5 pt-2">
        <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/70">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Production-Ready Architecture
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2.5 pt-2">
      {app.website && (
        <a
          href={app.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-4 py-2.5 text-xs font-bold text-white transition-transform hover:scale-105"
        >
          <FaExternalLinkAlt size={10} /> Live Preview
        </a>
      )}
      {app.playStore && (
        <a
          href={app.playStore}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[var(--accent2)] hover:text-[var(--accent2)]"
        >
          <FaGooglePlay size={11} /> Play Store
        </a>
      )}
    </div>
  );
}

function AppShowcase({ app, index }: { app: AppProject; index: number }) {
  const hasScreenshots = app.screenshots.length > 0;
  const isReversed = index % 2 === 1;

  return (
    <motion.div variants={cardVariants} className="featured-work-card p-6 md:p-8 transition-all duration-300">
      <div
        className={`grid items-center gap-8 md:gap-10 ${
          isReversed
            ? 'lg:grid-cols-[1.1fr_0.9fr] lg:[&>*:first-child]:order-2'
            : 'lg:grid-cols-[0.9fr_1.1fr]'
        }`}
      >
        <div className="relative flex justify-center">
          {hasScreenshots ? <ScreenshotCarousel app={app} /> : null}
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex items-start gap-3.5">
            <AppIcon app={app} />
            <div>
              <span
                className="mb-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold"
                style={{
                  background: `${app.accent}22`,
                  border: `1px solid ${app.accent}44`,
                  color: app.accentSecondary,
                }}
              >
                {app.category}
              </span>
              <h3 className="text-2xl font-bold text-white md:text-3xl">{app.name}</h3>
              <p className="mt-1 text-sm font-semibold text-[var(--accent2)]">{app.tagline}</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-white/75">{app.description}</p>

          <StoryPanel story={app.story} accent={app.accentSecondary} />

          <div className="flex flex-wrap gap-1.5">
            {app.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-white/75"
              >
                {tech}
              </span>
            ))}
          </div>

          <AppLinks app={app} />
        </div>
      </div>
    </motion.div>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <motion.div
      variants={cardVariants}
      className="timeline-card flex flex-col justify-between p-6 transition-all duration-200 hover:border-[var(--accent)]/40"
    >
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent2)]">
            {study.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-white/60">
            <FaGlobe size={10} className="text-[var(--accent)]" /> {study.clientRegion}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white">{study.title}</h3>
        <p className="mt-0.5 text-xs font-semibold text-[var(--accent2)]">
          {study.role}
        </p>

        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/75">{study.description}</p>

        {/* Metrics */}
        <div className="mt-3.5 grid grid-cols-3 gap-1.5 text-center">
          {study.metrics.map((m) => (
            <div
              key={m}
              className="rounded-md border border-white/5 bg-white/[0.03] p-1.5 text-[0.7rem] font-semibold text-emerald-400"
            >
              {m}
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className="mt-4 space-y-1.5">
          {study.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-white/75">
              <FaCheck className="mt-1 flex-shrink-0 text-[var(--accent2)]" size={9} />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-3.5">
        {study.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded bg-white/[0.04] px-2 py-0.5 text-[0.7rem] font-medium text-white/65"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Applications() {
  const [activeTab, setActiveTab] = useState<'case-studies' | 'mobile'>('case-studies');

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div id="applications" className="absolute -top-24" />

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
            Featured <span className="gradient-text">Projects &amp; Systems</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
            Selected enterprise platforms, backend architectures, and mobile applications.
          </p>
          <div className="title-line mx-auto mt-4" />

          {/* View switcher */}
          <div className="mt-6 inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('case-studies')}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'case-studies'
                  ? 'bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] text-white shadow'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <FaServer size={11} /> Enterprise Platforms ({caseStudies.length})
            </button>
            <button
              onClick={() => setActiveTab('mobile')}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'mobile'
                  ? 'bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] text-white shadow'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <FaMobileAlt size={11} /> Mobile Apps ({apps.length})
            </button>
          </div>
        </motion.div>

        {activeTab === 'case-studies' ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {apps.map((app, index) => (
              <AppShowcase key={app.id} app={app} index={index} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
