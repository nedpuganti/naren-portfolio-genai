// Self-ratings out of 10 (`progress` is the same rating x10, for older readers of this
// data). One entry per core skill on the Skills page; names must match its tiles.
// Scale: 10 could teach it · 8 lead it on my own · 6 productive with references · 4 working knowledge.
// `basis` is the evidence behind the number, so the AI can explain a rating if asked.
const hardSkills = [
  {
    name: "Angular & TypeScript",
    progress: 90,
    basis: "Home base for my whole career; Nx monorepos, signals and standalone, kept current to Angular 22.",
  },
  {
    name: "Ionic & Capacitor",
    progress: 80,
    basis: "Led Mercury|One and shipped five apps to the App Store with Ionic, Cordova and Capacitor; cross-platform rather than native depth.",
  },
  {
    name: "Node.js backend",
    progress: 85,
    basis: "NestJS and Express APIs across the product suite: OAuth and passkey sign-in, Stripe, WebSockets, and this site's AI API.",
  },
  {
    name: "Data",
    progress: 70,
    basis: "PostgreSQL day to day with Drizzle and Prisma; Kafka, Debezium and ClickHouse for streaming.",
  },
  {
    name: "Kubernetes & GitOps",
    progress: 85,
    basis: "Built and run EKS clusters deployed through Argo CD and Helm, with blue-green and canary rollouts.",
  },
  {
    name: "AWS & Terraform",
    progress: 80,
    basis: "Multi-account AWS with Control Tower; every resource in Terraform/OpenTofu and Terragrunt, moved into code without rebuilding a single resource.",
  },
  {
    name: "Observability & security",
    progress: 75,
    basis: "Built the Grafana LGTM stack, OpenTelemetry, Thanos and Pyroscope, plus Trivy, gitleaks, Semgrep, ZAP, Kyverno and Falco in CI; building it rather than dedicated security operations.",
  },
  {
    name: "AI & LLMs",
    progress: 70,
    basis: "Self-hosted gpt-oss-120b on vLLM, LibreChat with an MCP server, Langfuse tracing and evals, a ChromaDB RAG assistant, and this site's Gemini assistant; applied AI engineering, not model training.",
  },
];

const softSkills = [
  {
    name: "Leadership",
    progress: 70,
  },
  {
    name: "Teamwork",
    progress: 85,
  },
  {
    name: "Communication",
    progress: 75,
  },
  {
    name: "Problem Solving",
    progress: 90,
  },
];

module.exports = {
  hardSkills,
  softSkills,
};
