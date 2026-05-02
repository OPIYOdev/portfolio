// ============================================================
// PORTFOLIO DATA - Edit this file to update all site content
// Adding a new project = add one object to the projects array
// ============================================================

export const personalInfo = {
  name: "Bradley Opiyo",
  title: "Backend-Focused Software Engineer",
  tagline: "I build scalable APIs, data pipelines, and backend systems that work in production.",
  bio: `I'm a backend engineer with a passion for systems design, performance optimization, 
  and building infrastructure that scales. My work spans high-throughput REST APIs, 
  event-driven architectures, and data pipelines processing millions of records daily.

  I approach every system with first-principles thinking — understanding the bottleneck 
  before writing a single line of code.`,
  location: "Nairobi, Kenya",
  github: "https://github.com/bradleyopiyo",
  email: "bradley@example.com",
  linkedin: "https://linkedin.com/in/bradleyopiyo",
  availability: "Open to opportunities",
  yearsExp: "5+",
  systemsBuilt: "12+",
  apiCallsPerDay: "10M+",
  uptime: "99.9%",
};

export const projects = [
  {
    id: "paystream-api",
    title: "PayStream API",
    shortDescription: "High-throughput payment processing API handling 50K+ TPS",
    description: `A fault-tolerant payment processing platform built for African fintech operators. 
    Designed for extreme reliability with zero-downtime deployments, circuit breakers, 
    and idempotent request handling. Processes M-Pesa, Airtel Money, and card transactions 
    through a unified gateway abstraction layer.`,
    tech: ["Django", "Python", "PostgreSQL", "Redis", "Celery", "Docker", "AWS SQS", "Nginx"],
    metrics: [
      "50,000+ transactions per second at peak",
      "99.99% uptime over 18 months",
      "< 40ms p95 latency",
      "Zero data loss during 3 AWS AZ failovers",
    ],
    features: [
      "Idempotent API with distributed request deduplication",
      "Circuit breaker pattern with automatic recovery",
      "Real-time fraud scoring via ML pipeline integration",
      "Event-sourced transaction ledger with full audit trail",
      "Multi-currency settlement engine",
    ],
    github: "https://github.com/bradleyopiyo/paystream-api",
    live: "",
    category: "API",
    color: "#00d4ff",
  },
  {
    id: "datapulse",
    title: "DataPulse Pipeline",
    shortDescription: "Real-time data pipeline ingesting 5M+ events/hour",
    description: `An event-driven data ingestion and transformation pipeline built for 
    a SaaS analytics company. Handles multi-tenant data partitioning, schema evolution, 
    and exactly-once processing semantics. Powers dashboards serving 2,000+ business customers.`,
    tech: ["Python", "Apache Kafka", "Apache Spark", "dbt", "Airflow", "Snowflake", "Terraform"],
    metrics: [
      "5M+ events processed per hour",
      "End-to-end latency < 2 seconds",
      "Reduced data warehouse costs by 60%",
      "Exactly-once delivery guarantee",
    ],
    features: [
      "Schema registry with backward compatibility enforcement",
      "Dead letter queue with intelligent retry logic",
      "Data quality framework with 200+ automated checks",
      "Multi-tenant isolation at the stream level",
      "Cost-optimized Snowflake query patterns",
    ],
    github: "https://github.com/bradleyopiyo/datapulse",
    live: "https://datapulse-demo.vercel.app",
    category: "Data",
    color: "#8b5cf6",
  },
  {
    id: "authforge",
    title: "AuthForge",
    shortDescription: "Zero-trust authentication microservice with RBAC",
    description: `A production-grade authentication and authorization service implementing 
    zero-trust security principles. Features fine-grained RBAC, OIDC federation, 
    and a policy engine that evaluates 10M+ access decisions per day with sub-millisecond latency.`,
    tech: ["Go", "gRPC", "PostgreSQL", "Redis", "JWT", "OIDC", "Kubernetes", "Prometheus"],
    metrics: [
      "10M+ authorization decisions per day",
      "< 1ms p99 latency on policy evaluation",
      "SOC 2 Type II compliant",
      "Serves 500K+ active users",
    ],
    features: [
      "Attribute-based access control (ABAC) policy engine",
      "OIDC/OAuth2 federation with 15+ identity providers",
      "Hardware-bound refresh tokens",
      "Real-time session revocation via pub/sub",
      "Audit log with tamper-evident signatures",
    ],
    github: "https://github.com/bradleyopiyo/authforge",
    live: "",
    category: "Security",
    color: "#06ffd8",
  },
  {
    id: "searchcore",
    title: "SearchCore Engine",
    shortDescription: "Distributed search engine over 200M product catalog entries",
    description: `A custom search layer built on Elasticsearch with intelligent query 
    rewriting, ML-powered relevance tuning, and a query result cache that achieves 
    95% hit rates. Built for a major East African e-commerce platform.`,
    tech: ["Python", "Elasticsearch", "FastAPI", "Redis", "NumPy", "Scikit-learn", "Docker"],
    metrics: [
      "200M+ indexed documents",
      "Sub-100ms search response time",
      "95% cache hit rate",
      "40% improvement in search conversion rate",
    ],
    features: [
      "Semantic search with vector embeddings",
      "Query rewriting and spell correction pipeline",
      "A/B testing framework for ranking algorithms",
      "Real-time index updates with zero downtime",
      "Personalization layer with collaborative filtering",
    ],
    github: "https://github.com/bradleyopiyo/searchcore",
    live: "",
    category: "Search",
    color: "#f0abfc",
  },
  {
    id: "infra-sentinel",
    title: "Infra Sentinel",
    shortDescription: "Observability platform aggregating metrics from 400+ microservices",
    description: `An internal observability platform that aggregates logs, metrics, and traces 
    from a large microservices fleet. Features anomaly detection, automated runbook execution, 
    and an intelligent alerting system that reduced MTTD from 45 minutes to under 3.`,
    tech: ["Python", "Prometheus", "Grafana", "OpenTelemetry", "ClickHouse", "FastAPI", "k8s"],
    metrics: [
      "400+ microservices monitored",
      "MTTD reduced from 45 min → 3 min",
      "10TB+ logs ingested per day",
      "99.5% alert precision (low false positives)",
    ],
    features: [
      "Anomaly detection using seasonal decomposition",
      "Automated runbook execution on alert trigger",
      "Distributed trace correlation across 50+ services",
      "Cost attribution dashboard per team",
      "SLO/SLA tracking with burn rate alerting",
    ],
    github: "https://github.com/bradleyopiyo/infra-sentinel",
    live: "",
    category: "Infrastructure",
    color: "#fbbf24",
  },
];

export const skills = [
  // Languages
  { name: "Python", category: "Language", level: 95, icon: "🐍" },
  { name: "Go", category: "Language", level: 80, icon: "🔷" },
  { name: "SQL", category: "Language", level: 92, icon: "🗄️" },
  { name: "Bash", category: "Language", level: 78, icon: "⚡" },

  // Frameworks
  { name: "Django", category: "Framework", level: 95, icon: "🎸" },
  { name: "FastAPI", category: "Framework", level: 90, icon: "⚡" },
  { name: "gRPC", category: "Framework", level: 82, icon: "🔗" },
  { name: "Celery", category: "Framework", level: 88, icon: "🌿" },

  // Data
  { name: "PostgreSQL", category: "Database", level: 93, icon: "🐘" },
  { name: "Redis", category: "Database", level: 90, icon: "🔴" },
  { name: "Kafka", category: "Data", level: 85, icon: "📡" },
  { name: "Elasticsearch", category: "Search", level: 84, icon: "🔍" },
  { name: "Snowflake", category: "Data", level: 80, icon: "❄️" },
  { name: "dbt", category: "Data", level: 82, icon: "🔄" },

  // Infrastructure
  { name: "Docker", category: "Infrastructure", level: 92, icon: "🐳" },
  { name: "Kubernetes", category: "Infrastructure", level: 85, icon: "☸️" },
  { name: "Terraform", category: "Infrastructure", level: 82, icon: "🏗️" },
  { name: "AWS", category: "Cloud", level: 88, icon: "☁️" },
  { name: "Prometheus", category: "Observability", level: 86, icon: "📊" },
  { name: "Airflow", category: "Orchestration", level: 84, icon: "🌊" },
];

export const systemDiagrams = [
  {
    id: "api-flow",
    title: "API Request Flow",
    description: "How a payment API request travels through the system",
    nodes: [
      { id: "client", label: "Client", x: 5, y: 50, type: "external" },
      { id: "gateway", label: "API Gateway", x: 22, y: 50, type: "gateway" },
      { id: "auth", label: "Auth Service", x: 38, y: 25, type: "service" },
      { id: "processor", label: "Payment Processor", x: 55, y: 50, type: "core" },
      { id: "queue", label: "Message Queue", x: 70, y: 30, type: "queue" },
      { id: "db", label: "PostgreSQL", x: 85, y: 50, type: "database" },
      { id: "cache", label: "Redis Cache", x: 70, y: 70, type: "cache" },
    ],
    edges: [
      { from: "client", to: "gateway" },
      { from: "gateway", to: "auth" },
      { from: "gateway", to: "processor" },
      { from: "processor", to: "queue" },
      { from: "processor", to: "db" },
      { from: "processor", to: "cache" },
    ],
  },
];

export const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Systems", href: "#systems" },
  { label: "About", href: "#about" },
];
