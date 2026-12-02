export const GITHUB_USER = "ArtBautista";

/** Repos to leave out of the live "other repos" list. */
export const hiddenRepos = ["git_test"];

export const profile = {
  name: "Art Bautista",
  role: "QA Automation Engineer",
  transition: "Moving into AI Automation Engineering",
  tagline:
    "I test software for a living, and I build AI automation that is tested like software.",
  summary:
    "Hands-on with Java, Python, Selenium WebDriver, TestNG, Robot Framework and Postman/Newman, with QA experience across 12 web and mobile environments. My work covers UI, API, accessibility, security and performance testing running in CI/CD, plus a Dockerized RAG support agent built with n8n, Claude, Qdrant and Ollama.",
  motto: "Reliable automation first. Intelligent automation where it adds value.",
  links: {
    github: "https://github.com/ArtBautista",
    linkedin: "https://www.linkedin.com/in/art-bautista-39b3b1299/",
    email: "artbautista237@gmail.com",
  },
};

export const stats = [
  { value: "12", label: "web & mobile environments tested" },
  { value: "100%", label: "Top-1 retrieval on the RAG agent" },
  { value: "4 / 4", label: "planted defects caught by CI" },
  { value: "11×", label: "perf regression blocked by budget" },
];

export type Metric = { label: string; value: string };

export type Project = {
  slug: string;
  title: string;
  category: "AI Automation" | "Test Automation" | "Quality Engineering" | "Data Automation";
  summary: string;
  highlights: string[];
  metrics: Metric[];
  stack: string[];
  repo: string;
  status?: "In progress";
};

export const featured: Project[] = [
  {
    slug: "n8n-rag-support-agent",
    title: "AI Customer Support Agent",
    category: "AI Automation",
    summary:
      "A support agent that answers only from a verified knowledge base, declines what it cannot verify, and alerts me when something breaks.",
    highlights: [
      "Retrieval by meaning: local Ollama embeddings (nomic-embed-text) and Qdrant vector search feed Claude.",
      "Safe by design: refuses unsupported or unsafe requests and says so honestly when its tools are down.",
      "Built to fail well: central error workflow, 15-minute health checks and a fail-fast pre-flight check.",
      "Tested like software: 12-case regression suite plus automatic Top-1 and Recall@3 retrieval scoring, verified by breaking it on purpose.",
    ],
    metrics: [
      { label: "Top-1 retrieval", value: "100%" },
      { label: "Recall@3", value: "100%" },
      { label: "Outage reply (was a 175 s hang)", value: "2 s" },
      { label: "Deliberate breaks caught", value: "3 / 3" },
    ],
    stack: ["n8n", "Claude API", "Qdrant", "Ollama", "Docker Compose", "RAG", "Discord alerts"],
    repo: "https://github.com/ArtBautista/n8n-rag-support-agent",
  },
  {
    slug: "parabank-qa-automation",
    title: "ParaBank QA Automation",
    category: "Test Automation",
    summary:
      "End-to-end automation for Parasoft's ParaBank demo bank: three test layers and a pipeline that tests every change against a fresh Docker container.",
    highlights: [
      "UI tests with Selenium 4 and the Page Object Model, cross-browser on Chrome and Firefox.",
      "API tests with Postman collections run headlessly through Newman, CSV data-driven.",
      "Keyword-driven Robot Framework suites tagged smoke, ui, api and negative.",
      "Found DEF-002: an invalid transfer amount returns HTTP 500 instead of 400. Kept as strict xfail so CI flags the fix.",
    ],
    metrics: [
      { label: "Traced test cases", value: "46" },
      { label: "API assertions / pass", value: "50" },
      { label: "UI suite", value: "21 passed, 2 xfail" },
      { label: "Defects logged", value: "DEF-002 (P2)" },
    ],
    stack: ["Python", "Selenium", "pytest", "Postman", "Newman", "Robot Framework", "Docker", "GitHub Actions"],
    repo: "https://github.com/ArtBautista/parabank-qa-automation",
  },
  {
    slug: "qa-automation-portfolio",
    title: "Content Portal: Full-Spectrum QA",
    category: "Quality Engineering",
    summary:
      "Quality engineering on a CMS-style web app covering functional, accessibility, security and performance testing in a single CI/CD pipeline.",
    highlights: [
      "28 API tests and 14 cross-browser UI tests using pytest and Selenium page objects.",
      "Accessibility checks with axe-core (WCAG) and an OWASP ZAP baseline scan, with warnings triaged.",
      "Locust load tests with a CI budget (p95 < 500 ms, < 1% errors) that failed the build on an 11× regression.",
      "Protected main branch: pull requests cannot merge unless every check is green.",
    ],
    metrics: [
      { label: "p95 at 20 users", value: "53 ms" },
      { label: "ZAP baseline", value: "0 FAIL / 63 PASS" },
      { label: "Seeded defects caught", value: "4 / 4" },
      { label: "Security tests", value: "27" },
    ],
    stack: ["pytest", "Selenium", "axe-core", "OWASP ZAP", "Locust", "JMeter", "Drupal", "GitHub Actions"],
    repo: "https://github.com/ArtBautista/qa-automation-portfolio",
  },
  {
    slug: "BankPlaygroundTest",
    title: "Bank Playground Test Automation",
    category: "Test Automation",
    summary:
      "A Java, Selenium and TestNG framework covering realistic banking journeys on the QA Playground demo bank.",
    highlights: [
      "Eight test classes across login, dashboard, accounts, transfers, send money, bill pay, loans and transactions.",
      "Positive and negative paths, including frozen accounts, insufficient funds and validation rules.",
      "Exact money checks with BigDecimal, SoftAssert and TestNG data providers.",
      "Clean session reset before each test: cookies and local/session storage cleared.",
    ],
    metrics: [
      { label: "Banking modules", value: "8" },
      { label: "Selenium", value: "4.48" },
      { label: "TestNG", value: "7.12" },
      { label: "JDK", value: "21" },
    ],
    stack: ["Java", "Selenium WebDriver", "TestNG", "Maven", "Page Object Model"],
    repo: "https://github.com/ArtBautista/BankPlaygroundTest",
  },
];

export const moreProjects: Project[] = [
  {
    slug: "qa-kb-agent",
    title: "QA Knowledge Base Agent",
    category: "AI Automation",
    summary:
      "A knowledge-base agent over QA documentation combining RAG, GraphRAG and LangGraph, with pre-flight checks and an evaluation harness.",
    highlights: [],
    metrics: [],
    stack: ["Python", "LangGraph", "Claude API", "ChromaDB", "Neo4j", "FastAPI"],
    repo: "https://github.com/ArtBautista/qa-kb-agent",
    status: "In progress",
  },
  {
    slug: "n8n-job-scraper",
    title: "n8n Job Scraper",
    category: "Data Automation",
    summary:
      "Self-hosted n8n and PostgreSQL stack that pulls job postings from public APIs every 6 hours, filters by keyword and stores them de-duplicated.",
    highlights: [],
    metrics: [],
    stack: ["n8n", "PostgreSQL", "Docker Compose", "REST APIs"],
    repo: "https://github.com/ArtBautista/n8n-job-scraper",
  },
  {
    slug: "api-data-sync-automation",
    title: "API Data Sync Automation",
    category: "Data Automation",
    summary:
      "Fetches remote jobs from the Remotive API, validates and transforms the JSON, and upserts it into SQLite with transactional safety and tests.",
    highlights: [],
    metrics: [],
    stack: ["Python", "REST API", "SQLite", "pytest"],
    repo: "https://github.com/ArtBautista/api-data-sync-automation",
  },
];

export const skills: { area: string; items: string[] }[] = [
  {
    area: "AI Automation",
    items: ["n8n", "RAG", "Qdrant", "Ollama embeddings", "Claude / Anthropic API", "LLM agents & tool calling", "Prompt engineering"],
  },
  {
    area: "Test Automation",
    items: ["Java", "Python", "Selenium WebDriver", "TestNG", "pytest", "Robot Framework", "Page Object Model"],
  },
  { area: "API Testing", items: ["Postman", "Newman", "REST API validation", "requests"] },
  {
    area: "Quality Engineering",
    items: ["Functional", "Regression", "UAT", "Accessibility (axe)", "Security (OWASP ZAP)", "Performance (Locust, JMeter)", "AI agent regression testing"],
  },
  { area: "CI/CD & DevOps", items: ["GitHub Actions", "Jenkins", "GitLab CI", "Docker", "Docker Compose"] },
  { area: "Reliability", items: ["Error workflows", "Health checks", "Alerting", "Runbooks", "Grafana"] },
  { area: "Currently Learning", items: ["LangGraph", "Agent evaluation", "PostgreSQL"] },
];

export const principles = [
  {
    title: "Automate thoughtfully",
    body: "Page objects, keyword-driven suites and data-driven checks that stay readable and cheap to maintain.",
  },
  {
    title: "Validate outcomes",
    body: "Every suite is proven by breaking it on purpose: planted defects, failed assertions, downed dependencies.",
  },
  {
    title: "Design for reliability",
    body: "Fresh containers per run, performance budgets, health checks and runbooks so failures are loud and recoverable.",
  },
];
