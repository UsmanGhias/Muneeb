'use client';

import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaCode, FaGlobe, FaLaptopCode, FaMapMarkerAlt, FaRocket, FaServer } from 'react-icons/fa';

const experiences = [
  {
    title: 'Senior Full Stack Developer',
    subtitle: 'Enterprise Web Architecture, API Design & Scalable Product Delivery',
    badge: 'Full Time',
    badgeColor: 'from-[var(--accent)] to-[var(--accent2)]',
    company: 'Axiom Digital Solutions',
    location: 'Remote (UAE & Saudi Clients)',
    period: 'Jan 2024 – Present',
    icon: <FaServer />,
    bullets: [
      'Citizen Services Portal (Government): Lead full-stack development of a large-scale citizen services web portal connecting government agencies with citizens for visa processing, document verification, permit applications, and real-time status tracking — serving 50,000+ registered users with 99.95% uptime and Arabic/English bilingual interface.',
      'Enterprise ERP Platform: Architected and built a multi-tenant ERP web application with modules for HR management, payroll processing, inventory control, procurement workflows, financial reporting, and role-based admin dashboards using Next.js, Node.js/Express, PostgreSQL, and Redis caching.',
      'Backend API Architecture: Designed scalable RESTful API & GraphQL microservice layer handling 100K+ daily requests with JWT authentication, rate limiting, request validation, comprehensive error handling, pagination, and auto-generated Swagger/OpenAPI documentation.',
      'Real-Time Communication: Implemented WebSocket-based real-time notification system, live chat module, and event-driven webhook integrations for third-party service connectivity (payment gateways, SMS, email, government APIs).',
      'DevOps & Infrastructure: Established Docker containerized deployments on AWS (EC2, RDS, S3, CloudFront), GitHub Actions CI/CD pipelines, automated testing (Jest, Cypress), blue-green deployment strategies, and Sentry/CloudWatch monitoring.',
    ],
  },
  {
    title: 'Full Stack Developer',
    subtitle: 'Full-Stack Product Engineering, SaaS Development & Client Delivery',
    badge: 'Full Time',
    badgeColor: 'from-blue-500 to-cyan-500',
    company: 'CloudBridge Technologies',
    location: 'Lahore, Pakistan',
    period: 'Mar 2023 – Dec 2023',
    icon: <FaRocket />,
    bullets: [
      'SaaS Business Management Suite: Built end-to-end SaaS platform with 15+ integrated modules (CRM, invoicing, project management, time tracking, team collaboration, analytics) using React.js, Node.js/Express, MongoDB, and Stripe billing — onboarding 200+ business clients within first 6 months.',
      'Healthcare Information System: Developed full-stack hospital management platform unifying patient records (EHR), appointment scheduling, pharmacy dispensing, lab queue management, billing, and real-time doctor dashboards with React.js frontend and Node.js/PostgreSQL backend. Reduced administrative overhead by 40%.',
      'E-Commerce Marketplace: Delivered multi-vendor e-commerce platform with Next.js SSR storefront, product catalog with advanced filtering/search (Elasticsearch), shopping cart, Stripe/PayPal checkout, vendor dashboards, inventory management, and automated order notification workflows.',
      'Team Collaboration: Mentored 3 junior developers, conducted code reviews, established Git branching standards, and implemented test-driven development practices across all projects.',
    ],
  },
  {
    title: 'Full Stack Web Developer (Freelance)',
    subtitle: 'End-to-End Web Application Development & International Client Delivery',
    badge: 'Top Rated',
    badgeColor: 'from-emerald-500 to-teal-500',
    company: 'Upwork & Direct Clients',
    location: 'Remote (Global Clients)',
    period: 'Jun 2021 – Feb 2023',
    icon: <FaGlobe />,
    bullets: [
      '25+ Production Deployments: Delivered 25+ custom end-to-end web applications for international clients across Saudi Arabia, UAE, USA, UK, and Europe — spanning e-commerce, SaaS, fintech, real estate, and logistics domains with 100% client satisfaction and Top Rated badge on Upwork.',
      'Fintech Dashboard Platform: Built real-time financial analytics dashboard with React.js, D3.js data visualizations, Node.js/Express backend processing 500K+ daily transactions, PostgreSQL with optimized indexing, and Redis caching achieving sub-50ms query response times.',
      'Real Estate Listing Portal: Developed comprehensive property marketplace with Next.js SSR, Mapbox geo-search, virtual tour integration, mortgage calculator, agent booking system, Node.js backend, and PostgreSQL with PostGIS spatial queries for location-based filtering.',
      'Logistics & Fleet Management System: Engineered real-time fleet tracking dashboard with live GPS map visualization (Google Maps API), driver assignment workflows, delivery status updates via WebSocket, route optimization algorithms, and automated dispatch notification system.',
      'Corporate Websites & Portals: Delivered 10+ high-performance corporate websites and admin portals with Next.js, headless CMS (Strapi/Sanity), multi-language support (i18n), SEO optimization (Core Web Vitals), and analytics integration (Google Analytics, Mixpanel).',
    ],
  },
  {
    title: 'Junior Web Developer (Internship)',
    subtitle: 'Frontend Development, REST API Integration & Agile Delivery',
    badge: 'Internship',
    badgeColor: 'from-purple-500 to-pink-500',
    company: 'NexGen Software Labs',
    location: 'Remote',
    period: 'Jan 2021 – May 2021',
    icon: <FaLaptopCode />,
    bullets: [
      'Frontend Engineering: Translated Figma/Adobe XD prototypes into responsive, cross-browser web interfaces using React.js, Tailwind CSS, and Material UI with pixel-perfect accuracy and smooth animations.',
      'API Integration & Backend Support: Built and integrated RESTful API endpoints using Node.js/Express, implemented JWT authentication, form validation, error handling, and data serialization across multiple client projects.',
      'Agile Practices: Participated in sprint planning, daily standups, code reviews, and retrospectives; contributed to CI/CD pipeline setup and automated deployment workflows on Vercel and Netlify.',
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <h2 className="text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--text-secondary)]">
            Proven track record architecting and deploying scalable web platforms, enterprise ERP systems, and cloud infrastructure across international clients.
          </p>
          <div className="title-line mx-auto mt-5" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative"
        >
          <div className="absolute bottom-0 left-6 top-0 w-0.5 -translate-x-0.5 bg-gradient-to-b from-[var(--accent)] via-[var(--accent2)] to-transparent opacity-25 md:left-1/2 md:-translate-x-0.5" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              variants={itemVariants}
              className={`relative mb-12 flex gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="absolute left-6 z-10 mt-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[var(--bg-primary)] bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] md:left-1/2" />

              <div className="hidden md:block md:w-1/2" />

              <motion.div
                whileHover={{ y: -3 }}
                className="timeline-card ml-12 cursor-default p-6 transition-all duration-300 md:ml-0 md:w-1/2"
              >
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="timeline-role-icon">{exp.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">{exp.title}</h3>
                      <p className="text-xs font-medium text-[var(--accent2)]">{exp.subtitle}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                        <FaMapMarkerAlt className="text-[var(--accent)]" />
                        {exp.company}, {exp.location}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`flex-shrink-0 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white ${exp.badgeColor}`}
                  >
                    {exp.badge}
                  </span>
                </div>

                <p className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[var(--accent2)]">
                  <FaCalendarAlt />
                  {exp.period}
                </p>

                <ul className="space-y-2.5">
                  {exp.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
