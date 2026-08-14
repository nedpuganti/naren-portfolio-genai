// Source of truth for Naren's experience. Built from his résumé plus a survey of every repo
// he committed to: ~17,400 commits across 212 repos.
// Visa-safe on purpose: no dates on individual client engagements, no client count,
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
      "Healthcare SaaS",
      "Remote Patient Monitoring",
      "Real Estate Investment",
      "Financial Services",
      "Retirement Planning",
      "Platform Engineering",
      "AI Applications",
    ],
    description:
      "Ten years as the lead engineer on long-running client platforms: retail and c-store software at Aboveo, a healthcare SaaS for remote patient monitoring, a real-estate investment platform, retirement planning and guidance at a major investment firm, and a retail SaaS product suite with the cloud platform underneath it. Angular and mobile apps on top, Node/NestJS in the middle, Kubernetes, GitOps and AWS/GCP underneath.",
    stats: [
      { value: "17,000+", label: "commits" },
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
        title: "Healthcare SaaS: remote patient monitoring",
        summary:
          "Healthcare platform for remote patient monitoring and chronic, transitional and principal care: care plans, devices and vitals, alerts, billing, outcomes, telehealth and rewards, used by clinicians, administrators and patients.",
        bullets: [
          "Principal engineer on the Provider portal, with 2,900+ commits over six years: patient dashboard, billing (including a live billing timer over websockets), devices, enrollment, care plans, outcomes v2, alerts, calendar, TCM discharge and CQM.",
          "Built most of the Admin console (practices, devices and SKUs, dynamic trackers, access management) and the Patient app (vitals, health vault, consent, i18n).",
          "Created the Nx monorepo: 14 apps (provider, admin, patient, kiosk, telehealth on LiveKit, rewards and more) on about 64 libraries across 17 domains, with Storybook, Jest, Cypress/Cucumber, SonarQube and Sentry.",
          "Kept the stack modern: Angular 14 to 21 one major at a time, standalone components, signals and inject(), Material 3, Tailwind 4, Luxon instead of Moment, Bun.",
          "Started the CI/CD and GitOps setup: a Jenkins shared library and Kubernetes manifests for 57 backend and about 23 UI services, Argo CD for DEV, ALPHA and DEMO, Envoy Gateway, Prometheus and Grafana, and about 47 pipelines.",
        ],
        stack: ["Angular 21", "Nx", "Angular Material", "Tailwind", "LiveKit", "Highcharts", "Jest", "Cypress", "Jenkins", "Kubernetes", "Argo CD"],
        stats: [
          { value: "5,700+", label: "commits" },
          { value: "14", label: "apps in the monorepo" },
          { value: "7", label: "Angular majors upgraded" },
        ],
      },
      {
        title: "Real-estate investment platform",
        summary:
          "Acquisition, auctions, investor closings, property management, renovation and accounting for a real-estate investment business, organised into business domains.",
        bullets: [
          "Led the move to an Nx monorepo and grew it to 45 deployable projects (27 APIs, 6 proxies, 10 UIs) on about 140 domain libraries, plus custom Nx executors and generators.",
          "Built WebAuthn passkey sign-in with its own passkeys and JWKS services, moved services from JavaScript to NestJS, and moved every app to standalone components and lazy routes.",
          "Added real-time websockets, Sentry with sourcemaps, the Google Places API migration, Tailwind v4 and an Astro docs site.",
          "Built the GKE platform from scratch: Argo CD app-of-apps for DEV and PROD, Helm add-ons (cert-manager, ingress, Prometheus, Grafana, SonarQube, External Secrets), and Jenkins pipelines that build only affected Nx projects.",
        ],
        stack: ["Angular 22", "PrimeNG", "NestJS", "Nx", "MongoDB", "PostgreSQL", "GKE", "Argo CD", "Helm", "Jenkins"],
        stats: [
          { value: "1,690+", label: "commits" },
          { value: "45", label: "apps and APIs" },
        ],
      },
      {
        title: "Financial services: retirement planning & guidance",
        summary:
          "Development on a major investment firm's retirement planning and guidance experience, which projects customers' retirement income, expenses and taxes.",
        bullets: [
          "Built the itemized deductions feature in retirement planning and guidance, so customers can capture their deductions and have them reflected in the plan's tax picture instead of only the standard deduction.",
          "Worked inside a guidance flow that turns savings, income, expenses and taxes into retirement projections and what-if scenarios.",
        ],
        stack: [],
        stats: [],
      },
      {
        title: "Retail SaaS: product suite",
        summary:
          "A retail SaaS suite for convenience stores and their partners, rebuilt as modern monorepos. Created 11 of the product repos and am the top committer on the main one.",
        bullets: [
          "Created the main product monorepo: 12 product domains (retailer portal, loyalty, bookkeeping, inventory, analytics, invoicing, transactions and more) in 23 Angular UIs and 16 NestJS APIs with 59 libraries and Playwright end-to-end tests.",
          "Built the identity platform that every app signs in through: customer and employee portals, passkeys, OAuth with PKCE and DPoP-bound tokens, JWKS, rotating refresh tokens, Entra SSO and Zoho sync, plus access management and a test-store tool for support staff.",
          "Built an AI software factory with multi-agent orchestration on self-hosted gpt-oss-120b inference (vLLM on an NVIDIA DGX Spark). Also built HR attendance and release gates, infrastructure consoles, trade-show lead capture, an online storefront, a field-training academy, store email triage and an Ionic/Capacitor restaurant app.",
          "Hardened 140+ legacy repos: moved secrets to environment variables, removed leaking logs, pinned Docker images, added DPoP, upgraded to AWS SDK v3 and set up CODEOWNERS.",
        ],
        stack: ["Angular 22", "PrimeNG", "NestJS", "Nx", "Drizzle", "Postgres", "ClickHouse", "Ionic", "Capacitor", "vLLM"],
        stats: [
          { value: "4,200+", label: "commits incl. legacy" },
          { value: "20", label: "products" },
          { value: "75+", label: "apps and APIs" },
        ],
      },
      {
        title: "Retail SaaS: platform engineering",
        summary:
          "Sole or main author of the internal developer platform that every product in the suite runs on.",
        bullets: [
          "AWS estate as code: 8 accounts on Control Tower, SSO-only with no IAM users, every resource adopted into Terraform by import with zero destroys, daily drift checks, hub-and-spoke networking with no NAT gateways, and WAF.",
          "Four EKS clusters run from one Argo CD hub with 57 ApplicationSets. 107 services deploy from one shared Helm chart with blue-green and canary rollouts, Envoy Gateway, default-deny NetworkPolicy and OpenTelemetry.",
          "Runs 34 hub tools, including the LGTM observability stack, Thanos, Pyroscope, SonarQube, DefectDojo, Kyverno, Falco, Karpenter and Renovate. Jenkins CI/CD as code covers promote, rollback, approvals, Trivy, gitleaks, Semgrep and ZAP gates.",
          "Developer experience: a one-spec app onboarding CLI, self-hosted Nx cache, hardened base images, an account provisioner across 10 tools, Entra SSO added to DefectDojo, Plane and Umami, and in-house Angular UI and NestJS backend frameworks published as packages.",
          "AI platform: a store-data assistant on LibreChat with a ClickHouse MCP server, a docs RAG assistant, an API catalog and a private Claude Code plugin marketplace.",
        ],
        stack: ["AWS", "Terraform", "EKS", "Argo CD", "Helm", "Jenkins", "Karpenter", "Grafana", "LibreChat", "MCP"],
        stats: [
          { value: "3,000+", label: "commits" },
          { value: "107", label: "services on one chart" },
          { value: "34", label: "platform tools" },
        ],
      },
      {
        title: "Allied Informatics: company & partner websites",
        summary:
          "Websites and web apps for Allied Informatics and the companies and organisations it works with, from a healthcare practice and a nonprofit to its own corporate site.",
        bullets: [
          "Built and maintain alliedinformatics.com: an Angular 22 site on Cloudflare Workers with SEO basics, schema.org structured data (Organization, ContactPoint, JobPosting) and standardised job postings so openings show up properly in search.",
          "Rebuilt the Meridian Software Solutions site from legacy jQuery and static HTML into Angular with a single content file, and moved Lilburn Market Center (lilburnmarketcenter.com) onto the same stack.",
          "Built Endohealth Atlanta's UI architecture (jQuery, HTML5, CSS3 and AJAX data services), later moved to Cloudflare Workers.",
          "Built ASA Charity's .NET C# and SQL Server web app (asa.help) with donation tracking, user management and a resource directory, and front-end work for Incustart.",
          "Modernised imagery and performance across the sites (WebP assets, fixed page heroes), replacing the earlier HTML/jQuery version of the Allied Informatics site.",
        ],
        stack: ["Angular 22", "Cloudflare Workers", "schema.org JSON-LD", ".NET C#", "SQL Server", "jQuery", "WebP"],
        stats: [
          { value: "36", label: "commits" },
          { value: "8", label: "repos" },
          { value: "6", label: "sites & apps" },
        ],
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
