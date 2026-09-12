'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaEnvelope,
  FaPhone,
  FaPrint,
  FaCheck,
  FaCopy,
  FaGraduationCap,
  FaCertificate,
  FaServer,
  FaLaptopCode,
  FaDatabase,
  FaWrench,
  FaLocationDot,
  FaBriefcase,
  FaCode,
  FaShareNodes,
} from 'react-icons/fa6';

const skillGroups = [
  {
    icon: FaLaptopCode,
    title: 'Frontend',
    skills: ['React.js', 'Next.js (SSR)', 'TypeScript', 'Tailwind CSS', 'JavaScript (ES6+)', 'Vue.js'],
  },
  {
    icon: FaServer,
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'Python / Django', 'REST APIs', 'GraphQL', 'WebSockets', 'Microservices'],
  },
  {
    icon: FaDatabase,
    title: 'Databases & Cloud',
    skills: ['PostgreSQL', 'Redis Caching', 'MongoDB', 'MySQL', 'AWS (S3, EC2, RDS)', 'Docker', 'CI/CD'],
  },
  {
    icon: FaWrench,
    title: 'Tooling & Practices',
    skills: ['Git', 'Postman', 'Swagger / OpenAPI', 'Linux / Nginx', 'Jest / TDD', 'Figma'],
  },
];

const experiences = [
  {
    period: 'Jan 2024 – Present',
    place: 'Remote (UAE & Saudi Clients)',
    role: 'Senior Full Stack Developer',
    company: 'Axiom Digital Solutions',
    type: 'Full Time',
    tags: ['Next.js', 'React.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS (EC2, S3, RDS)', 'WebSockets', 'GraphQL'],
    points: [
      'Led development of a bilingual (Arabic/English) government citizen services portal for visa and document verification, serving 50,000+ registered users with 99.95% uptime on AWS.',
      'Architected a multi-tenant ERP platform covering HR, payroll, inventory, and reporting using Next.js, Node.js/Express, PostgreSQL, and Redis caching.',
      'Designed RESTful and GraphQL microservices handling 100K+ daily requests with JWT auth, rate limiting, and automated Swagger/OpenAPI documentation.',
      'Implemented real-time WebSocket communication for citizen status notifications, live chat, and payment gateway webhooks.',
      'Containerized core services with Docker and built automated GitHub Actions CI/CD pipelines deploying to AWS (EC2, S3, RDS).',
    ],
  },
  {
    period: 'Mar 2023 – Dec 2023',
    place: 'Lahore, Pakistan',
    role: 'Full Stack Developer',
    company: 'CloudBridge Technologies',
    type: 'Full Time',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Elasticsearch', 'Next.js', 'Stripe', 'Docker'],
    points: [
      'Built a business SaaS suite with 15+ integrated modules (CRM, invoicing, project management) in React, Node.js, and MongoDB, onboarding 200+ clients in 6 months.',
      'Developed a hospital EHR platform unifying patient records, appointments, and billing, cutting administrative overhead by 40%.',
      'Shipped a multi-vendor e-commerce marketplace with Next.js SSR storefront, Elasticsearch product search, and Stripe/PayPal checkout.',
      'Mentored 3 junior developers, led regular code reviews, and helped standardize Git branching and testing practices.',
    ],
  },
  {
    period: 'Jun 2021 – Feb 2023',
    place: 'Remote (Global Clients)',
    role: 'Full Stack Web Developer',
    company: 'Upwork & Direct Clients',
    type: 'Freelance & Contract',
    tags: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'PostGIS', 'D3.js', 'Redis', 'WebSockets'],
    points: [
      'Delivered 25+ custom web applications for clients across Saudi Arabia, UAE, the US, UK, and Europe with 100% satisfaction.',
      'Built a real-time fintech dashboard processing 500K+ daily transactions with D3.js and sub-50ms Redis query caching.',
      'Created a property marketplace with Next.js SSR, Mapbox geo-search, and PostgreSQL/PostGIS spatial queries.',
      'Engineered an IoT fleet tracking dashboard with live Google Maps telemetry and WebSocket status updates.',
    ],
  },
  {
    period: 'Jan 2021 – May 2021',
    place: 'Remote',
    role: 'Junior Web Developer',
    company: 'NexGen Software Labs',
    type: 'Internship',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'REST APIs', 'Git', 'Figma'],
    points: [
      'Converted Figma and Adobe XD prototypes into responsive, pixel-accurate web interfaces using React.js and Tailwind CSS.',
      'Built and integrated REST API endpoints in Node.js/Express with JWT authentication and input validation.',
      'Participated in sprint planning, daily standups, code reviews, and automated deployment pipelines.',
    ],
  },
];

const projects = [
  {
    title: 'Citizen Services Web Portal',
    category: 'Government Platform',
    desc: 'Bilingual visa and document verification portal serving 50,000+ users with 99.95% uptime on AWS.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    title: 'Multi-Tenant Enterprise ERP',
    category: 'Enterprise SaaS',
    desc: 'Cloud ERP with HR, payroll calculation, inventory workflows, and sub-50ms Redis report queries.',
    stack: ['Next.js', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    title: 'Fintech Analytics Dashboard',
    category: 'Fintech Platform',
    desc: 'High-frequency transaction dashboard handling 500K+ daily events with real-time D3.js visual charts.',
    stack: ['React', 'D3.js', 'Node.js', 'Redis'],
  },
  {
    title: 'Hospital EHR Management',
    category: 'Healthcare Platform',
    desc: 'Unified electronic health records, appointments, and billing portal that reduced admin overhead by 40%.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
  },
];

const certifications = [
  'Meta Front-End Developer Professional Certificate',
  'AWS Cloud Practitioner Essentials',
  'Advanced Full-Stack Architecture & System Design',
  'Node.js & React.js Professional Development',
  'Amal Career Fellowship (Stanford / Amal Academy)',
];

export default function ResumePage() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(0,212,255,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(163,61,255,0.18),transparent_30%),#050712] px-4 py-6 text-white sm:px-8 sm:py-8 lg:px-10 print:bg-white print:text-black print:p-0">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col gap-5">
        {/* Streamlined Utility & Actions Bar (Clean, non-redundant header) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 shadow-xl backdrop-blur-xl sm:px-5 sm:py-3 print:hidden">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-white/80 transition-colors hover:border-cyan-400 hover:text-white"
            >
              <FaArrowLeft size={10} /> Back to portfolio
            </Link>
            <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" />
            <span className="hidden sm:inline-block text-xs font-medium text-white/60">
              Curriculum Vitae · Print &amp; PDF View
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-4 py-2 text-xs font-bold text-white shadow transition-transform hover:scale-105 active:scale-95"
            >
              <FaPrint size={12} /> Save as PDF / Print
            </button>
            <a
              href="mailto:muhammadmuneeb1061@gmail.com?subject=Opportunity%20for%20Muhammad%20Muneeb"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white/90 transition-colors hover:border-cyan-300 hover:text-cyan-300"
            >
              <FaEnvelope size={11} /> Email Me
            </a>
          </div>
        </div>

        {/* Resume Main Container */}
        <article className="overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-[#020817] p-5 shadow-2xl sm:p-6 lg:p-8 print:border-none print:bg-white print:text-black print:p-0">
          <div className="grid gap-8 lg:grid-cols-[300px_1fr] print:block">
            {/* Sidebar Column */}
            <aside className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 print:border-none print:bg-white print:p-0 print:space-y-4">
              {/* Compact Profile Picture & Status Badge (Pulls Technical Skills Above The Fold) */}
              <div className="flex items-center gap-3.5 border-b border-white/10 pb-4 print:hidden">
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-cyan-400/40 bg-[#0c142b] shadow-md">
                  <Image
                    src="/profile.jpeg"
                    alt="Muhammad Muneeb"
                    width={120}
                    height={120}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white leading-tight">Muhammad Muneeb</h3>
                  <p className="text-[0.72rem] font-semibold text-cyan-300 mt-0.5">Senior Full Stack Dev</p>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[0.65rem] font-semibold text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Roles
                  </span>
                </div>
              </div>

              {/* Contact Information with Click-To-Copy Feedback */}
              <div className="space-y-2.5">
                <SectionTitle title="Contact" />
                <div className="space-y-2 text-xs print:text-black">
                  {/* Email with copy feedback */}
                  <div className="group flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 transition-colors hover:border-cyan-400/40 print:border-none print:p-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <FaEnvelope className="text-cyan-300 flex-shrink-0 print:text-black" size={12} />
                      <a
                        href="mailto:muhammadmuneeb1061@gmail.com"
                        className="truncate text-white/90 hover:text-cyan-300 print:text-black transition-colors"
                      >
                        muhammadmuneeb1061@gmail.com
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('muhammadmuneeb1061@gmail.com', 'email')}
                      className={`flex-shrink-0 flex items-center gap-1 rounded px-2 py-1 text-[0.65rem] font-semibold transition-all print:hidden ${
                        copied === 'email'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-white/5 text-white/70 hover:bg-cyan-500/20 hover:text-cyan-300 border border-white/10'
                      }`}
                      title="Click to copy email address"
                    >
                      {copied === 'email' ? (
                        <>
                          <FaCheck size={9} /> Copied!
                        </>
                      ) : (
                        <>
                          <FaCopy size={9} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone with copy feedback */}
                  <div className="group flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 transition-colors hover:border-cyan-400/40 print:border-none print:p-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <FaPhone className="text-cyan-300 flex-shrink-0 print:text-black" size={12} />
                      <a
                        href="tel:+923051621117"
                        className="text-white/90 hover:text-cyan-300 print:text-black transition-colors"
                      >
                        +92 305 1621117
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('+92 305 1621117', 'phone')}
                      className={`flex-shrink-0 flex items-center gap-1 rounded px-2 py-1 text-[0.65rem] font-semibold transition-all print:hidden ${
                        copied === 'phone'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-white/5 text-white/70 hover:bg-cyan-500/20 hover:text-cyan-300 border border-white/10'
                      }`}
                      title="Click to copy phone number"
                    >
                      {copied === 'phone' ? (
                        <>
                          <FaCheck size={9} /> Copied!
                        </>
                      ) : (
                        <>
                          <FaCopy size={9} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-white/80 print:border-none print:p-0 print:text-black">
                    <FaLocationDot className="text-cyan-300 flex-shrink-0 print:text-black" size={12} />
                    <span>Samundri, Pakistan (Open to Remote &amp; Relocation)</span>
                  </div>
                </div>
              </div>

              {/* Technical Skills — Positioned High for Instant Above-The-Fold Visibility */}
              <div className="space-y-3">
                <SectionTitle title="Technical Skills" />
                {skillGroups.map(({ icon: Icon, title, skills }) => (
                  <div key={title} className="space-y-1.5">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300 print:text-black">
                      <Icon size={11} className="print:hidden text-cyan-300" />
                      {title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[0.7rem] font-medium text-white/85 print:border-gray-300 print:bg-gray-100 print:text-black"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Education (PUCIT Distinction & 3x TA) */}
              <div className="space-y-2.5">
                <SectionTitle title="Education" />
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 print:border-gray-200 print:bg-white print:p-0 education-card-print">
                  <div className="flex items-start gap-2.5">
                    <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300 text-sm print:hidden">
                      <FaGraduationCap />
                    </span>
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-emerald-500/20 px-2 py-0.5 text-[0.68rem] font-bold text-emerald-300 border border-emerald-500/30 print:border-gray-300 print:bg-gray-100 print:text-black">
                        Graduated with Distinction
                      </span>
                      <p className="mt-1 font-bold text-xs text-white print:text-black">
                        BS Software Engineering (BSSE)
                      </p>
                      <p className="text-[0.75rem] font-medium text-cyan-300 print:text-gray-800">
                        PUCIT, Lahore &bull; 2020 &ndash; 2024
                      </p>
                      <div className="mt-2 border-t border-white/10 pt-1.5 text-[0.75rem] text-white/80 print:border-gray-200 print:text-gray-800">
                        <p className="font-semibold text-white/95 print:text-black">3-Time Appointed Teaching Assistant:</p>
                        <p className="text-white/65 print:text-gray-700">Data Structures &amp; Algorithms, Computer Networks, Software Engineering</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-2">
                <SectionTitle title="Certifications" />
                <div className="space-y-1.5 text-xs text-white/80 print:text-gray-800">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-start gap-2">
                      <FaCertificate className="mt-0.5 flex-shrink-0 text-cyan-300 print:text-black" size={9} />
                      <span className="text-[0.75rem] leading-snug">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Content Column */}
            <div className="space-y-6 print:space-y-4 print:p-0">
              {/* Sole Authoritative Resume Header */}
              <header className="border-b border-white/10 pb-5 print:border-gray-300 print:pb-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl print:text-black">
                      MUHAMMAD <span className="text-cyan-400 print:text-black">MUNEEB</span>{' '}
                      <span className="text-base font-normal text-white/50 print:text-gray-600">(BSSE)</span>
                    </h1>
                    <p className="mt-1 text-sm font-bold uppercase tracking-wider text-cyan-300 print:text-black">
                      Senior Full Stack Developer &bull; Web Application Architect
                    </p>
                  </div>
                  <div className="hidden print:block text-right text-xs text-gray-700">
                    <p>muhammadmuneeb1061@gmail.com &bull; +92 305 1621117</p>
                    <p>Samundri, Pakistan (Open to Remote &amp; Relocation)</p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-white/80 print:text-gray-800">
                  Senior full stack engineer with 4+ years of experience building and shipping web applications,
                  multi-tenant ERP platforms, and cloud backends using React, Next.js, Node.js, and PostgreSQL.
                  PUCIT graduate with distinction and experienced technical mentor.
                </p>

                {/* Header Core Stack Quick Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5 text-xs text-white/85 print:hidden">
                  {['React.js', 'Next.js (SSR)', 'Node.js / Express', 'TypeScript', 'PostgreSQL', 'Redis', 'AWS', 'Docker'].map((tech) => (
                    <span key={tech} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.72rem] font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </header>

              {/* Work Experience with Explicit Technology Tags */}
              <div className="space-y-4">
                <SectionTitle title="Work Experience" />
                <div className="space-y-5 print:space-y-4">
                  {experiences.map((item) => (
                    <div
                      key={item.company}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 transition-colors hover:border-cyan-400/40 print:border-gray-200 print:bg-white print:p-0 job-card-print"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-2.5 print:border-gray-200 print:pb-1.5">
                        <div>
                          <h3 className="text-base font-bold text-white print:text-black">{item.role}</h3>
                          <p className="text-xs font-semibold text-violet-400 print:text-gray-800">
                            {item.company} &bull; <span className="font-normal text-white/60 print:text-gray-600">{item.place}</span>
                          </p>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="inline-block rounded-full bg-cyan-400/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-300 print:border print:border-gray-300 print:bg-gray-100 print:text-black">
                            {item.type}
                          </span>
                          <p className="text-[0.75rem] text-white/70 mt-0.5 print:text-gray-600">{item.period}</p>
                        </div>
                      </div>

                      {/* Explicit Technology Tags Under Job Position */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 print:mt-1.5">
                        <span className="text-[0.68rem] font-bold uppercase tracking-wider text-white/50 print:text-gray-700">
                          Tech:
                        </span>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.7rem] font-medium text-cyan-300 print:border-gray-300 print:bg-gray-100 print:text-black"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-3 space-y-2 text-xs sm:text-sm text-white/75 print:text-gray-800">
                        {item.points.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300 print:bg-black" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Projects & Architecture Systems */}
              <div className="space-y-3.5">
                <SectionTitle title="Featured Projects" />
                <div className="grid gap-3 sm:grid-cols-2">
                  {projects.map((proj) => (
                    <div
                      key={proj.title}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 print:border-gray-200 print:bg-white project-card-print"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <h4 className="font-bold text-xs sm:text-sm text-white print:text-black">{proj.title}</h4>
                        <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 text-[0.65rem] font-semibold text-cyan-300 print:border print:border-gray-300 print:text-black">
                          {proj.category}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-white/70 print:text-gray-700 leading-relaxed">{proj.desc}</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {proj.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded bg-white/[0.03] px-1.5 py-0.5 text-[0.65rem] font-medium text-white/60 print:bg-gray-100 print:text-black"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Printable Footer / Contact Prompt */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-center print:hidden">
                <p className="text-xs text-white/70">
                  Ready to discuss full-time roles, engineering projects, or technical consulting?
                </p>
                <div className="mt-2.5 flex flex-wrap justify-center gap-3">
                  <a
                    href="mailto:muhammadmuneeb1061@gmail.com"
                    className="rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-5 py-2 text-xs font-bold text-white shadow hover:scale-105 transition-transform"
                  >
                    Email: muhammadmuneeb1061@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="rounded-full border border-white/20 px-5 py-2 text-xs font-bold text-white hover:text-cyan-300 transition-colors"
                  >
                    Print / Save PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300 print:text-black">
      <span>{title}</span>
      <span className="h-px flex-1 bg-white/15 print:bg-gray-300" />
    </h3>
  );
}
