// Stack, verified against Naren's repos (platform tool configs, base images, package.json
// files across the product monorepos). Category names are read by the portfolio's home
// page "lanes" (highlights.data.ts), so rename them there too.
const services = [
  {
    name: "UI/Web Development",
    types: [
      "HTML5 / CSS3 / SCSS",
      "Tailwind CSS 4",
      "PrimeNG / PrimeUIX",
      "Angular Material / CDK",
      "Storybook",
      "Responsive Design",
      "Highcharts / three.js",
    ],
  },
  {
    name: "Web/Frontend Development",
    types: [
      "TypeScript / JavaScript",
      "Angular 22 (signals, standalone, zoneless)",
      "Nx monorepos",
      "RxJS",
      "React 19",
      "Astro / Starlight",
    ],
  },
  {
    name: "Mobile Development",
    types: ["Ionic", "Capacitor (iOS / Android)", "Apache Cordova", "Flutter"],
  },
  {
    name: "Backend Development",
    types: [
      "Node.js",
      "NestJS 11",
      "Express 5",
      "Zod / class-validator",
      "REST / OpenAPI (Swagger)",
      "WebSockets",
      "Stripe",
    ],
  },
  {
    name: "Database",
    types: ["PostgreSQL", "Drizzle / Prisma", "ClickHouse", "MongoDB", "Redis", "Flyway migrations"],
  },
  {
    name: "Data & Streaming",
    types: ["Kafka", "Debezium / ClickHouse sink", "ChromaDB (vectors)", "S3 / Parquet"],
  },
  {
    name: "DevOps",
    types: [
      "Kubernetes (EKS / GKE)",
      "Argo CD / Argo Rollouts",
      "Helm",
      "Jenkins (CI/CD as code)",
      "Docker",
      "Karpenter / KEDA",
      "Envoy Gateway",
      "cert-manager / External Secrets",
      "Velero",
    ],
  },
  {
    name: "Cloud",
    types: [
      "AWS (Control Tower, EKS, Identity Center, ECR, S3, SES, CloudFront, WAF, Route 53, Lambda)",
      "Terraform / OpenTofu / Terragrunt",
      "eksctl",
      "Cloudflare (Workers, Pages, D1, R2)",
      "GCP",
      "NetBird VPN",
    ],
  },
  {
    name: "Observability",
    types: [
      "Grafana / Prometheus",
      "Loki / Tempo / Alloy",
      "Thanos / Pyroscope",
      "OpenTelemetry",
      "Sentry",
      "OpenReplay / Umami",
      "OpenCost",
    ],
  },
  {
    name: "Security & Quality",
    types: [
      "Microsoft Entra ID / SSO",
      "OAuth PKCE / DPoP / passkeys",
      "Trivy / cosign",
      "gitleaks / Semgrep / OWASP ZAP",
      "DefectDojo / SonarQube",
      "Kyverno / Falco",
      "Renovate",
    ],
  },
  {
    name: "Testing",
    types: ["Jest / Vitest", "Playwright", "Cypress / Cucumber", "k6 load testing", "Allure reports"],
  },
  {
    name: "AI/ML Development",
    types: [
      "LibreChat",
      "Langfuse (tracing, evals)",
      "MCP servers",
      "vLLM (gpt-oss-120b, Qwen2.5-VL)",
      "RAG / ChromaDB",
      "NVIDIA DGX Spark",
      "Ollama / local LLMs",
      "Gemini / OpenAI APIs",
      "Claude Code agents & plugins",
    ],
  },
  {
    name: "Developer Platform",
    types: [
      "One-spec app onboarding CLI",
      "Self-hosted Nx remote cache",
      "Hardened base images",
      "Fleet (device management)",
      "Plane (project tracking)",
    ],
  },
  {
    name: "Docs & DX",
    types: ["Astro Starlight docs", "Zudoku API catalog", "Swagger", "Git / GitHub", "Jira", "VS Code / IntelliJ"],
  },
];

module.exports = {
  services,
};
