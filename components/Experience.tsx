'use client';

import { motion } from 'framer-motion';
import { FaCalendarAlt, FaGlobe, FaLaptopCode, FaMapMarkerAlt, FaRocket, FaServer } from 'react-icons/fa';

const experiences = [
  {
    title: 'Senior Full Stack Developer',
    subtitle: 'Enterprise Architecture & Cloud Delivery',
    badge: 'Full Time',
    badgeColor: 'from-[var(--accent)] to-[var(--accent2)]',
    company: 'Axiom Digital Solutions',
    location: 'Remote (UAE & Saudi Clients)',
    period: 'Jan 2024 – Present',
    icon: <FaServer />,
    tags: ['Next.js', 'React.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'WebSockets', 'GraphQL'],
    bullets: [
      'Led development of a bilingual (Arabic/English) government citizen services portal for visa and document verification, serving 50,000+ registered users with 99.95% uptime on AWS.',
      'Architected a multi-tenant ERP platform covering HR, payroll, inventory, and reporting using Next.js, Node.js/Express, PostgreSQL, and Redis caching.',
      'Designed RESTful and GraphQL microservices handling 100K+ daily requests with JWT auth, rate limiting, and automated Swagger/OpenAPI documentation.',
      'Implemented real-time WebSocket communication for citizen status notifications, live chat, and payment gateway webhooks.',
      'Containerized core services with Docker and built automated GitHub Actions CI/CD pipelines deploying to AWS (EC2, S3, RDS).',
    ],
  },
  {
    title: 'Full Stack Developer',
    subtitle: 'SaaS Engineering & Product Delivery',
    badge: 'Full Time',
    badgeColor: 'from-blue-500 to-cyan-500',
    company: 'CloudBridge Technologies',
    location: 'Lahore, Pakistan',
    period: 'Mar 2023 – Dec 2023',
    icon: <FaRocket />,
    tags: ['React.js', 'Node.js', 'MongoDB', 'Elasticsearch', 'Next.js', 'Stripe', 'Docker'],
    bullets: [
      'Built a business SaaS suite with 15+ integrated modules (CRM, invoicing, project management) in React, Node.js, and MongoDB, onboarding 200+ clients in 6 months.',
      'Developed a hospital EHR platform unifying patient records, appointments, and billing, cutting administrative overhead by 40%.',
      'Shipped a multi-vendor e-commerce marketplace with Next.js SSR storefront, Elasticsearch product search, and Stripe/PayPal checkout.',
      'Mentored 3 junior developers, led regular code reviews, and helped standardize Git branching and testing practices.',
    ],
  },
  {
    title: 'Full Stack Web Developer',
    subtitle: 'Client Delivery & Web Applications',
    badge: 'Freelance & Contract',
    badgeColor: 'from-emerald-500 to-teal-500',
    company: 'Upwork & Direct Clients',
    location: 'Remote (Global Clients)',
    period: 'Jun 2021 – Feb 2023',
    icon: <FaGlobe />,
    tags: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'PostGIS', 'D3.js', 'Redis', 'WebSockets'],
    bullets: [
      'Delivered 25+ custom web applications for clients across Saudi Arabia, UAE, the US, UK, and Europe with 100% satisfaction.',
      'Built a real-time fintech dashboard processing 500K+ daily transactions with D3.js and sub-50ms Redis query caching.',
      'Created a property marketplace with Next.js SSR, Mapbox geo-search, and PostgreSQL/PostGIS spatial queries.',
      'Engineered an IoT fleet tracking dashboard with live Google Maps telemetry and WebSocket status updates.',
    ],
  },
  {
    title: 'Junior Web Developer',
    subtitle: 'Frontend & API Integration',
    badge: 'Internship',
    badgeColor: 'from-purple-500 to-pink-500',
    company: 'NexGen Software Labs',
    location: 'Remote',
    period: 'Jan 2021 – May 2021',
    icon: <FaLaptopCode />,
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'REST APIs', 'Git', 'Figma'],
    bullets: [
      'Converted Figma and Adobe XD prototypes into responsive, pixel-accurate web interfaces using React.js and Tailwind CSS.',
      'Built and integrated REST API endpoints in Node.js/Express with JWT authentication and input validation.',
      'Participated in sprint planning, daily standups, code reviews, and automated deployment pipelines.',
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
            Where I&apos;ve worked, what I&apos;ve built, and the impact delivered.
          </p>
          <div className="title-line mx-auto mt-4" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="space-y-8"
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.company}
              variants={itemVariants}
              className="timeline-card p-6 md:p-7 transition-all duration-200 hover:border-[var(--accent)]/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-start gap-3.5">
                  <span className="timeline-role-icon text-lg mt-0.5">{exp.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-white/70">
                      <span className="font-semibold text-violet-400">{exp.company}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                        <FaMapMarkerAlt size={10} className="text-[var(--accent)]" />
                        {exp.location}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1">
                  <span
                    className={`rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white ${exp.badgeColor}`}
                  >
                    {exp.badge}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/60">
                    <FaCalendarAlt size={10} />
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Technology Tags */}
              <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[0.68rem] font-bold uppercase tracking-wider text-white/50">Tech:</span>
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-medium text-[var(--accent2)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ul className="mt-4 space-y-2.5">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent2)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
