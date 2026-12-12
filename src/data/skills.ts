export type SkillGroup = {
  title: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "SQL", "TypeScript", "Next.js", "React", "Tailwind CSS", "Linux"],
  },
  {
    title: "ML & statistics",
    items: [
      "EDA",
      "Feature engineering",
      "Regression",
      "Classification",
      "Clustering",
      "Model evaluation",
      "Model deployment",
      "Model fine-tuning",
    ],
  },
  {
    title: "ML / GenAI systems",
    items: [
      "ML",
      "DL",
      "CV",
      "NLP",
      "Generative AI",
      "Agentic AI",
      "RAG",
      "LLM integration",
      "Prompt engineering",
      "Vector search",
      "Confidence scoring",
      "Guardrails",
      "LLM evals",
      "LLM-as-a-judge",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "FastAPI",
      "Pydantic",
      "JWT auth",
      "Async programming",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "MCP server",
    ],
  },
  {
    title: "Infra & MLOps",
    items: [
      "Docker",
      "Alembic",
      "Git",
      "CI/CD",
      "Vercel",
      "Hugging Face",
      "MLflow",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    title: "Data engineering",
    items: ["Apache Airflow", "ETL pipelines", "Iceberg tables", "Trino"],
  },
  {
    title: "Frameworks & libraries",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "LangChain",
      "LangGraph",
      "Ollama",
      "MCP",
      "Langfuse",
      "SciPy",
      "Hugging Face Transformers",
    ],
  },
  {
    title: "Cloud",
    items: ["AWS (EC2, S3)", "GCP", "Azure"],
  },
];
