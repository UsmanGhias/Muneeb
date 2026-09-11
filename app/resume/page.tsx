import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft, FaDownload, FaExternalLinkAlt, FaPrint } from 'react-icons/fa';
import {
  FaCode,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
  FaRocket,
  FaTrophy,
  FaUsers,
  FaCertificate,
  FaServer,
  FaLaptopCode,
  FaDatabase,
  FaGlobe,
  FaAward,
  FaCheck,
} from 'react-icons/fa6';
import { SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTypescript } from 'react-icons/si';

export const metadata: Metadata = {
  title: 'Muhammad Muneeb (BSSE) - Senior Full Stack Developer & Architect Resume',
  description:
    'Official resume of Muhammad Muneeb (BSSE): Senior Full Stack Developer and Web Application Architect with 4+ years of experience delivering 25+ enterprise web applications.',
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
    title: 'Frontend Engineering',
    skills: [
      ['React.js / Next.js', '95%'],
      ['TypeScript', '92%'],
      ['Tailwind CSS', '94%'],
      ['JavaScript (ES6+)', '95%'],
      ['Vue.js / Nuxt.js', '80%'],
    ],
  },
  {
    icon: FaServer,
    title: 'Backend & APIs',
    skills: [
      ['Node.js / Express', '94%'],
      ['Python / Django / DRF', '88%'],
      ['RESTful APIs & GraphQL', '92%'],
      ['WebSockets / Real-Time', '90%'],
      ['Microservices & RBAC', '88%'],
    ],
  },
  {
    icon: FaDatabase,
    title: 'Databases & Cloud',
    skills: [
      ['PostgreSQL / MySQL', '92%'],
      ['MongoDB & NoSQL', '88%'],
      ['Redis Caching', '90%'],
      ['AWS (S3, EC2, RDS)', '86%'],
      ['Docker & CI/CD', '88%'],
    ],
  },
];

const stats = [
  { icon: FaCode, value: '25+', label: 'Production Apps Delivered' },
  { icon: FaUsers, value: '20+', label: 'International Clients' },
  { icon: FaRocket, value: '500K+', label: 'Daily Transactions Processed' },
  { icon: FaTrophy, value: '100%', label: 'Client Satisfaction (Top Rated)' },
];

const experiences = [
  {
    period: 'Jan 2024 – Present',
    place: 'Remote (UAE & Saudi Clients)',
    role: 'Senior Full Stack Developer',
    company: 'Axiom Digital Solutions',
    type: 'Full Time',
    subtitle: 'Enterprise Web Architecture, API Design & Scalable Product Delivery',
    points: [
      'Citizen Services Portal (Government): Lead full-stack development of a large-scale citizen services web portal connecting government agencies with citizens for visa processing, document verification, permit applications, and real-time status tracking — serving 50,000+ registered users with 99.95% uptime and Arabic/English bilingual interface.',
      'Enterprise ERP Platform: Architected and built a multi-tenant ERP web application with modules for HR management, payroll processing, inventory control, procurement workflows, financial reporting, and role-based admin dashboards using Next.js, Node.js/Express, PostgreSQL, and Redis caching.',
      'Backend API Architecture: Designed scalable RESTful API & GraphQL microservice layer handling 100K+ daily requests with JWT authentication, rate limiting, request validation, comprehensive error handling, pagination, and auto-generated Swagger/OpenAPI documentation.',
      'Real-Time Communication: Implemented WebSocket-based real-time notification system, live chat module, and event-driven webhook integrations for third-party service connectivity (payment gateways, SMS, email, government APIs).',
      'DevOps & Infrastructure: Established Docker containerized deployments on AWS (EC2, RDS, S3, CloudFront), GitHub Actions CI/CD pipelines, automated testing (Jest, Cypress), blue-green deployment strategies, and Sentry/CloudWatch monitoring.',
    ],
  },
  {
    period: 'Mar 2023 – Dec 2023',
    place: 'Lahore, Pakistan',
    role: 'Full Stack Developer',
    company: 'CloudBridge Technologies',
    type: 'Full Time',
    subtitle: 'Full-Stack Product Engineering, SaaS Development & Client Delivery',
    points: [
      'SaaS Business Management Suite: Built end-to-end SaaS platform with 15+ integrated modules (CRM, invoicing, project management, time tracking, team collaboration, analytics) using React.js, Node.js/Express, MongoDB, and Stripe billing — onboarding 200+ business clients within first 6 months.',
      'Healthcare Information System: Developed full-stack hospital management platform unifying patient records (EHR), appointment scheduling, pharmacy dispensing, lab queue management, billing, and real-time doctor dashboards with React.js frontend and Node.js/PostgreSQL backend. Reduced administrative overhead by 40%.',
      'E-Commerce Marketplace: Delivered multi-vendor e-commerce platform with Next.js SSR storefront, product catalog with advanced filtering/search (Elasticsearch), shopping cart, Stripe/PayPal checkout, vendor dashboards, inventory management, and automated order notification workflows.',
      'Team Collaboration: Mentored 3 junior developers, conducted code reviews, established Git branching standards, and implemented test-driven development practices across all projects.',
    ],
  },
  {
    period: 'Jun 2021 – Feb 2023',
    place: 'Remote (Global Clients)',
    role: 'Full Stack Web Developer (Freelance)',
    company: 'Upwork & Direct Clients',
    type: 'Top Rated Freelancer',
    subtitle: 'End-to-End Web Application Development & International Client Delivery',
    points: [
      '25+ Production Deployments: Delivered 25+ custom end-to-end web applications for international clients across Saudi Arabia, UAE, USA, UK, and Europe — spanning e-commerce, SaaS, fintech, real estate, and logistics domains with 100% client satisfaction and Top Rated badge on Upwork.',
      'Fintech Dashboard Platform: Built real-time financial analytics dashboard with React.js, D3.js data visualizations, Node.js/Express backend processing 500K+ daily transactions, PostgreSQL with optimized indexing, and Redis caching achieving sub-50ms query response times.',
      'Real Estate Listing Portal: Developed comprehensive property marketplace with Next.js SSR, Mapbox geo-search, virtual tour integration, mortgage calculator, agent booking system, Node.js backend, and PostgreSQL with PostGIS spatial queries for location-based filtering.',
      'Logistics & Fleet Management System: Engineered real-time fleet tracking dashboard with live GPS map visualization (Google Maps API), driver assignment workflows, delivery status updates via WebSocket, route optimization algorithms, and automated dispatch notification system.',
      'Corporate Websites & Portals: Delivered 10+ high-performance corporate websites and admin portals with Next.js, headless CMS (Strapi/Sanity), multi-language support (i18n), SEO optimization (Core Web Vitals), and analytics integration (Google Analytics, Mixpanel).',
    ],
  },
  {
    period: 'Jan 2021 – May 2021',
    place: 'Remote',
    role: 'Junior Web Developer (Internship)',
    company: 'NexGen Software Labs',
    type: 'Internship',
    subtitle: 'Frontend Development, REST API Integration & Agile Delivery',
    points: [
      'Frontend Engineering: Translated Figma/Adobe XD prototypes into responsive, cross-browser web interfaces using React.js, Tailwind CSS, and Material UI with pixel-perfect accuracy and smooth animations.',
      'API Integration & Backend Support: Built and integrated RESTful API endpoints using Node.js/Express, implemented JWT authentication, form validation, error handling, and data serialization across multiple client projects.',
      'Agile Practices: Participated in sprint planning, daily standups, code reviews, and retrospectives; contributed to CI/CD pipeline setup and automated deployment workflows on Vercel and Netlify.',
    ],
  },
];

const projects = [
  ['Citizen Services Portal', 'Government Portal', 'Bilingual visa & document portal for 50,000+ users with 99.95% uptime on AWS.'],
  ['Enterprise ERP Platform', 'Enterprise SaaS', 'Multi-tenant ERP with HR, payroll, inventory, and accounting on Next.js/PostgreSQL.'],
  ['Fintech Analytics Dashboard', 'Fintech & Big Data', 'Real-time dashboard processing 500K+ daily transactions with sub-50ms query latency.'],
  ['Healthcare Hospital EHR', 'Healthcare Platform', 'HIPAA-compliant hospital management unifying EHR, pharmacy, queues, and billing.'],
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
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent2)] transition-colors hover:text-white"
            >
              <FaArrowLeft /> Back to portfolio
            </Link>
            <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
              Muhammad Muneeb (BSSE) Resume
            </h1>
            <p className="mt-1 text-sm text-white/70 sm:text-base">
              Senior Full Stack Developer &amp; Web Application Architect · PUCIT Graduate with Distinction
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(0,212,255,0.35)] bg-white/[0.05] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-[var(--accent2)] hover:text-[var(--accent2)]"
            >
              Contact Me <FaEnvelope />
            </Link>
            <a
              href="mailto:muhammadmuneeb1061@gmail.com?subject=Job%20Opportunity%20for%20Muhammad%20Muneeb"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_32px_rgba(0,212,255,0.24)] transition-transform duration-300 hover:scale-105"
            >
              Hire / Schedule Interview <FaRocket />
            </a>
          </div>
        </div>

        {/* Resume Main Article */}
        <article className="overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-[#020817] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.5)] sm:p-5 lg:p-7 print:border-none print:bg-white print:text-black print:p-0">
          <div className="grid gap-6 lg:grid-cols-[330px_1fr] print:block">
            {/* Sidebar Column */}
            <aside className="rounded-2xl border border-cyan-400/30 bg-cyan-400/[0.04] p-5 print:border-none print:bg-transparent print:p-0">
              <div className="relative overflow-hidden rounded-2xl border border-violet-500/70 print:hidden">
                <Image
                  src="/profile.jpeg"
                  alt="Muhammad Muneeb"
                  width={900}
                  height={900}
                  priority
                  className="aspect-square w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-full border border-cyan-300/30 bg-black/60 px-4 py-2 text-xs font-semibold backdrop-blur">
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Senior Roles
                </div>
              </div>

              <div className="mt-6 space-y-6 print:space-y-4">
                {/* Contact */}
                <SectionTitle title="Contact" />
                <div className="space-y-3 text-xs text-white/85 sm:text-sm print:text-black">
                  {contactItems.map(({ icon: Icon, label, href }) => (
                    <div key={label} className="flex items-center gap-3">
                      <Icon className="text-cyan-300 flex-shrink-0 print:text-black" />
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
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 print:border-black/20">
                  <div className="flex gap-3">
                    <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300 text-lg">
                      <FaGraduationCap />
                    </span>
                    <div>
                      <span className="inline-block rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[0.7rem] font-bold text-emerald-300 border border-emerald-500/30">
                        Graduated with Distinction
                      </span>
                      <p className="mt-1 font-black text-sm text-white sm:text-base print:text-black">
                        Bachelor of Science in Software Engineering (BSSE)
                      </p>
                      <p className="text-xs font-semibold text-cyan-300 print:text-black">
                        PUCIT (Punjab University College of IT)
                      </p>
                      <p className="text-xs text-white/70 print:text-black/70">Lahore, Pakistan</p>
                      <p className="mt-1 text-xs font-medium text-white/60">Apr 2020 – Jun 2024</p>
                      <div className="mt-2.5 border-t border-white/10 pt-2 text-xs text-white/80 print:text-black/80">
                        <p className="font-bold text-[var(--accent2)]">Appointed 3-Time TA:</p>
                        <p className="text-[0.75rem] text-white/70">Data Structures, Computer Networks, Software Engineering</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technical Certifications */}
                <SectionTitle title="Certifications" />
                <div className="space-y-2 text-xs text-white/80 print:text-black">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-start gap-2">
                      <FaCertificate className="mt-1 flex-shrink-0 text-cyan-300 print:text-black" size={11} />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>

                {/* Skills Breakdown */}
                <SectionTitle title="Technical Skills" />
                {skillGroups.map(({ icon: Icon, title, skills }) => (
                  <div key={title} className="space-y-2">
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300 print:text-black">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-cyan-400/10">
                        <Icon size={12} />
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
            <div className="space-y-7 p-2 sm:p-3 print:p-0">
              {/* Header */}
              <header className="grid gap-5 xl:grid-cols-[1fr_220px]">
                <div>
                  <p className="text-4xl font-black leading-none tracking-tight sm:text-5xl print:text-black">
                    MUHAMMAD <span className="text-cyan-400">MUNEEB</span>{' '}
                    <span className="text-xl font-normal text-white/60">(BSSE)</span>
                  </p>
                  <p className="mt-2.5 text-base font-bold uppercase tracking-[0.18em] text-cyan-300 print:text-black">
                    Senior Full Stack Developer | Web Application Architect
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/85">
                    <span className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <SiReact className="text-cyan-400" /> React.js
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <SiNextdotjs className="text-white" /> Next.js (SSR)
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <SiNodedotjs className="text-emerald-400" /> Node.js / Express
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <SiTypescript className="text-blue-400" /> TypeScript
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <SiPython className="text-amber-400" /> Python / Django
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
                      <SiPostgresql className="text-sky-400" /> PostgreSQL
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-cyan-400/20 bg-white/[0.03] p-5 print:hidden">
                  <FaRocket className="text-2xl text-cyan-300" />
                  <p className="mt-2 text-4xl font-black text-indigo-400">4+</p>
                  <p className="font-bold uppercase text-xs text-cyan-300">Years Experience</p>
                  <p className="mt-2 text-xs text-white/70">
                    Delivered 25+ production apps across 20+ global clients.
                  </p>
                </div>
              </header>

              {/* Summary */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Professional Summary
                </h3>
                <p className="text-sm leading-relaxed text-white/80 print:text-black">
                  Results-driven Senior Full Stack Developer and Web Application Architect with a proven track
                  record of delivering 25+ production-grade web applications and enterprise software platforms
                  across 20+ international clients spanning the Middle East, Europe, and North America. Expert in
                  architecting and delivering scalable, high-availability solutions using React.js, Next.js,
                  Node.js, Express.js, Python, Django, and cloud-native infrastructure (AWS, Firebase, Docker).
                  Specialized in building enterprise SaaS platforms, large-scale ERP systems, government &amp;
                  citizen service portals, e-commerce marketplaces, fintech dashboards, and healthcare information
                  systems.
                </p>
              </div>

              {/* Metric Highlights */}
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 print:hidden">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="rounded-2xl border border-cyan-400/20 bg-white/[0.03] p-4">
                    <Icon className="text-2xl text-cyan-300" />
                    <p className="mt-1 text-2xl font-black text-cyan-300">{value}</p>
                    <p className="text-xs uppercase text-white/80">{label}</p>
                  </div>
                ))}
              </div>

              {/* Work Experience */}
              <SectionTitle title="Work Experience" />
              <div className="space-y-6">
                {experiences.map((item) => (
                  <div
                    key={item.company}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-cyan-400/40 print:border-black/20"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
                      <div>
                        <h3 className="text-lg font-bold text-white print:text-black">{item.role}</h3>
                        <p className="text-sm font-bold text-violet-400 print:text-black">
                          {item.company} · <span className="text-xs font-normal text-white/70">{item.place}</span>
                        </p>
                        <p className="text-xs font-medium text-cyan-300">{item.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
                          {item.type}
                        </span>
                        <p className="mt-1 text-xs font-bold text-white/80">{item.period}</p>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-white/75 print:text-black">
                      {item.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Featured Case Studies */}
              <SectionTitle title="Key Enterprise Projects & Case Studies" />
              <div className="grid gap-3 sm:grid-cols-2">
                {projects.map(([name, type, description]) => (
                  <div
                    key={name}
                    className="rounded-xl border border-cyan-400/20 bg-white/[0.03] p-4 print:border-black/20"
                  >
                    <h3 className="font-bold text-sm text-white print:text-black">{name}</h3>
                    <p className="text-xs font-semibold text-cyan-300">{type}</p>
                    <p className="mt-1.5 text-xs text-white/70 print:text-black/70">{description}</p>
                  </div>
                ))}
              </div>

              {/* Bottom Print / Contact CTA */}
              <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-400/10 via-violet-500/10 to-transparent p-6 text-center print:hidden">
                <h4 className="text-lg font-bold text-white">Looking for an experienced Senior Full Stack Engineer?</h4>
                <p className="mt-1 text-sm text-white/70">
                  Available for full-time senior roles, architectural consulting, and remote or relocation opportunities.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <a
                    href="mailto:muhammadmuneeb1061@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
                  >
                    <FaEnvelope /> Email Muhammad Muneeb
                  </a>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:border-cyan-300 hover:text-cyan-300"
                  >
                    <FaExternalLinkAlt size={11} /> Return to Interactive Portfolio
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
    <h2 className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300 print:text-black">
      <span>{title}</span>
      <span className="h-px flex-1 bg-white/20 print:bg-black/20" />
    </h2>
  );
}
