'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaEnvelope, FaFileAlt, FaCheckCircle, FaLaptopCode, FaServer, FaGraduationCap, FaAward } from 'react-icons/fa';

const highlights = [
  {
    icon: <FaServer className="text-[var(--accent)]" />,
    title: 'Enterprise Architecture',
    desc: 'Multi-tenant ERPs, government portals, and microservice APIs with 99.95% uptime.',
  },
  {
    icon: <FaLaptopCode className="text-[var(--accent2)]" />,
    title: 'Full-Stack Modern Web',
    desc: 'High-performance React.js, Next.js SSR, TypeScript, Node.js, and Python/Django.',
  },
  {
    icon: <FaGraduationCap className="text-emerald-400" />,
    title: 'PUCIT Distinction & 3x TA',
    desc: 'BS Software Engineering graduate with distinction; teaching assistant for 3 core courses.',
  },
  {
    icon: <FaAward className="text-amber-400" />,
    title: 'Global Production Track Record',
    desc: 'Delivered 25+ production apps for 20+ clients across UAE, Saudi Arabia, USA, and UK.',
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

        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 text-left"
          >
            <h3 className="mb-4 text-2xl font-bold tracking-[-0.02em] text-white md:text-3xl">
              Senior Full Stack Developer &amp; Web Application Architect
            </h3>

            <div className="space-y-4 text-base leading-[1.8] text-white/75 sm:text-lg">
              <p>
                Results-driven Senior Full Stack Developer and Web Application Architect with a proven track
                record of delivering 25+ production-grade web applications and enterprise platforms across
                20+ international clients spanning the Middle East, Europe, and North America.
              </p>
              <p>
                Expert in architecting and delivering scalable, high-availability solutions using React.js,
                Next.js, Node.js, Express.js, Python, Django, and cloud-native infrastructure (AWS, Docker).
                Specialized in building enterprise SaaS platforms, large-scale ERP systems, government &amp;
                citizen service portals, e-commerce marketplaces, fintech dashboards, and healthcare information
                systems.
              </p>
              <p>
                Deeply skilled in full-lifecycle product engineering — from requirements gathering and system
                design to API architecture, database optimization, CI/CD automation, and production deployment
                at scale. Committed to writing clean, testable, maintainable code that ships on time and exceeds
                client expectations.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="about-cta inline-flex items-center gap-2 bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(106,71,255,0.25)]"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                Get In Touch <FaEnvelope />
              </motion.a>
              <Link href="/resume">
                <motion.span
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-[var(--accent2)] hover:text-[var(--accent2)] cursor-pointer"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaFileAlt /> View Detailed Resume
                </motion.span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all hover:border-[var(--accent)]/40 hover:bg-white/[0.05]"
              >
                <div className="mb-2.5 flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.05] text-lg">
                    {h.icon}
                  </div>
                  <h4 className="text-base font-bold text-white">{h.title}</h4>
                </div>
                <p className="text-xs leading-relaxed text-white/70">{h.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
