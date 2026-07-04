import {
  Database,
  BrainCircuit,
  Cloud,
  Users,
  ShieldCheck,
  LineChart,
  Workflow,
  Cpu,
  Server,
  Boxes,
  GitBranch,
  Gauge,
  type LucideIcon,
} from 'lucide-react'

export const company = {
  name: 'Stellar Data Solutions',
  shortName: 'Stellar',
  tagline: 'Data, AI & Cloud — engineered to perform.',
  email: 'hello@stellardatasolutions.com',
  recruiting: 'talent@stellardatasolutions.com',
  phone: '+1 (919) 555-0142',
  address: '4208 Six Forks Road, Suite 1000, Raleigh, NC 27609',
  founded: 2009,
  legal: 'Stellar Data Solutions, LLC',
}

/** Professional photography used across the site. */
export const images = {
  /** Senior leadership boardroom meeting — hero & executive context. */
  boardroom: '/images/13.jpg',
  /** Team collaborating over a laptop — culture & delivery. */
  collaborate: '/images/11.jpg',
  /** Reviewing dashboards and reports — analytics & data. */
  analytics: '/images/15.jpg',
  /** Handshake / partnership at the table — trust & engagement. */
  handshake: '/images/14.jpg',
  /** Analysts at work — operations & industries. */
  operations: '/images/12.jpg',
}

export const stats: { value: string; label: string }[] = [
  { value: '15+', label: 'Years delivering data & cloud programs' },
  { value: '48 hrs', label: 'Average time to a screened shortlist' },
  { value: '500+', label: 'Engineers, analysts & architects placed' },
  { value: '98%', label: 'Client retention across engagements' },
]

export type Service = {
  id: string
  icon: LucideIcon
  title: string
  summary: string
  description: string
  capabilities: string[]
}

export const services: Service[] = [
  {
    id: 'data-engineering',
    icon: Database,
    title: 'Data Engineering & Platforms',
    summary: 'Modern, governed data foundations that teams actually trust.',
    description:
      'We design and build cloud-native data platforms — ingestion, warehousing, lakehouse, and streaming — so your organization can move from scattered spreadsheets to a single source of truth. Every pipeline ships with testing, lineage, and observability baked in.',
    capabilities: [
      'Lakehouse & warehouse architecture (Snowflake, Databricks, BigQuery)',
      'Batch & real-time pipelines with dbt, Airflow and Spark',
      'Data modeling, governance, catalog & lineage',
      'Migration off legacy ETL and on-prem databases',
    ],
  },
  {
    id: 'ai-ml',
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    summary: 'From first proof-of-concept to production models you can govern.',
    description:
      'We help teams turn data into decisions with applied machine learning, generative AI, and MLOps. We focus on measurable outcomes and responsible deployment — not science projects — so models keep delivering value after launch.',
    capabilities: [
      'Generative AI assistants, RAG & document intelligence',
      'Predictive & forecasting models for the business',
      'MLOps: training pipelines, evaluation, monitoring & drift',
      'Responsible-AI review, guardrails and human oversight',
    ],
  },
  {
    id: 'cloud',
    icon: Cloud,
    title: 'Cloud Solutions & DevOps',
    summary: 'Secure, scalable cloud — built for cost and resilience.',
    description:
      'We modernize infrastructure on AWS, Azure, and Google Cloud with infrastructure-as-code, automated delivery, and security by default. The result is faster releases, predictable costs, and platforms that scale with demand.',
    capabilities: [
      'Cloud migration, landing zones & well-architected reviews',
      'Infrastructure-as-code with Terraform & CI/CD pipelines',
      'Kubernetes, containers and platform engineering',
      'FinOps cost optimization and cloud security hardening',
    ],
  },
  {
    id: 'analytics',
    icon: LineChart,
    title: 'Analytics & Business Intelligence',
    summary: 'Decision-ready insight, surfaced where work happens.',
    description:
      'We translate raw data into dashboards, metrics, and self-service analytics that leaders rely on. We standardize definitions across the business so everyone debates the decision — not the numbers.',
    capabilities: [
      'Semantic layers & a governed metrics catalog',
      'Executive dashboards in Power BI, Tableau & Looker',
      'Self-service analytics enablement and training',
      'Embedded and customer-facing analytics',
    ],
  },
  {
    id: 'staffing',
    icon: Users,
    title: 'Talent & Staffing',
    summary: 'AI-assisted sourcing with rigorous human screening.',
    description:
      'When you need expertise fast, we deliver vetted Data, AI, Cloud, and DevOps professionals — contract, contract-to-hire, or direct placement. Our AI-assisted sourcing narrows the field; experienced engineers do the real screening, so you meet candidates who can do the work.',
    capabilities: [
      '48-hour shortlists of pre-screened specialists',
      'Contract, contract-to-hire & direct placement',
      'Technical and culture-fit screening by practitioners',
      'Dedicated squads and managed delivery teams',
    ],
  },
  {
    id: 'quality',
    icon: ShieldCheck,
    title: 'Quality, Compliance & Governance',
    summary: 'Audit-ready systems for regulated industries.',
    description:
      'For teams in healthcare, life sciences, and financial services, we build controls, validation, and documentation into delivery from day one — so your data platforms stand up to audits without slowing the business down.',
    capabilities: [
      'Data quality frameworks, testing & validation',
      'Regulatory compliance (HIPAA, SOC 2, GxP, SOX)',
      'Computer system validation (CSV) & audit support',
      'Access controls, privacy and data-retention policy',
    ],
  },
]

export type Industry = {
  icon: LucideIcon
  name: string
  blurb: string
}

export const industries: Industry[] = [
  {
    icon: ShieldCheck,
    name: 'Healthcare & Life Sciences',
    blurb:
      'Compliant data platforms and analytics for providers, payers, biotech and pharma — built to navigate HIPAA and GxP.',
  },
  {
    icon: LineChart,
    name: 'Banking & Financial Services',
    blurb:
      'Risk, fraud and reporting platforms with the governance and lineage regulators expect.',
  },
  {
    icon: Boxes,
    name: 'Retail & Consumer',
    blurb:
      'Customer, supply-chain and demand-forecasting analytics that turn data into margin.',
  },
  {
    icon: Gauge,
    name: 'Energy & Utilities',
    blurb:
      'Sensor and operational data at scale, with predictive maintenance and real-time monitoring.',
  },
  {
    icon: Server,
    name: 'Telecommunications',
    blurb:
      'High-volume streaming data, network analytics and AI-driven customer experience.',
  },
  {
    icon: ShieldCheck,
    name: 'Insurance',
    blurb:
      'Underwriting, claims and actuarial analytics modernized on secure cloud foundations.',
  },
]

export type Step = {
  icon: LucideIcon
  title: string
  description: string
}

export const process: Step[] = [
  {
    icon: Workflow,
    title: 'Discover & Align',
    description:
      'We start with your goals, constraints and current state — a focused assessment that aligns technology investment to business outcomes.',
  },
  {
    icon: GitBranch,
    title: 'Architect & Plan',
    description:
      'We design a pragmatic, secure architecture and a phased roadmap, so you see value early instead of waiting for a big-bang launch.',
  },
  {
    icon: Cpu,
    title: 'Build & Deliver',
    description:
      'Our engineers ship in iterations with testing, documentation and your team alongside us — never a black box.',
  },
  {
    icon: Gauge,
    title: 'Run & Improve',
    description:
      'We monitor, optimize and transfer knowledge so your team owns the platform with confidence long after we hand it off.',
  },
]

export type Value = {
  icon: LucideIcon
  title: string
  description: string
}

export const values: Value[] = [
  {
    icon: Gauge,
    title: 'Speed with precision',
    description:
      'Shortlists in 48 hours and roadmaps that deliver value in weeks — without cutting corners on quality.',
  },
  {
    icon: Users,
    title: 'Practitioners, not middlemen',
    description:
      'Real engineers scope your work and screen your talent. You always talk to people who understand the technology.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for trust',
    description:
      'Governance, security and compliance are part of delivery — not an afterthought bolted on at the end.',
  },
  {
    icon: Boxes,
    title: 'Flexible engagement',
    description:
      'Project, managed team, or staff augmentation — we adapt to how you work and scale up or down as needs change.',
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Stellar rebuilt our analytics platform in a quarter and handed it back fully documented. Reporting that used to take days now takes minutes, and our team actually owns it.',
    name: 'Director of Data',
    role: 'National Healthcare Network',
  },
  {
    quote:
      'We needed three cloud engineers who could start immediately. Their shortlist landed in two days and every candidate was genuinely qualified — a different experience from the agencies we had used.',
    name: 'VP of Engineering',
    role: 'Financial Services Firm',
  },
  {
    quote:
      'Their team treated compliance as a first-class requirement. The platform sailed through audit, which is not something I can usually say about a vendor build.',
    name: 'Head of IT',
    role: 'Life Sciences Company',
  },
]

export type Differentiator = { icon: LucideIcon; title: string; description: string }

export const techStacks: { category: string; items: string[] }[] = [
  { category: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud'] },
  { category: 'Data', items: ['Snowflake', 'Databricks', 'BigQuery', 'dbt', 'Airflow', 'Spark'] },
  { category: 'AI / ML', items: ['PyTorch', 'TensorFlow', 'LangChain', 'MLflow', 'Hugging Face'] },
  { category: 'Platform', items: ['Kubernetes', 'Terraform', 'Docker', 'Kafka'] },
  { category: 'Analytics', items: ['Power BI', 'Tableau', 'Looker'] },
]
