// Source of truth for Naren's experience. Built from his résumé plus a survey of every repo
// he committed to: ~17,400 commits across 212 repos, plus ~1,200 in a client's internal
// repos (not on GitHub, kept anonymous), so ~18,600 in all.
// Visa-safe on purpose (H-1B via Allied, end client c-store): c-store work leads; other Allied
// work is generic with no client domains or per-client numbers. Detailed version: ../_private.
// Also: no dates on individual engagements, no client count,
// no own-business work, and early web projects shown as projects (2013–2014), not a freelance role.
// Total years of experience come from careerStartYear in personal-data.js. Keep it that way.
// Clients other than Aboveo are anonymised on purpose; keep it that way. Keep in sync with resume/resume.html in the portfolio repo.
//
// `when`, `where`, `name`, `industries` and `description` are read by the AI tools
// (years-of-experience and industry highlights); the rest feeds the Experience page.
// Each `areas` entry is one client engagement or body of work.
const experience = [
  {
    when: "Mar 2016 - Present",
    where: "Allied Informatics Inc.",
    name: "Senior Angular / Full-Stack & Platform Engineer",
    otherTitles: ["Digital Productivity Engineer (DPE)"],
    location: "Atlanta, GA",
    industries: [
      "Retail Technology",
      "Convenience Store Operations",
      "Consumer Rewards",
      "Platform Engineering",
      "AI Applications",
    ],
    description:
      "Engineer on platforms delivered through Allied Informatics, centred on c-store retail technology: Aboveo\'s retail and rewards suite, then the retail SaaS product suite and the cloud platform underneath it. Angular and mobile apps on top, Node/NestJS in the middle, Kubernetes, GitOps and AWS underneath.",
    stats: [
      { value: "18,000+", label: "commits" },
      { value: "210+", label: "repositories" },
      { value: "5", label: "App Store apps" },
    ],
    areas: [
      {
        title: "Aboveo retail suite",
        summary:
          "Consumer, retailer and back-office software for convenience stores and fuel retailers: the Trunow rewards network, Mercury|One back office, scan-data and payment programs, and the finance and CRM portals behind them.",
        bullets: [
          "Built the Trunow suite end to end: consumer app and site, retailer and locations apps, the Trunow admin UI and the admin backend services.",
          "Led Mercury|One and Mercury|One Inventory, the c-store back office in an app with real-time sales, pricing, transactions, SKU scanning and stock tracking. Both are on the App Store.",
          "Shipped the ScanData portal and SoldnPay UI for manufacturer scan-data and pay-for-performance programs, plus the scan-and-pay and common-install backends.",
          "Built the financial portal UI, API and jobs, CRM sales UI and API, and the first single sign-on API.",
        ],
        stack: ["Angular", "Ionic", "Cordova", "Node.js", "Express", "Groovy", "Java", "Kotlin", "MySQL"],
        stats: [
          { value: "1,900+", label: "commits" },
          { value: "25+", label: "repos" },
        ],
      },
      {
        title: "Retail SaaS: product suite",
        summary:
          "A retail SaaS suite for convenience stores and their partners, rebuilt as modern monorepos. Created 11 of the product repos and am the top committer on the main one.",
        bullets: [
          "Created the main product monorepo: product domains from the retailer portal and loyalty to bookkeeping, inventory, analytics, invoicing and transactions, built as Angular UIs and NestJS APIs on shared libraries, with Playwright end-to-end tests.",
          "Built the identity platform that every app signs in through: customer and employee portals, passkeys, OAuth with PKCE and DPoP-bound tokens, JWKS, rotating refresh tokens, Entra SSO and Zoho sync, plus access management and a test-store tool for support staff.",
          "Built an AI software factory with multi-agent orchestration on self-hosted gpt-oss-120b inference (vLLM on an NVIDIA DGX Spark). Also built HR attendance and release gates, infrastructure consoles, trade-show lead capture, an online storefront, a field-training academy, store email triage and an Ionic/Capacitor restaurant app.",
          "Hardened 140+ legacy repos: moved secrets to environment variables, removed leaking logs, pinned Docker images, added DPoP, upgraded to AWS SDK v3 and set up CODEOWNERS.",
        ],
        stack: ["Angular 22", "PrimeNG", "NestJS", "Nx", "Drizzle", "Postgres", "ClickHouse", "Ionic", "Capacitor", "vLLM"],
        stats: [
          { value: "4,200+", label: "commits incl. legacy" },
        ],
      },
      {
        title: "Retail SaaS: platform engineering",
        summary:
          "Sole or main author of the internal developer platform that every product in the suite runs on.",
        bullets: [
          "AWS estate as code: a multi-account organisation on Control Tower, SSO-only with no IAM users, every resource adopted into Terraform by import without rebuilding a single one, daily drift checks, hub-and-spoke networking with no NAT gateways, and WAF.",
          "EKS clusters run from one Argo CD hub, and every service deploys from one shared Helm chart, with blue-green and canary rollouts, Envoy Gateway, default-deny NetworkPolicy and OpenTelemetry.",
          "Runs the platform's shared tools, including the LGTM observability stack, Thanos, Pyroscope, SonarQube, DefectDojo, Kyverno, Falco, Karpenter and Renovate. Jenkins CI/CD as code covers promote, rollback, approvals, Trivy, gitleaks, Semgrep and ZAP gates.",
          "Developer experience: a one-spec app onboarding CLI, self-hosted Nx cache, hardened base images, an account provisioner for the platform's tools, Entra SSO added to DefectDojo, Plane and Umami, and in-house Angular UI and NestJS backend frameworks published as packages.",
          "AI platform: a store-data assistant on LibreChat with a ClickHouse MCP server, Langfuse tracing and evals, a ChromaDB-backed docs RAG assistant, an API catalog and a private Claude Code plugin marketplace.",
        ],
        stack: ["AWS", "OpenTofu / Terraform", "Terragrunt", "EKS", "Argo CD", "Argo Rollouts", "Helm", "Jenkins", "Karpenter", "KEDA", "Envoy Gateway", "Grafana LGTM", "OpenTelemetry", "Entra ID", "NetBird", "Trivy", "DefectDojo", "Kyverno", "Falco", "LibreChat", "Langfuse", "MCP", "ChromaDB", "Kafka"],
        stats: [
          { value: "3,000+", label: "commits" },
        ],
      },
      {
        title: "Other projects at Allied Informatics",
        summary:
          "Alongside the c-store work, other Allied Informatics projects that used the same engineering practices. Details are limited by company and client confidentiality policies.",
        bullets: [
          "Large Angular applications and Nx monorepos with Storybook, Jest, Cypress and SonarQube, kept current across many Angular major versions with standalone components and signals.",
          "Passkey (WebAuthn) sign-in, NestJS services, real-time websockets, and financial-planning features such as itemized deductions.",
          "Kubernetes and GitOps delivery with Jenkins, Argo CD and Helm on AWS and GCP.",
        ],
        stack: ["Angular", "Nx", "NestJS", "WebAuthn", "Kubernetes", "Argo CD", "Jenkins"],
        stats: [],
      },
      {
        title: "Allied Informatics websites",
        summary: "Allied Informatics' own web presence and client-owned websites and web apps built through Allied.",
        bullets: [
          "Built and maintain alliedinformatics.com: an Angular 22 site on Cloudflare Workers with SEO basics, schema.org structured data (Organization, ContactPoint, JobPosting) and standardised job postings so openings show up properly in search.",
          "EndoHealth Atlanta: the site for a pediatric endocrine and diabetes practice, with visit scheduling, patient and referral information (jQuery, HTML5, CSS3 and AJAX).",
          "ASA Charity: the nonprofit's website with PayPal donations, plus its .NET C# and SQL Server admin portal for projects, events, chapters, sponsors, member sign-ups and donation tracking.",
          "IncuStart: the website for a startup incubator, with its team, the companies it backs, and contact.",
        ],
        stack: ["Angular 22", "Cloudflare Workers", "schema.org JSON-LD", ".NET C#", "SQL Server", "WebP"],
        stats: [],
      },
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "RxJS",
      "Signals",
      "Nx",
      "PrimeNG",
      "Angular Material",
      "Tailwind",
      "Ionic",
      "Capacitor",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "GCP",
      "Kubernetes",
      "Terraform",
      "Argo CD",
      "Helm",
      "Jenkins",
      "vLLM",
      "MCP",
    ],
  },
  {
    when: "2018 - Present",
    where: "Open source",
    name: "Open-Source Maintainer",
    location: "Atlanta, GA",
    industries: ["Developer Tools", "AI Applications"],
    description:
      "Open-source work: an Angular library kept current for six years, earlier libraries, and the AI assistant on this site.",
    areas: [
      {
        title: "ngx-advanced-daterangepicker",
        period: "2020 – 2026",
        summary: "An open-source Angular Material date-range picker on npm.",
        bullets: [
          "Published 64 versions and kept it current through every Angular major from 9 to 22, with the version number matching Angular's since v11.",
          "Moved it from Moment to Luxon, removed Bootstrap and flex-layout, and added Angular signals, with a live demo on GitHub Pages.",
          "About 2,650 npm downloads in the last year.",
        ],
        stack: ["Angular", "Angular Material", "Luxon", "ng-packagr"],
      },
      {
        title: "Portfolio GenAI & earlier libraries",
        period: "2018 – 2026",
        summary: "The AI assistant on this site, and the libraries that came before it.",
        bullets: [
          "Built the AI assistant on this site: Gemini, tool selection, grounded answers, rate limiting, hosted on Cloudflare Workers.",
          "Published ngx-advanced-libraries (2018), Angular pipes and utilities with Travis CI, plus Node, React and Gulp boilerplates.",
        ],
        stack: ["Node.js", "Express", "Gemini", "Cloudflare Workers"],
      },
    ],
    technologies: ["Angular", "Angular Material", "Node.js", "Gemini", "npm"],
  },
  {
    // Projects, not a job (visa safety): no role title or company. The 2013 work was done in
    // India during the engineering degree, before any US status. Sources: ~/Downloads/2013 archives.
    when: "2013 - 2014",
    where: "",
    name: "College & early web projects",
    location: "",
    industries: ["Education", "Healthcare", "Energy", "IT Training"],
    description:
      "Where it started: websites I designed and built during my engineering degree at SRK Institute of Technology and just after, from my college's own site and its tech-fest sites to education, healthcare and energy businesses.",
    clients: [
      { name: "TECHELON-2K13", summary: "Site for SRKIT's national technical fest: technical, non-technical and cultural events, registration, countdown, coordinators, sponsors and a photo gallery. Hosted on ASP.NET 4.0 / IIS." },
      { name: "FU-GEN 2K13", summary: "Site for another college fest, with a custom scrolling layout and media gallery." },
      { name: "SRK Institute of Technology", summary: "The college website in two versions: departments, faculty, courses, admissions, facilities and an archive of 200+ previous question papers." },
      { name: "AbroadOne & Graduate India", summary: "Education-consultancy sites: study-abroad guidance, application process, GRE and IELTS prep, loans, college listings and enquiry forms." },
      { name: "YNOT Solutions", summary: "Bootstrap site for an IT training institute: Java, .NET, Oracle, SQL, OBIEE and banking courses." },
      { name: "Premier Cosmetic Surgery", summary: "30+ procedure pages, appointment booking and a branded media gallery." },
      { name: "Inodaya Solar & Sree Lakshmi Agencies", summary: "Product and enquiry sites for an energy company and a distributor." },
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "ASP.NET"],
  },
];

module.exports = {
  experience,
};
