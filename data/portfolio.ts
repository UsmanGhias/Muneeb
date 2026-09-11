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
  website: string;
  playStore?: string;
  version?: string;
  packageName: string;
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
    tagline: 'Prayer times, Quran, and Qibla — bilingual, offline-first',
    description:
      'A daily Islamic companion with accurate prayer times, Quran & Hadith in English and Urdu, Qibla compass, duas & azkar, digital Tasbih, and per-salah alarms.',
    category: 'Lifestyle · Islam',
    accent: '#10b981',
    accentSecondary: '#059669',
    icon: '🌙',
    appIcon: '/apps/noor-ul-haya/icon.png',
    website: 'https://noor-ul-haya.codcrafters.org',
    playStore: 'https://play.google.com/store/apps/details?id=org.codcrafters.noor',
    version: 'v1.3.0',
    packageName: 'org.codcrafters.noor',
    playStoreStatus: 'launching',
    developer: 'Muhammad Muneeb',
    platform: 'Android 7.0+',
    features: [
      'Live Adhan calculations with Hijri dates & sunrise times',
      'Per-salah alarms, 15 minutes before each Adhan',
      'Real-time Qibla compass with alignment feedback',
      'Full Holy Quran with Arabic names & verse counts',
    ],
    techStack: ['Flutter', 'Hive', 'Adhan Dart', 'Riverpod'],
    story: {
      kind: 'engineering',
      title: 'Engineering focus',
      focus: 'Reliable offline prayer tools',
      items: [
        'Local Adhan calculations',
        'Qibla direction',
        'Hive-based offline access',
        'Per-salah reminders',
      ],
    },
    screenshots: [
      { src: '/apps/noor-ul-haya/1.svg', alt: 'Noor Ul Haya quick actions dashboard', caption: 'Home' },
      { src: '/apps/noor-ul-haya/2.svg', alt: 'Noor Ul Haya Quran surah list', caption: 'Quran' },
      { src: '/apps/noor-ul-haya/3.svg', alt: 'Noor Ul Haya Quran pages grid', caption: 'Pages' },
      { src: '/apps/noor-ul-haya/4.svg', alt: 'Noor Ul Haya settings and explore menu', caption: 'Settings' },
      { src: '/apps/noor-ul-haya/5.svg', alt: 'Noor Ul Haya Zakat calculator', caption: 'Zakat' },
    ],
  },
  {
    id: 'forgenfit',
    name: 'ForgeNFit',
    tagline: 'Workout and nutrition tracking with adaptive coaching',
    description:
      'A comprehensive fitness and nutrition platform: workout scheduling, nutrition logging, video-guided form cues, and adaptive AI coaching on Android.',
    category: 'Health & Fitness',
    accent: '#f97316',
    accentSecondary: '#ea580c',
    icon: '💪',
    appIcon: '/apps/forgenfit/icon.png',
    website: 'https://forgenfit.codcrafters.org',
    playStore: 'https://play.google.com/store/apps/details?id=org.codcrafters.forgenfit',
    version: 'v2.6.7',
    packageName: 'org.codcrafters.forgenfit',
    playStoreStatus: 'launching',
    developer: 'Muhammad Muneeb',
    platform: 'Android',
    features: [
      '7-day PPL workout splits with video-guided form cues',
      'Nutrition tracker with extensive nutritional database',
      'Adaptive coach based on progress and recovery metrics',
      'Body metrics including BMI, WHR, TDEE, and BMR',
    ],
    techStack: ['Flutter', 'Riverpod', 'Hive', 'REST APIs'],
    story: {
      kind: 'problem',
      title: 'Engineering Challenge',
      problem: 'Workout routines, nutritional tracking, and health metrics were scattered across disparate tools.',
      response:
        'Architected an all-in-one mobile suite integrating guided training, macro tracking, health algorithms, and adaptive recovery coaching.',
    },
    screenshots: [
      { src: '/apps/forgenfit/1.png', alt: 'ForgeNFit Home Dashboard', caption: 'Home' },
      { src: '/apps/forgenfit/2.png', alt: 'ForgeNFit Workout', caption: 'Workout' },
      { src: '/apps/forgenfit/3.png', alt: 'ForgeNFit Nutrition', caption: 'Nutrition' },
      { src: '/apps/forgenfit/4.png', alt: 'ForgeNFit AI Coach', caption: 'AI Coach' },
      { src: '/apps/forgenfit/5.png', alt: 'ForgeNFit Body Metrics', caption: 'Body Metrics' },
    ],
  },
  {
    id: 'clivora',
    name: 'Clivora',
    tagline: 'CRM, invoicing, and marketplace for freelancers & agencies',
    description:
      'An all-in-one business operating suite for freelancers and agencies featuring CRM, project tracking, invoicing, financial dashboards, and client collaboration.',
    category: 'Business · Productivity',
    accent: '#6366f1',
    accentSecondary: '#4f46e5',
    icon: '📊',
    appIcon: '/apps/clivora/icon.png',
    website: 'https://clivora.codcrafters.org',
    playStore: 'https://play.google.com/store/apps/details?id=org.codcrafters.clivora',
    version: 'v2.10.7',
    packageName: 'org.codcrafters.clivora',
    playStoreStatus: 'launching',
    developer: 'Muhammad Muneeb',
    platform: 'Web + Android',
    features: [
      'Business command center with real-time revenue analytics',
      'Client CRM with search, lead tracking, and contact management',
      'Projects, time tracking, budgets, and milestone delivery',
      'Professional invoicing with branded PDF generation and payments',
    ],
    techStack: ['Flutter', 'Riverpod', 'SQLite', 'REST APIs'],
    story: {
      kind: 'platform',
      title: 'Architecture & Modules',
      items: [
        'Web Application & Admin Portal',
        'Cross-Platform Android App',
        'Scalable RESTful Backend',
        'Role-Based Business Modules',
      ],
    },
    screenshots: [
      { src: '/apps/clivora/1.svg', alt: 'Clivora Command Center', caption: 'Command' },
      { src: '/apps/clivora/2.svg', alt: 'Clivora CRM', caption: 'CRM' },
      { src: '/apps/clivora/3.svg', alt: 'Clivora Projects', caption: 'Projects' },
      { src: '/apps/clivora/4.svg', alt: 'Clivora Invoices', caption: 'Invoices' },
      { src: '/apps/clivora/5.svg', alt: 'Clivora Connect', caption: 'Connect' },
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'citizen-portal',
    title: 'Government Citizen Services Portal',
    category: 'Government & Public Sector',
    clientRegion: 'Saudi Arabia & UAE',
    description:
      'Lead full-stack development of a large-scale bilingual citizen services web portal connecting government agencies with citizens for visa processing, document verification, permit applications, and real-time tracking.',
    metrics: ['50,000+ Registered Users', '99.95% System Uptime', 'Bilingual Arabic & English'],
    techStack: ['Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'AWS'],
    highlights: [
      'Delivered end-to-end visa and document verification pipeline serving 50,000+ registered citizens',
      'Integrated government payment gateway and multi-channel SMS/email alerts',
      'Engineered sub-second search and real-time status updates via WebSockets',
      'Implemented high-security RBAC, audit logging, and data encryption for official government records',
    ],
    role: 'Lead Full-Stack Developer',
  },
  {
    id: 'enterprise-erp',
    title: 'Multi-Tenant Enterprise ERP Platform',
    category: 'Enterprise SaaS & Resource Planning',
    clientRegion: 'Middle East & Global Clients',
    description:
      'Architected and built a scalable multi-tenant ERP platform featuring integrated modules for HR management, payroll processing, inventory control, procurement workflows, and automated financial reporting.',
    metrics: ['Multi-Tenant Architecture', 'Row-Level Security', 'Automated Financial Reports'],
    techStack: ['Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'Docker'],
    highlights: [
      'Multi-tenant architecture with robust tenant isolation and PostgreSQL row-level security',
      'Role-based admin dashboards with comprehensive audit trails and granular permissions',
      'Real-time payroll tax computation, invoice generation, and financial reconciliation',
      'Sub-50ms query caching with Redis across high-frequency accounting tables',
    ],
    role: 'Enterprise Web Architect',
  },
  {
    id: 'fintech-dashboard',
    title: 'Fintech Analytics & Payment Dashboard',
    category: 'Fintech & Big Data',
    clientRegion: 'North America & Europe',
    description:
      'High-throughput real-time financial dashboard processing massive transaction volumes with interactive data visualizations, KPI tracking, automated reconciliation, and fraud detection alerts.',
    metrics: ['500K+ Daily Transactions', '<50ms Query Latency', 'PCI-Compliant Workflows'],
    techStack: ['React.js', 'D3.js', 'Chart.js', 'Node.js', 'PostgreSQL', 'Redis'],
    highlights: [
      'Engineered architecture handling 500K+ daily transactions with sub-50ms latency',
      'Interactive financial charting, cash flow forecasting, and custom KPI reporting with D3.js',
      'PCI-compliant payment processor integrations with Stripe and PayPal',
      'Automated reconciliation engine and real-time transaction anomaly detection',
    ],
    role: 'Senior Full Stack Engineer',
  },
  {
    id: 'hospital-ehr',
    title: 'Healthcare Patient Management (Hospital EHR)',
    category: 'Healthcare Information Systems',
    clientRegion: 'Middle East & Pakistan',
    description:
      'Full-stack hospital platform unifying electronic health records (EHR), appointment scheduling, pharmacy dispensing, laboratory queue management, billing, and real-time doctor dashboards.',
    metrics: ['40% Admin Overhead Reduced', 'HIPAA-Compliant Design', 'Real-Time Doctor Dashboards'],
    techStack: ['React.js', 'Node.js', 'PostgreSQL', 'RESTful APIs', 'Docker'],
    highlights: [
      'Reduced hospital administrative overhead by 40% within first three months of implementation',
      'HIPAA-compliant encrypted clinical records storage and detailed audit trails',
      'Unified doctor dashboard with live patient queues and lab result telemetry',
      'Automated pharmacy inventory management and patient billing workflows',
    ],
    role: 'Full-Stack Product Engineer',
  },
  {
    id: 'ecommerce-marketplace',
    title: 'Multi-Vendor E-Commerce Marketplace',
    category: 'E-Commerce & Digital Commerce',
    clientRegion: 'Middle East & North America',
    description:
      'Multi-vendor marketplace featuring Next.js SSR storefront, product catalog with advanced Elasticsearch filtering, shopping cart, vendor dashboards, and automated order fulfillment.',
    metrics: ['10,000+ Monthly Orders', 'Elasticsearch Sub-Second Search', 'Multi-Vendor Payouts'],
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'Elasticsearch', 'Stripe', 'PostgreSQL'],
    highlights: [
      'Ultra-fast product discovery and faceted search powered by Elasticsearch',
      'Independent vendor portal with catalog management, sales analytics, and payouts',
      'Automated order processing, Stripe checkout, and real-time delivery notifications',
      'SSR optimized architecture achieving 95+ Core Web Vitals on mobile and desktop',
    ],
    role: 'Full-Stack Developer',
  },
  {
    id: 'fleet-tracking',
    title: 'Real-Time Logistics & Fleet Tracking',
    category: 'Logistics & IoT Telematics',
    clientRegion: 'Global Clients',
    description:
      'Live GPS fleet tracking dashboard with map visualization (Google Maps API), driver assignment workflows, delivery status updates via WebSocket, and route optimization algorithms.',
    metrics: ['Live Telematics via WebSocket', 'Route Optimization Engine', 'Instant Driver Dispatch'],
    techStack: ['React.js', 'Node.js', 'WebSockets', 'Google Maps API', 'PostGIS'],
    highlights: [
      'Live GPS map visualization displaying active vehicle positions and telematics in real time',
      'Intelligent route optimization algorithms minimizing travel duration and fuel overhead',
      'Automated dispatching and instant push/SMS notifications for order status changes',
      'Analytical fleet management reporting dashboard utilizing PostGIS spatial queries',
    ],
    role: 'Full-Stack Engineer',
  },
];
