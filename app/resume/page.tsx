import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft, FaEnvelope, FaRocket } from 'react-icons/fa';
import {
  FaCode,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
  FaTrophy,
  FaUsers,
  FaCertificate,
  FaServer,
  FaLaptopCode,
  FaDatabase,
} from 'react-icons/fa6';
import { SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTypescript } from 'react-icons/si';

export const metadata: Metadata = {
  title: 'Muhammad Muneeb (BSSE) - Senior Full Stack Developer Resume',
  description:
    'Resume of Muhammad Muneeb (BSSE): Senior Full Stack Developer with 4+ years of experience in React, Next.js, Node.js, and PostgreSQL.',
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: 'Muhammad Muneeb (BSSE) - Senior Full Stack Developer Resume',
    description:
      'Explore Muhammad Muneeb\'s experience at Axiom Digital Solutions, CloudBridge Technologies, PUCIT software engineering education, and key enterprise case studies.',
    type: 'website',
    url: '/resume',
  },
};

const contactItems = [
  { icon: FaEnvelope, label: 'muhammadmuneeb1061@gmail.com', href: 'mailto:muhammadmuneeb1061@gmail.com' },
  { icon: FaPhone, label: '+92 305 1621117', href: 'tel:+923051621117' },
  { icon: FaLocationDot, label: 'Samundri, Pakistan (Open to Remote & Relocation)' },
  { icon: FaLinkedin, label: 'linkedin.com/in/m-muneeb', href: 'https://linkedin.com/' },
  { icon: FaGithub, label: 'github.com/usmanghias/muneeb', href: 'https://github.com/usmanghias/muneeb' },
];

const skillGroups = [
  {
    icon: FaLaptopCode,
    title: 'Frontend',
    skills: [
      ['React.js / Next.js', '95%'],
      ['TypeScript', '92%'],
      ['Tailwind CSS', '94%'],
      ['JavaScript (ES6+)', '95%'],
      ['Vue.js', '80%'],
    ],
  },
  {
    icon: FaServer,
    title: 'Backend & APIs',
    skills: [
      ['Node.js / Express', '94%'],
      ['Python / Django', '88%'],
      ['REST APIs & GraphQL', '92%'],
      ['WebSockets', '90%'],
      ['Microservices', '88%'],
    ],
  },
  {
    icon: FaDatabase,
    title: 'Databases & Cloud',
    skills: [
      ['PostgreSQL / MySQL', '92%'],
      ['Redis Caching', '90%'],
      ['MongoDB', '88%'],
      ['AWS (S3, EC2, RDS)', '86%'],
      ['Docker & CI/CD', '88%'],
    ],
  },
];

const stats = [
  { icon: FaCode, value: '4+ Yrs', label: 'Full Stack Experience' },
  { icon: FaUsers, value: '25+', label: 'Shipped Applications' },
  { icon: FaRocket, value: '50K+', label: 'Users Supported' },
  { icon: FaTrophy, value: 'Top Rated', label: 'Upwork Freelancer' },
];

const experiences = [
  {
    period: 'Jan 2024 – Present',
    place: 'Remote (UAE & Saudi Clients)',
    role: 'Senior Full Stack Developer',
    company: 'Axiom Digital Solutions',
    type: 'Full Time',
    subtitle: 'Enterprise Architecture & Cloud Delivery',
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
    subtitle: 'SaaS Engineering & Product Delivery',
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
    type: 'Top Rated on Upwork',
    subtitle: 'Client Delivery & Web Applications',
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
    subtitle: 'Frontend & API Integration',
    points: [
      'Converted Figma and Adobe XD prototypes into responsive, pixel-accurate web interfaces using React.js and Tailwind CSS.',
      'Built and integrated REST API endpoints in Node.js/Express with JWT authentication and input validation.',
      'Participated in sprint planning, daily standups, code reviews, and automated deployment pipelines.',
    ],
  },
];

const projects = [
  ['Citizen Services Portal', 'Government Platform', 'Bilingual visa & document portal for 50,000+ users with 99.95% uptime on AWS.'],
  ['Enterprise ERP Platform', 'Enterprise SaaS', 'Multi-tenant ERP with HR, payroll, inventory, and accounting on Next.js/PostgreSQL.'],
  ['Fintech Analytics Dashboard', 'Fintech Platform', 'Real-time dashboard processing 500K+ daily transactions with sub-50ms query latency.'],
  ['Hospital EHR & Patient Care', 'Healthcare Platform', 'Hospital management platform unifying medical records, appointments, and billing.'],
];

const certifications = [
  'Meta Front-End Developer Professional Certificate',
  'AWS Cloud Practitioner Essentials',
  'Advanced Full-Stack Architecture & System Design',
  'Node.js & React.js Professional Development',
  'Amal Career Fellowship (Stanford / Amal Academy)',
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(0,212,255,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(163,61,255,0.18),transparent_30%),#050712] px-5 py-8 text-white sm:px-8 lg:px-10 print:bg-white print:text-black print:p-0">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col gap-6">
        {/* Navigation / Actions Bar */}
        <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6 lg:flex-row lg:items-center lg:justify-between print:hidden">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent2)] transition-colors hover:text-white"
            >
              <FaArrowLeft /> Back to portfolio
            </Link>
            <h1 className="text-2xl font-black text-white sm:text-3xl">
              Muhammad Muneeb (BSSE)
            </h1>
            <p className="mt-1 text-sm text-white/70 sm:text-base">
              Senior Full Stack Developer · PUCIT Graduate with Distinction
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:border-cyan-300 hover:text-cyan-300"
            >
              Contact Me <FaEnvelope />
            </Link>
            <a
              href="mailto:muhammadmuneeb1061@gmail.com?subject=Opportunity%20for%20Muhammad%20Muneeb"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
            >
              Send Email <FaRocket />
            </a>
          </div>
        </div>

        {/* Resume Main Article */}
        <article className="overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-[#020817] p-5 shadow-2xl sm:p-6 lg:p-8 print:border-none print:bg-white print:text-black print:p-0">
          <div className="grid gap-8 lg:grid-cols-[310px_1fr] print:block">
            {/* Sidebar Column */}
            <aside className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 print:border-none print:bg-transparent print:p-0">
              <div className="relative overflow-hidden rounded-xl border border-white/15 print:hidden">
                <Image
                  src="/profile.jpeg"
                  alt="Muhammad Muneeb"
                  width={900}
                  height={900}
                  priority
                  className="aspect-square w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Open to Opportunities
                </div>
              </div>

              <div className="mt-6 space-y-6 print:space-y-4">
                {/* Contact */}
                <SectionTitle title="Contact" />
                <div className="space-y-2.5 text-xs text-white/85 sm:text-sm print:text-black">
                  {contactItems.map(({ icon: Icon, label, href }) => (
                    <div key={label} className="flex items-center gap-2.5">
                      <Icon className="text-cyan-300 flex-shrink-0 print:text-black" size={13} />
                      {href ? (
                        <a href={href} className="hover:text-cyan-300 break-all transition-colors">
                          {label}
                        </a>
                      ) : (
                        <span className="break-words">{label}</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Education */}
                <SectionTitle title="Education" />
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 print:border-black/20">
                  <div className="flex gap-3">
                    <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300 text-base">
                      <FaGraduationCap />
                    </span>
                    <div>
                      <span className="inline-block rounded-full bg-emerald-500/20 px-2 py-0.5 text-[0.7rem] font-bold text-emerald-300 border border-emerald-500/30">
                        Graduated with Distinction
                      </span>
                      <p className="mt-1 font-bold text-sm text-white print:text-black">
                        BS Software Engineering
                      </p>
                      <p className="text-xs text-cyan-300 print:text-black">
                        PUCIT, Lahore
                      </p>
                      <p className="text-xs text-white/60">Apr 2020 – Jun 2024</p>
                      <div className="mt-2 border-t border-white/10 pt-1.5 text-xs text-white/75 print:text-black/80">
                        <p className="font-semibold text-white/90">3-Time Teaching Assistant:</p>
                        <p className="text-[0.75rem] text-white/65">Data Structures, Networks, Software Eng.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technical Certifications */}
                <SectionTitle title="Certifications" />
                <div className="space-y-1.5 text-xs text-white/80 print:text-black">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-start gap-2">
                      <FaCertificate className="mt-0.5 flex-shrink-0 text-cyan-300 print:text-black" size={10} />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>

                {/* Skills Breakdown */}
                <SectionTitle title="Technical Skills" />
                {skillGroups.map(({ icon: Icon, title, skills }) => (
                  <div key={title} className="space-y-2">
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-300 print:text-black">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-400/10">
                        <Icon size={11} />
                      </span>
                      {title}
                    </h3>
                    {skills.map(([name, value]) => (
                      <div key={name} className="grid grid-cols-[110px_1fr_36px] items-center gap-2 text-xs">
                        <span className="text-white/80 print:text-black">{name}</span>
                        <span className="h-1.5 rounded-full bg-white/10 print:bg-gray-200">
                          <span
                            className="block h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-300"
                            style={{ width: value }}
                          />
                        </span>
                        <span className="text-right text-[0.7rem] text-cyan-300 print:text-black font-semibold">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </aside>

            {/* Main Content Column */}
            <div className="space-y-6 print:p-0">
              {/* Header */}
              <header className="border-b border-white/10 pb-5">
                <h2 className="text-3xl font-black text-white sm:text-4xl print:text-black">
                  MUHAMMAD <span className="text-cyan-400">MUNEEB</span>{' '}
                  <span className="text-lg font-normal text-white/50">(BSSE)</span>
                </h2>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-cyan-300 print:text-black">
                  Senior Full Stack Developer · Web Application Architect
                </p>

                <p className="mt-3 text-sm leading-relaxed text-white/80 print:text-black">
                  Senior full stack engineer with 4+ years of experience building and shipping web applications,
                  multi-tenant ERP platforms, and cloud backends. Core stack: React, Next.js, Node.js, and PostgreSQL.
                  PUCIT graduate with distinction and experienced mentor.
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 text-xs text-white/85">
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">React.js</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">Next.js (SSR)</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">Node.js / Express</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">TypeScript</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">Python / Django</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">PostgreSQL</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">Redis</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">AWS &amp; Docker</span>
                </div>
              </header>

              {/* Metric Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 print:hidden">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-center">
                    <p className="text-xl font-black text-cyan-300">{value}</p>
                    <p className="text-[0.7rem] uppercase text-white/70 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              {/* Work Experience */}
              <SectionTitle title="Work Experience" />
              <div className="space-y-5">
                {experiences.map((item) => (
                  <div
                    key={item.company}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 transition-colors hover:border-cyan-400/40 print:border-black/20"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-2.5">
                      <div>
                        <h3 className="text-base font-bold text-white print:text-black">{item.role}</h3>
                        <p className="text-xs font-semibold text-violet-400 print:text-black">
                          {item.company} · <span className="font-normal text-white/60">{item.place}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block rounded-full bg-cyan-400/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                          {item.type}
                        </span>
                        <p className="text-[0.75rem] text-white/70 mt-0.5">{item.period}</p>
                      </div>
                    </div>

                    <ul className="mt-3 space-y-2 text-xs sm:text-sm text-white/75 print:text-black">
                      {item.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Featured Case Studies */}
              <SectionTitle title="Featured Projects" />
              <div className="grid gap-2.5 sm:grid-cols-2">
                {projects.map(([name, type, description]) => (
                  <div
                    key={name}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 print:border-black/20"
                  >
                    <h4 className="font-bold text-xs sm:text-sm text-white print:text-black">{name}</h4>
                    <p className="text-xs font-semibold text-cyan-300">{type}</p>
                    <p className="mt-1 text-xs text-white/70 print:text-black/70 leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>

              {/* Contact Footer */}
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
                  <Link
                    href="/"
                    className="rounded-full border border-white/20 px-5 py-2 text-xs font-bold text-white hover:text-cyan-300 transition-colors"
                  >
                    Back to Portfolio
                  </Link>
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
    <h3 className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300 print:text-black">
      <span>{title}</span>
      <span className="h-px flex-1 bg-white/15 print:bg-black/20" />
    </h3>
  );
}
