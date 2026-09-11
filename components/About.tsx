'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaEnvelope, FaFileAlt, FaLaptopCode, FaServer, FaGraduationCap, FaCloud } from 'react-icons/fa';

const focusAreas = [
  {
    icon: <FaLaptopCode className="text-[var(--accent2)]" />,
    title: 'Frontend Development',
    desc: 'Interactive web apps and fast SSR storefronts using React, Next.js, TypeScript, and Tailwind CSS.',
  },
  {
    icon: <FaServer className="text-[var(--accent)]" />,
    title: 'Backend & APIs',
    desc: 'RESTful microservices, GraphQL APIs, and real-time WebSocket pipelines built in Node.js and Python.',
  },
  {
    icon: <FaCloud className="text-sky-400" />,
    title: 'Databases & Cloud',
    desc: 'PostgreSQL schema design, Redis caching, Docker containers, and deployments on AWS.',
  },
  {
    icon: <FaGraduationCap className="text-emerald-400" />,
    title: 'PUCIT Distinction & 3x TA',
    desc: 'BS Software Engineering degree with distinction; 3 semesters teaching data structures and networks.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-28">
      <div className="about-bg absolute inset-0 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-10 text-left"
        >
          <h2 className="text-4xl font-black tracking-[-0.04em] text-white md:text-5xl">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="title-line mt-5" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 text-left"
          >
            <h3 className="mb-4 text-2xl font-bold tracking-[-0.02em] text-white md:text-3xl">
              Software engineer focused on scalable web apps &amp; clean APIs.
            </h3>

            <div className="space-y-4 text-base leading-[1.8] text-white/80">
              <p>
                I&apos;m Muhammad Muneeb, a full stack software engineer from Pakistan.
                Over the last 4+ years, I&apos;ve built production web apps, multi-tenant ERP systems,
                government service portals, and real-time dashboards for clients across the Middle East,
                Europe, and North America.
              </p>
              <p>
                I graduated with distinction in Software Engineering from PUCIT (Punjab University College of
                Information Technology), where I was appointed as a 3-time Teaching Assistant for core courses
                in Data Structures, Computer Networks, and Software Engineering.
              </p>
              <p>
                My day-to-day stack centers on Next.js, React, Node.js, and PostgreSQL. I care about writing
                clear, maintainable code, designing clean API boundaries, and delivering features on time without
                technical debt.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="about-cta inline-flex items-center gap-2 bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(106,71,255,0.25)]"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                Get In Touch <FaEnvelope />
              </motion.a>
              <Link href="/resume">
                <motion.span
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-bold text-white transition-colors hover:border-[var(--accent2)] hover:text-[var(--accent2)] cursor-pointer"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaFileAlt /> View Resume
                </motion.span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md transition-all hover:border-[var(--accent)]/40 hover:bg-white/[0.05]"
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.05] text-base">
                    {area.icon}
                  </div>
                  <h4 className="text-sm font-bold text-white">{area.title}</h4>
                </div>
                <p className="text-xs leading-relaxed text-white/70">{area.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
