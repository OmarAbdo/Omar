/** The CV, in English for every market. The /cv/ page and the PDF are both rendered from this file. */

export interface CvEntry {
  readonly heading: string;
  readonly org: string;
  readonly place: string;
  readonly period: string;
  readonly points: readonly string[];
}

export interface CvSkillGroup {
  readonly group: string;
  readonly skills: string;
}

export const CV_HEADLINE = {
  name: "Omar Abdo",
  title: "Senior Software Engineer · Distributed Systems and Backend Architecture · AI Products",
  phone: "+49 162 9082097",
  city: "Berlin, Germany",
  summary:
    "Senior software engineer with nine years in fintech, SaaS and AI. I design and build backend systems that keep working when parts of them fail, mostly in Go, Python and TypeScript. As co-founder and lead engineer at LifeOS Labs I built Quik and Tafkeer AI, two platforms that route requests across 44 to 59 language models with payments, authentication and compliance around them. On the side I wrote Crystal, a Raft key-value store in Go, to understand consensus from the paper up. Before that I ran my own agency for three years and delivered more than 12 projects in five countries.",
} as const;

export const CV_EXPERIENCE: readonly CvEntry[] = [
  {
    heading: "Co-Founder and Lead Engineer",
    org: "LifeOS Labs",
    place: "Berlin",
    period: "Jan 2025 to present",
    points: [
      "Quik: an AI super-app where users chat, search and research across 44+ language models with vector and graph memory. Led the whole lifecycle from Figma to deployment. Go, PostgreSQL, microservices and React. Its first response was faster than ChatGPT's at the time.",
      "Tafkeer AI, for Masarat Holding (Saudi Arabia): an autonomous routing layer that picks between 59 models and specialized assistants for each request. Extended Quik's architecture and adapted it for the Saudi market, including local payments.",
      "Crystal: a distributed key-value store built on Raft in Go. Leader election, log replication, a crash-safe write-ahead log, snapshots and linearizable reads, tested against real multi-node clusters.",
    ],
  },
  {
    heading: "Product Management",
    org: "zenAdmin",
    place: "Berlin",
    period: "2023",
    points: ["Helped with product management."],
  },
  {
    heading: "Independent Software R&D",
    org: "Open source and research",
    place: "Berlin",
    period: "Oct 2023 to Dec 2024",
    points: [
      "Tax engine: built and submitted to Deloitte during my master's degree (2024).",
      "Netro: an object-oriented Python simulation framework that benchmarks hybrid last-mile delivery (autonomous robots and trucks) against traditional delivery. My master's thesis, graded 1.7.",
      "Luqman: a market research framework in Python. Started with LSTM, GRU and CNN models and now makes every signal pass an out-of-sample test on eight stocks before a model may use it.",
    ],
  },
  {
    heading: "Frontend Developer",
    org: "Kurnblick",
    place: "Paderborn (part-time)",
    period: "Oct 2021 to Sep 2023",
    points: [
      "Papenburg events platform: a REST-based system for event creation, customer data, ticketing and digital payments, so the organizer could run more events with fewer people. Vue, Nuxt and TypeScript.",
    ],
  },
  {
    heading: "Backend Developer",
    org: "Simon-Kucher",
    place: "Bonn",
    period: "Aug 2019 to Apr 2022",
    points: [
      "MacFit sales system: an end-to-end sales system with a recommendation engine and per-customer funnel tracking across gym branches. I stepped up as project manager, and it became the third most profitable project across the firm's 40 offices that year. Node.js, Vue, PostgreSQL and Docker.",
      "Precision Pricing: a forecasting and optimization engine with its ETL for the Royal Bank of Canada. Python.",
    ],
  },
  {
    heading: "Founder and Full-Stack Developer",
    org: "Code Netro",
    place: "Remote",
    period: "Jan 2016 to Jul 2019",
    points: [
      "Turned freelance work into a small software agency that delivered 12+ projects in Egypt, Germany, Italy, France and the UK.",
      "Ridee (Berlin): a Flutter app that organizes cycling communities and events.",
      "Eonity's Pitch Master: a music scheduling and trading platform on the Spotify API. React, NestJS and MongoDB.",
      "SunnyWorld: a commercial and educational platform that helped a two-person renewable-energy company grow to several offices. PHP and MySQL.",
    ],
  },
];

export const CV_PROJECTS: readonly CvEntry[] = [
  {
    heading: "Loom",
    org: "Open source",
    place: "github.com/OmarAbdo/Loom",
    period: "2026",
    points: [
      "An event-driven ticket marketplace. Six services on Kubernetes, a choreographed saga over Kafka, Avro contracts in a schema registry and Postgres per service with optimistic concurrency.",
    ],
  },
  {
    heading: "OneQuote",
    org: "Andercore",
    place: "Berlin",
    period: "2026",
    points: [
      "An AI-powered async workflow that lets suppliers assemble and save quotes for their clients.",
    ],
  },
  {
    heading: "Doctrine",
    org: "Open source",
    place: "github.com/OmarAbdo/doctrine",
    period: "2026",
    points: [
      "Rules for AI coding agents, enforced by hooks, a git hook, CI gates and branch protection that the agent can't loosen. Catches 52 of 52 known bypass attempts.",
    ],
  },
];

export const CV_EDUCATION: readonly CvEntry[] = [
  {
    heading: "M.Sc. Business Administration, Data Science",
    org: "European University Viadrina",
    place: "Frankfurt (Oder)",
    period: "Apr 2022 to Aug 2025",
    points: [
      "Machine learning, predictive analytics, statistical modeling, forecasting and supply chain. Thesis graded 1.7.",
    ],
  },
  {
    heading: "B.Sc. Business Administration",
    org: "Tanta University",
    place: "Egypt",
    period: "Jul 2016 to Sep 2021",
    points: ["Applied statistics, project management, entrepreneurship and database management."],
  },
];

export const CV_SKILLS: readonly CvSkillGroup[] = [
  { group: "Languages", skills: "Go, Python, TypeScript, JavaScript, PHP" },
  {
    group: "Distributed systems",
    skills:
      "State machine replication, consensus (Raft), distributed logs, Kafka, logical and physical clocks, consistency models, CAP",
  },
  {
    group: "Backend and architecture",
    skills:
      "REST, gRPC, event-driven architecture, microservices, sagas, domain-driven design, Gin, FastAPI, Django, NestJS",
  },
  {
    group: "Databases",
    skills:
      "Storage engine internals (B-trees, LSM-trees), ACID and isolation levels, replication and sharding, PostgreSQL, Redis, MongoDB",
  },
  { group: "Cloud and DevOps", skills: "Docker, Kubernetes, Terraform, AWS, GitHub Actions" },
  { group: "Frontend", skills: "React, Next.js, Vue, Nuxt, Astro" },
  { group: "Spoken", skills: "English and Arabic (native), German (B2)" },
];
