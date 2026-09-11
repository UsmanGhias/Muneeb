'use client';

import { motion } from 'framer-motion';
import {
  FaGraduationCap,
  FaAward,
  FaChalkboardTeacher,
  FaCertificate,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBookOpen,
  FaCheckCircle,
  FaTrophy,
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
    'Relational & NoSQL Database Systems',
    'Data Structures & Algorithms',
    'Computer Networks & Distributed Systems',
    'Software Quality Assurance & Testing',
  ],
};

const certifications = [
  {
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta',
    badge: 'Professional Certificate',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    badge: 'Cloud Architecture',
  },
  {
    title: 'Advanced Full-Stack Architecture & System Design',
    issuer: 'Industry Standard',
    badge: 'System Design',
  },
  {
    title: 'Node.js & React.js Professional Development',
    issuer: 'Advanced Engineering',
    badge: 'Full Stack',
  },
  {
    title: 'Amal Career Fellowship',
    issuer: 'Stanford University / Amal Academy',
    badge: 'Professional Leadership',
  },
];

const achievements = [
  { value: '25+', label: 'Production Web Apps Delivered Worldwide' },
  { value: '20+', label: 'International Clients (UAE, Saudi, US, UK, EU)' },
  { value: '100%', label: 'Client Satisfaction Rating' },
  { value: 'Top Rated', label: 'Freelancer Badge on Upwork' },
  { value: '500K+', label: 'Daily Transactions Handled in Production' },
];

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <h2 className="text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--text-secondary)]">
            Academic software engineering rigor, teaching appointments at PUCIT, verified technical certifications, and industry track record.
          </p>
          <div className="title-line mx-auto mt-5" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="timeline-card relative h-full p-7 md:p-8">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] text-2xl text-white shadow-lg">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                      {education.honors}
                    </span>
                    <h3 className="mt-2 text-xl font-black text-white sm:text-2xl">
                      {education.degree}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[var(--accent2)]">
                      <FaMapMarkerAlt className="text-[var(--accent)]" />
                      {education.institution}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">{education.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent2)]">
                  <FaCalendarAlt />
                  {education.period}
                </div>
              </div>

              {/* Teaching Assistant Spotlight */}
              <div className="mb-6 rounded-2xl border border-[rgba(108,99,255,0.25)] bg-gradient-to-r from-[rgba(108,99,255,0.12)] to-[rgba(0,212,255,0.06)] p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <FaChalkboardTeacher className="text-[var(--accent2)]" />
                  <span>{education.taRoles}</span>
                </div>
                <p className="mt-1 text-xs text-white/75">
                  Selected to mentor undergraduate students, assist faculty with labs, conduct tutorial sessions, and grade assignments in core computer science courses:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {education.taCourses.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-[var(--accent)]/30 bg-[#0a0a14]/60 px-2.5 py-1 text-xs font-semibold text-[var(--accent2)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Core Academic Focus */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white/80">
                  <FaBookOpen className="text-[var(--accent)]" /> Key Coursework & Focus Areas
                </h4>
                <div className="grid gap-2 sm:grid-cols-2">
                  {education.coreFocus.map((subject) => (
                    <div
                      key={subject}
                      className="flex items-start gap-2 rounded-xl bg-white/[0.02] border border-white/5 p-2.5 text-xs text-white/80"
                    >
                      <FaCheckCircle className="mt-0.5 text-emerald-400 flex-shrink-0" />
                      <span>{subject}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications & Industry Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Certifications Card */}
            <div className="timeline-card p-6 md:p-7">
              <h3 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-white">
                <FaCertificate className="text-[var(--accent2)]" />
                Technical Certifications
              </h3>

              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-colors hover:border-[var(--accent)]/40 hover:bg-white/[0.04]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">{cert.title}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                    </div>
                    <span className="flex-shrink-0 rounded-full bg-[rgba(108,99,255,0.18)] border border-[rgba(108,99,255,0.3)] px-2.5 py-0.5 text-[0.7rem] font-semibold text-[var(--accent2)]">
                      {cert.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Card */}
            <div className="timeline-card p-6 md:p-7">
              <h3 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-white">
                <FaTrophy className="text-amber-400" />
                Industry Achievements
              </h3>

              <div className="space-y-2.5">
                {achievements.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5"
                  >
                    <span className="min-w-[64px] font-black text-sm text-[var(--accent2)]">
                      {item.value}
                    </span>
                    <span className="text-xs font-medium text-white/80">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
