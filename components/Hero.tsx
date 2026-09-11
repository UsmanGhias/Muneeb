'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaEnvelope, FaFileAlt, FaGithub, FaLinkedin, FaPhone, FaUser } from 'react-icons/fa';
import OrbitPortrait from './OrbitPortrait';

const linkedInUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || '';

const socials = [
  { icon: <FaEnvelope />, href: 'mailto:muhammadmuneeb1061@gmail.com', label: 'Email' },
  { icon: <FaPhone />, href: 'tel:+923051621117', label: 'Phone' },
  { icon: <FaGithub />, href: 'https://github.com/usmanghias/muneeb', label: 'GitHub' },
  ...(linkedInUrl
    ? [{ icon: <FaLinkedin />, href: linkedInUrl, label: 'LinkedIn' }]
    : []),
];

const metrics = [
  { value: '25+', label: 'Production Apps Delivered Worldwide' },
  { value: '4+ Yrs', label: 'Senior Full Stack & Architecture' },
  { value: '20+', label: 'Global Clients (UAE, Saudi, US, UK)' },
  { value: '500K+', label: 'Daily Transactions Handled' },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 sm:pt-32 lg:pt-24">
      <div className="hero-shell absolute inset-x-0 top-0 h-full pointer-events-none" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 pb-20 pt-8 sm:px-8 lg:px-10 lg:pb-16 lg:pt-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="text-center lg:text-left"
          >
            <div className="availability-pill mx-auto mb-6 lg:mx-0">
              <span />
              Open to Remote &amp; Relocation
            </div>

            <p className="mb-2 text-base font-semibold text-[var(--accent2)]">Hello, I&apos;m</p>
            <h1 className="mb-3 text-5xl font-black leading-[0.98] tracking-[-0.05em] text-white sm:text-6xl xl:text-7xl">
              Muhammad
              <br />
              <span className="gradient-text">Muneeb</span>
            </h1>
            <h2 className="mb-2 text-xl font-bold text-white/90 sm:text-2xl">
              Senior Full Stack Developer &amp; Web Architect
            </h2>
            <p className="mb-5 text-sm font-medium uppercase tracking-wider text-[var(--accent2)]">
              BS Software Engineering (PUCIT) · 4+ Years Experience
            </p>
            <p className="mx-auto mb-4 max-w-xl text-base leading-relaxed text-white/75 lg:mx-0">
              Specialized in architecting scalable enterprise SaaS platforms, multi-tenant ERP systems,
              government citizen service portals, and high-throughput fintech dashboards using React.js,
              Next.js, Node.js, Python, and cloud infrastructure (AWS, Docker).
            </p>
            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-white/75 lg:mx-0">
              Delivered 25+ production applications for 20+ international clients across the Middle East,
              Europe, and North America with 100% satisfaction.
            </p>

            <div className="mb-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                className="primary-cta"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                Hire Me <FaArrowRight />
              </motion.a>
              <Link href="/resume">
                <motion.span
                  className="secondary-cta inline-flex items-center gap-2 cursor-pointer"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaFileAlt /> View Resume
                </motion.span>
              </Link>
              <motion.a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('about');
                }}
                className="secondary-cta"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaUser /> About Me
              </motion.a>
            </div>

            <div className="mb-8 flex justify-center gap-3 lg:justify-start">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="social-orb"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="hero-metrics mx-auto max-w-xl lg:mx-0 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="hero-metric">
                  <strong>{metric.value}</strong>
                  <small>{metric.label}</small>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative pb-10 lg:justify-self-end lg:pb-0"
          >
            <OrbitPortrait showLocation />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
