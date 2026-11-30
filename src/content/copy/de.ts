import type { SiteCopy } from "./types.ts";

export const de: SiteCopy = {
  chrome: {
    brand: "Omar Abdo",
    skipLink: "Zum Inhalt springen",
    nav: {
      label: "Hauptmenü",
      work: "Arbeiten",
      projects: "Projekte",
      writing: "Artikel",
      cv: "Lebenslauf",
      contact: "Kontakt",
    },
    languageLabel: "Sprache",
    role: "Senior Software Engineer",
    city: "Berlin",
    privacy: "Datenschutz",
  },
  home: {
    meta: {
      title: "Omar Abdo · Senior Software Engineer aus Berlin",
      description:
        "Senior Software Engineer in Berlin. Ich baue verteilte Systeme, Go-Backends und KI-Produkte für Teams in Europa und am Golf.",
    },
    hero: {
      name: "Omar Abdo",
      statement: "Ich baue Backend-Systeme, die weiterlaufen, wenn Teile davon ausfallen.",
      summary:
        "Senior Software Engineer. Neun Jahre in Fintech, SaaS und KI. Go, Python und TypeScript. Offen für Senior-Rollen und Projekte in Europa und am Golf.",
      emailCta: "E-Mail schreiben",
      cvCta: "Lebenslauf (PDF)",
    },
    figures: {
      label: "In Zahlen",
      entries: [
        {
          figure: "#3",
          caption:
            "von 40 Büros in dem Jahr. Das MacFit-Vertriebssystem, das ich bei Simon-Kucher geleitet habe.",
        },
        {
          figure: "59",
          caption: "Modelle hinter einem Router in Tafkeer AI, gebaut für den saudischen Markt.",
        },
        {
          figure: "52/52",
          caption:
            "Umgehungsversuche, die Doctrine erkennt, meine Regel-Engine für KI-Coding-Agents.",
        },
        { figure: "12+", caption: "Projekte in fünf Ländern mit meiner Agentur Code Netro." },
      ],
    },
    work: {
      heading: "Ausgewählte Arbeiten",
      entries: {
        "simon-kucher-macfit": {
          org: "Simon-Kucher",
          place: "Bonn",
          what: "MacFit-Vertriebssystem",
          note: "Ich habe die Projektleitung übernommen. Es wurde in dem Jahr das drittprofitabelste Projekt der 40 Büros weltweit.",
        },
        "rbc-precision-pricing": {
          org: "Royal Bank of Canada",
          place: "über Simon-Kucher",
          what: "Precision Pricing",
          note: "Prognose- und Optimierungs-Engine mit ETL, in Python.",
        },
        "masarat-tafkeer": {
          org: "Masarat Holding",
          place: "Saudi-Arabien",
          what: "Tafkeer AI",
          note: "KI-Plattform, die jede Anfrage über 59 Modelle und Assistenten routet. Gebaut für den saudischen Markt.",
        },
        "lifeos-quik": {
          org: "LifeOS Labs",
          place: "Berlin",
          what: "Quik",
          note: "KI-Super-App über 44+ Modelle mit Vektor- und Graph-Gedächtnis. Ich habe sie von Figma bis in die Produktion geführt, mit einem Go-Backend.",
        },
        "deloitte-tax-engine": {
          org: "Deloitte",
          place: "Deutschland",
          what: "Steuer-Engine",
          note: "Während meines Masterstudiums gebaut und bei Deloitte eingereicht.",
        },
        "andercore-onequote": {
          org: "Andercore",
          place: "Berlin",
          what: "OneQuote",
          note: "KI-gestützter asynchroner Workflow, mit dem Lieferanten Angebote für ihre Kunden erstellen und speichern.",
        },
        "kurnblick-papenburg": {
          org: "Kurnblick",
          place: "Paderborn",
          what: "Papenburg-Eventplattform",
          note: "Eventverwaltung, Ticketing und digitale Zahlungen. Vue, Nuxt und TypeScript.",
        },
        "zenadmin-product": {
          org: "zenAdmin",
          place: "Berlin",
          what: "Produktmanagement",
          note: "Unterstützung im Produktmanagement.",
        },
        "code-netro": {
          org: "Code Netro",
          place: "Remote",
          what: "Meine Softwareagentur",
          note: "Über 12 Projekte in fünf Ländern, darunter Ridee, Eonity und SunnyWorld.",
        },
      },
    },
    projects: {
      heading: "Eigene Projekte",
      linkLabel: "Fallstudie (Englisch)",
      entries: {
        crystal: {
          tagline: "Ein Raft-Key-Value-Store in Go",
          summary:
            "Leader-Wahl, Log-Replikation, ein absturzsicheres Write-Ahead-Log, Snapshots und linearisierbare Lesezugriffe. Getestet mit echten Multi-Node-Clustern.",
          proof: "Raft-Paper §5 bis §8",
        },
        loom: {
          tagline: "Ein ereignisgesteuerter Ticket-Marktplatz",
          summary:
            "Sechs Services auf Kubernetes. Choreografierte Saga über Kafka, Avro-Verträge, eine Postgres-Datenbank pro Service und jede Entscheidung als ADR dokumentiert.",
          proof: "6 Services, Kafka-Saga",
        },
        doctrine: {
          tagline: "Regeln, die ein KI-Coding-Agent nicht lockern kann",
          summary:
            "Hooks, Git-Hooks und CI-Gates, die Claude Code an Tests zuerst, lesbaren Code und kleine geprüfte Änderungen binden.",
          proof: "52 von 52 Umgehungen erkannt",
        },
        luqman: {
          tagline: "Signale, die sich erst beweisen müssen",
          summary:
            "Ein Forschungs-Framework für Marktdaten, in dem jedes Merkmal denselben Out-of-Sample-Test auf acht Aktien bestehen muss, bevor ein Modell es nutzen darf.",
          proof: "8 Aktien, Walk-Forward",
        },
      },
    },
    contact: {
      heading: "Sie stellen ein oder brauchen ein System?",
      body: "Schreiben Sie mir, woran Sie arbeiten. Ich lebe in Berlin und bin offen für Festanstellungen und Projekte in Europa und am Golf.",
      cvPdf: "Lebenslauf (PDF)",
      elsewhere: "Profile",
    },
    writing: {
      heading: "Artikel",
      allLink: "Alle Artikel",
      minutes: "Min. Lesezeit",
      languageNote: "Auf Englisch",
    },
  },
};
