'use client';

import { motion } from 'framer-motion';
import {
  FaGraduationCap,
  FaChalkboardTeacher,
  FaCertificate,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCheckCircle,
} from 'react-icons/fa';

const education = {
  degree: 'Bachelor of Science in Software Engineering (BSSE)',
  institution: 'PUCIT (Punjab University College of Information Technology)',
  location: 'Lahore, Pakistan',
  period: 'Apr 2020 – Jun 2024',
  honors: 'Graduated with Distinction',
  taRoles: 'Appointed 3-Time Teaching Assistant (TA)',
  taCourses: ['Data Structures & Algorithms', 'Computer Networks', 'Software Engineering'],
  coreFocus: [
    'Software Architecture & Design Patterns',
    'Full-Stack Web Development',
    'Database Systems (SQL & NoSQL)',
    'Data Structures & Algorithms',
    'Computer Networks & Distributed Systems',
    'Software Testing & QA',
  ],
};

const certifications = [
  {
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
  },
  {
    title: 'Advanced Full-Stack Architecture & System Design',
    issuer: 'System Design & Distributed Apps',
  },
  {
    title: 'Node.js & React.js Professional Development',
    issuer: 'Modern Web Engineering',
  },
  {
    title: 'Amal Career Fellowship',
    issuer: 'Stanford University / Amal Academy',
  },
];

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
            Education &amp; <span className="gradient-text">Certifications</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
            Software engineering foundation from PUCIT and technical certifications.
          </p>
          <div className="title-line mx-auto mt-4" />
        </motion.div>

        <div className="grid gap-8 md:grid-cols-12">
          {/* Main Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-7"
          >
            <div className="timeline-card h-full p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] text-xl text-white">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                      {education.honors}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-white sm:text-xl">
                      {education.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--accent2)]">
                      {education.institution}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                      <FaMapMarkerAlt size={10} className="text-[var(--accent)]" />
                      {education.location}
                    </p>
                  </div>
                </div>

                <span className="flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 px-3 py-1 text-xs font-medium text-white/70">
                  <FaCalendarAlt size={10} />
                  {education.period}
                </span>
              </div>

              {/* Teaching Assistant */}
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <FaChalkboardTeacher className="text-[var(--accent2)]" />
                  <span>{education.taRoles}</span>
                </div>
                <p className="mt-1 text-xs text-white/70">
                  Assisted course instructors, ran lab sessions, and mentored students in:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {education.taCourses.map((c) => (
                    <span
                      key={c}
                      className="rounded-md border border-[var(--accent)]/30 bg-[#0a0a14] px-2.5 py-1 text-xs font-medium text-[var(--accent2)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Core Subjects */}
              <div className="mt-5">
                <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-white/60">
                  Key Coursework
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {education.coreFocus.map((subject) => (
                    <div
                      key={subject}
                      className="flex items-center gap-2 text-xs text-white/75"
                    >
                      <FaCheckCircle className="text-emerald-400 flex-shrink-0" size={11} />
                      <span>{subject}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-5"
          >
            <div className="timeline-card h-full p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
                  <FaCertificate className="text-xl text-[var(--accent2)]" />
                  <h3 className="text-lg font-bold text-white">Certifications</h3>
                </div>

                <div className="mt-5 space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-colors hover:border-[var(--accent)]/30"
                    >
                      <p className="text-sm font-semibold text-white">{cert.title}</p>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">{cert.issuer}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs text-white/70">
                <p className="font-bold text-white">Academic &amp; Professional Rigor</p>
                <p className="mt-1">
                  Combines foundational computer science principles from PUCIT with continuous cloud and full stack certifications.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
