export interface FeatureModule {
  title: string;
  description: string;
  icon: string;
}

export interface AppScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export type StoryKind = 'engineering' | 'problem' | 'platform' | 'contribution';

export interface AppStory {
  kind: StoryKind;
  title: string;
  focus?: string;
  items?: string[];
  problem?: string;
  response?: string;
  purpose?: string;
  contribution?: string[];
}

export interface AppProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  accent: string;
  accentSecondary: string;
  icon: string;
  appIcon?: string;
  website?: string;
  playStore?: string;
  version?: string;
  packageName?: string;
  playStoreStatus: 'launching' | 'live';
  developer: string;
  platform: string;
  features: string[];
  techStack: string[];
  story: AppStory;
  featureModules?: FeatureModule[];
  screenshots: AppScreenshot[];
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  clientRegion: string;
  description: string;
  metrics: string[];
  techStack: string[];
  highlights: string[];
  role: string;
}

export const apps: AppProject[] = [
  {
    id: 'noor-ul-haya',
    name: 'Noor Ul Haya',
    tagline: 'Prayer times, Quran, and Qibla — bilingual & offline-first',
    description:
      'A daily Islamic companion app with accurate prayer times, Quran & Hadith in English and Urdu, Qibla compass, duas, and per-salah reminders.',
    category: 'Lifestyle · Islam',
    accent: '#10b981',
    accentSecondary: '#059669',
    icon: '🌙',
    appIcon: '/apps/noor-ul-haya/icon.png',
    version: 'v1.3.0',
    playStoreStatus: 'launching',
    developer: 'Muhammad Muneeb',
    platform: 'Android',
    features: [
      'Offline prayer time calculations with Hijri calendar support',
      'Per-salah alarms and adhan reminders',
      'Smooth Qibla compass with real-time sensor alignment',
      'Complete Holy Quran with Arabic text, Urdu, and English translations',
    ],
    techStack: ['Flutter', 'Hive DB', 'Adhan Dart', 'Riverpod'],
    story: {
      kind: 'engineering',
      title: 'Key Technical Decisions',
      focus: 'Fast offline access and battery-efficient location tracking',
      items: [
        'Local prayer calculations without network dependency',
        'Device orientation smoothing for compass readings',
        'Fast local Quran indexing using Hive DB',
        'Accurate recurring alarm notifications',
      ],
    },
    screenshots: [
      { src: '/apps/noor-ul-haya/1.svg', alt: 'Noor Ul Haya home dashboard', caption: 'Home' },
      { src: '/apps/noor-ul-haya/2.svg', alt: 'Noor Ul Haya surah list', caption: 'Quran' },
      { src: '/apps/noor-ul-haya/3.svg', alt: 'Noor Ul Haya Quran page view', caption: 'Pages' },
      { src: '/apps/noor-ul-haya/4.svg', alt: 'Noor Ul Haya explore menu', caption: 'Settings' },
      { src: '/apps/noor-ul-haya/5.svg', alt: 'Noor Ul Haya Zakat calculator', caption: 'Zakat' },
    ],
  },
  {
    id: 'forgenfit',
    name: 'ForgeNFit',
    tagline: 'Workout scheduling, macro tracking, and adaptive coaching',
    description:
      'A fitness application for gym athletes to log training sessions, track daily macronutrients, and monitor body composition over time.',
    category: 'Health & Fitness',
    accent: '#f97316',
    accentSecondary: '#ea580c',
    icon: '💪',
    appIcon: '/apps/forgenfit/icon.png',
    version: 'v2.6.7',
    playStoreStatus: 'launching',
    developer: 'Muhammad Muneeb',
    platform: 'Android',
    features: [
      'Pre-built PPL routine templates with form cues',
      'Food logging with automatic calorie and macro breakdowns',
      'Progressive overload tracking and personal record alerts',
      'Body metrics tracking including BMI, TDEE, and weight trends',
    ],
    techStack: ['Flutter', 'Riverpod', 'Hive', 'REST APIs'],
    story: {
      kind: 'problem',
      title: 'Problem & Solution',
      problem: 'Athletes had to jump between separate apps for lifting logs and macro tracking.',
      response:
        'Unified workout planning, nutrition logs, and progress analytics into one fast, responsive mobile app.',
    },
    screenshots: [
      { src: '/apps/forgenfit/1.png', alt: 'ForgeNFit Home Dashboard', caption: 'Home' },
      { src: '/apps/forgenfit/2.png', alt: 'ForgeNFit Workout Screen', caption: 'Workout' },
      { src: '/apps/forgenfit/3.png', alt: 'ForgeNFit Nutrition Tracker', caption: 'Nutrition' },
      { src: '/apps/forgenfit/4.png', alt: 'ForgeNFit AI Coach', caption: 'AI Coach' },
      { src: '/apps/forgenfit/5.png', alt: 'ForgeNFit Body Metrics', caption: 'Metrics' },
    ],
  },
  {
    id: 'clivora',
    name: 'Clivora',
    tagline: 'CRM, invoicing, and project tracking for freelancers',
    description:
      'A lightweight business dashboard for independent freelancers and small agencies to manage clients, track project milestones, and generate invoices.',
    category: 'Business · Productivity',
    accent: '#6366f1',
    accentSecondary: '#4f46e5',
    icon: '📊',
    appIcon: '/apps/clivora/icon.png',
    version: 'v2.10.7',
    playStoreStatus: 'launching',
    developer: 'Muhammad Muneeb',
    platform: 'Web + Android',
    features: [
      'Dashboard with monthly revenue and payment status summaries',
      'Client contact directory and project pipeline management',
      'Hourly and fixed-price project budgeting and time logs',
      'One-click PDF invoice generation with payment status tracking',
    ],
    techStack: ['Flutter', 'Riverpod', 'SQLite', 'REST APIs'],
    story: {
      kind: 'platform',
      title: 'Architecture',
      items: [
        'Web and Android shared code',
        'Local-first storage with SQLite',
        'Clean Riverpod state separation',
        'Lightweight REST API synchronization',
      ],
    },
    screenshots: [
      { src: '/apps/clivora/1.svg', alt: 'Clivora Command Center', caption: 'Dashboard' },
      { src: '/apps/clivora/2.svg', alt: 'Clivora CRM', caption: 'CRM' },
      { src: '/apps/clivora/3.svg', alt: 'Clivora Projects', caption: 'Projects' },
      { src: '/apps/clivora/4.svg', alt: 'Clivora Invoices', caption: 'Invoices' },
      { src: '/apps/clivora/5.svg', alt: 'Clivora Connect', caption: 'Clients' },
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'citizen-portal',
    title: 'Citizen Services Web Portal',
    category: 'Government Platform',
    clientRegion: 'Saudi Arabia & UAE',
    description:
      'Bilingual web portal connecting citizens with public agencies for visa processing, document verification, and permit tracking.',
    metrics: ['50,000+ Citizens Served', '99.95% Uptime on AWS', 'Bilingual (AR/EN)'],
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    highlights: [
      'Architected end-to-end document verification and application status pipelines',
      'Integrated regional payment gateways, SMS notifications, and government identity APIs',
      'Built fast search with Redis caching and real-time status alerts via WebSockets',
    ],
    role: 'Lead Full-Stack Developer',
  },
  {
    id: 'enterprise-erp',
    title: 'Multi-Tenant Enterprise ERP',
    category: 'Enterprise SaaS',
    clientRegion: 'Middle East',
    description:
      'Cloud ERP platform with integrated modules for HR, payroll calculation, inventory workflows, and financial reports.',
    metrics: ['Multi-Tenant Isolation', 'Row-Level Security', 'Automated Reports'],
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: [
      'Multi-tenant database schema with PostgreSQL row-level security for tenant data isolation',
      'Role-based access control with comprehensive administrative audit logging',
      'Sub-50ms Redis query caching for high-frequency accounting and inventory reports',
    ],
    role: 'Web Application Architect',
  },
  {
    id: 'fintech-dashboard',
    title: 'Fintech Analytics Dashboard',
    category: 'Fintech & Big Data',
    clientRegion: 'US & Europe',
    description:
      'Real-time financial dashboard processing high-frequency transactions with interactive charting, KPI tracking, and reconciliation.',
    metrics: ['500K+ Daily Transactions', '<50ms Query Latency', 'PCI-Compliant'],
    techStack: ['React.js', 'D3.js', 'Node.js', 'PostgreSQL', 'Redis'],
    highlights: [
      'Interactive D3.js visualization for revenue trends, forecasting, and expense metrics',
      'Optimized database indexing and Redis memory layer handling 500K+ daily transactions',
      'Stripe & PayPal payment processing with automated reconciliation routines',
    ],
    role: 'Senior Full Stack Engineer',
  },
  {
    id: 'hospital-ehr',
    title: 'Hospital EHR & Patient Management',
    category: 'Healthcare Platform',
    clientRegion: 'Middle East & Pakistan',
    description:
      'Hospital platform unifying electronic health records (EHR), appointments, pharmacy dispensing, and patient billing.',
    metrics: ['40% Less Admin Overhead', 'Encrypted Records', 'Live Doctor Dashboards'],
    techStack: ['React.js', 'Node.js', 'PostgreSQL', 'REST APIs', 'Docker'],
    highlights: [
      'Unified doctor scheduling, patient records, and lab queues into a single web portal',
      'Encrypted clinical data storage with strict role-based access and audit logging',
      'Reduced hospital administrative overhead by 40% within 3 months of deployment',
    ],
    role: 'Full-Stack Product Engineer',
  },
  {
    id: 'ecommerce-marketplace',
    title: 'Multi-Vendor E-Commerce Marketplace',
    category: 'Digital Retail',
    clientRegion: 'Middle East & US',
    description:
      'Multi-vendor marketplace featuring Next.js SSR storefront, Elasticsearch product search, vendor dashboards, and Stripe checkout.',
    metrics: ['10,000+ Monthly Orders', 'Sub-second Search', 'Multi-Vendor Payouts'],
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'Elasticsearch', 'Stripe'],
    highlights: [
      'Fast product search and faceted filtering powered by Elasticsearch',
      'Dedicated vendor management portal with inventory tracking and payout summaries',
      'SSR-optimized frontend achieving fast load times across mobile and desktop devices',
    ],
    role: 'Full-Stack Developer',
  },
  {
    id: 'fleet-tracking',
    title: 'Real-Time Logistics & Fleet Tracking',
    category: 'IoT & Telematics',
    clientRegion: 'Global Clients',
    description:
      'Live GPS fleet tracking portal with map visualization, driver assignment workflows, and route optimization.',
    metrics: ['Live Telematics', 'Route Optimization', 'PostGIS Spatial Search'],
    techStack: ['React.js', 'Node.js', 'WebSockets', 'Google Maps API', 'PostGIS'],
    highlights: [
      'Live vehicle positioning and telemetry updates pushed to dispatchers via WebSockets',
      'Route optimization algorithms to minimize transit delays and fuel expenditure',
      'PostgreSQL with PostGIS for fast spatial queries and geofencing alerts',
    ],
    role: 'Full-Stack Engineer',
  },
];
