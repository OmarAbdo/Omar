import type { SiteCopy } from "./types.ts";

export const en: SiteCopy = {
  chrome: {
    brand: "Omar Abdo",
    skipLink: "Skip to content",
    nav: {
      label: "Main",
      work: "Work",
      projects: "Projects",
      writing: "Writing",
      cv: "CV",
      contact: "Contact",
    },
    languageLabel: "Language",
    role: "Senior Software Engineer",
    city: "Berlin",
    privacy: "Privacy",
  },
  home: {
    meta: {
      title: "Omar Abdo · Senior Software Engineer in Berlin",
      description:
        "Senior software engineer in Berlin. I build distributed systems, Go backends and AI products for teams in Europe and the Gulf.",
    },
    hero: {
      name: "Omar Abdo",
      statement: "I build backend systems that keep working when parts of them fail.",
      summary:
        "Senior software engineer. Nine years in fintech, SaaS and AI. Go, Python and TypeScript. Open to senior roles and contracts in Europe and the Gulf.",
      emailCta: "Email me",
      cvCta: "CV (PDF)",
    },
    figures: {
      label: "In numbers",
      entries: [
        {
          figure: "#3",
          caption: "of 40 offices that year. The MacFit sales system I led at Simon-Kucher.",
        },
        {
          figure: "59",
          caption: "models behind one router in Tafkeer AI, built for the Saudi market.",
        },
        {
          figure: "52/52",
          caption: "bypass attempts caught by Doctrine, my rule engine for AI coding agents.",
        },
        { figure: "12+", caption: "projects in five countries with my agency, Code Netro." },
      ],
    },
    work: {
      heading: "Selected work",
      entries: {
        "simon-kucher-macfit": {
          org: "Simon-Kucher",
          place: "Bonn",
          what: "MacFit sales system",
          note: "I stepped up to lead the project. It became the third most profitable project across the firm’s 40 offices that year.",
        },
        "rbc-precision-pricing": {
          org: "Royal Bank of Canada",
          place: "via Simon-Kucher",
          what: "Precision Pricing",
          note: "A forecasting and optimisation engine with its ETL, in Python.",
        },
        "masarat-tafkeer": {
          org: "Masarat Holding",
          place: "Saudi Arabia",
          what: "Tafkeer AI",
          note: "An AI platform that routes each request across 59 models and assistants. Built for the Saudi market.",
        },
        "lifeos-quik": {
          org: "LifeOS Labs",
          place: "Berlin",
          what: "Quik",
          note: "An AI super-app over 44+ models with vector and graph memory. I led it from Figma to production, with a Go backend.",
        },
        "deloitte-tax-engine": {
          org: "Deloitte",
          place: "Germany",
          what: "Tax engine",
          note: "Built and submitted to Deloitte during my master’s degree.",
        },
        "andercore-onequote": {
          org: "Andercore",
          place: "Berlin",
          what: "OneQuote",
          note: "An AI-powered async workflow that lets suppliers assemble and save quotes for their clients.",
        },
        "kurnblick-papenburg": {
          org: "Kurnblick",
          place: "Paderborn",
          what: "Papenburg events platform",
          note: "Event management, ticketing and digital payments. Vue, Nuxt and TypeScript.",
        },
        "zenadmin-product": {
          org: "zenAdmin",
          place: "Berlin",
          what: "Product management",
          note: "I helped with product management.",
        },
        "code-netro": {
          org: "Code Netro",
          place: "Remote",
          what: "My software agency",
          note: "12+ projects in five countries, among them Ridee, Eonity and SunnyWorld.",
        },
      },
    },
    projects: {
      heading: "Own projects",
      linkLabel: "Case study",
      entries: {
        crystal: {
          tagline: "A Raft key-value store in Go",
          summary:
            "Leader election, log replication, a crash-safe write-ahead log, snapshots and linearizable reads. Tested against real multi-node clusters.",
          proof: "Raft paper §5 to §8",
        },
        loom: {
          tagline: "An event-driven ticket marketplace",
          summary:
            "Six services on Kubernetes. A choreographed saga over Kafka, Avro contracts, a Postgres database per service, and every decision recorded in an ADR.",
          proof: "6 services, Kafka saga",
        },
        doctrine: {
          tagline: "Rules an AI coding agent can’t loosen",
          summary:
            "Hooks, git hooks and CI gates that hold Claude Code to tests first, readable code and small reviewed changes.",
          proof: "52 of 52 bypass attempts caught",
        },
        luqman: {
          tagline: "Signals that must prove themselves",
          summary:
            "A market research framework where every feature has to pass the same out-of-sample test on eight stocks before a model may use it.",
          proof: "8 stocks, walk-forward",
        },
      },
    },
    contact: {
      heading: "Hiring, or need a system built?",
      body: "Tell me what you are working on. I live in Berlin and I am open to roles and contracts in Europe and the Gulf.",
      cvPdf: "CV (PDF)",
      elsewhere: "Elsewhere",
    },
    writing: {
      heading: "Writing",
      allLink: "All articles",
      minutes: "min read",
      languageNote: null,
    },
  },
};
