import { siteConfig } from "@/config/site";

export type Project = {
  title: string;
  tagline: string;
  points: string[];
  stack: string[];
  link?: { label: string; href: string };
};

export const FOUNDATION_PROJECTS: Project[] = [
  {
    title: "Facial Emotion Recognition",
    tagline: "Real-time emotion detection from video",
    points: [
      "CNN model classifying emotions from live video frames",
      "Frame-by-frame detection and instant classification with OpenCV",
    ],
    stack: ["OpenCV", "Keras", "CNN"],
    link: { label: "View project", href: siteConfig.links.facialEmotion },
  },
  {
    title: "Stock Market Price Prediction",
    tagline: "Time-series forecasting on market data",
    points: [
      "Predictive modeling on historical market data",
      "EDA and feature engineering with pandas, scikit-learn, yFinance",
    ],
    stack: ["Pandas", "scikit-learn", "yFinance"],
    link: { label: "View notebook", href: siteConfig.links.stockPrediction },
  },
];

export const AGENTS = [
  {
    name: "Budget agent",
    role: "Builds the monthly budget",
    detail: "Uses linear programming on the user's real spending to build a budget plan.",
  },
  {
    name: "Invest agent",
    role: "Splits investments by risk",
    detail: "Fixed risk templates set the equity, debt, and liquid split. The LLM only explains it.",
  },
  {
    name: "Goal agent",
    role: "Checks if a goal is reachable",
    detail: "Works out feasibility, monthly savings, and loan payoff, and says so when a goal isn't possible.",
  },
];

export const VAULTAI_VERSIONS = [
  { version: "v1", name: "Secure Ledger", detail: "JWT login and private, per-user expense tracking." },
  { version: "v2", name: "Insight Engine", detail: "RAG-backed spending insights, with every number the AI writes checked." },
  { version: "v3", name: "Strategy Lab", detail: "Chat with a LangGraph agent to get a budget, investment, or goal plan." },
  { version: "v4", name: "Ops Foundation", detail: "One LLM gateway, Langfuse tracing, Prometheus and Grafana, Redis." },
  { version: "v5", name: "Bill Scanner", detail: "A vision LLM reads photos, PDFs, and handwritten bills for review." },
  { version: "v6", name: "Voice Chat", detail: "Speak an expense in English, Hindi, or Hinglish, powered by Whisper." },
  { version: "v7", name: "LLM Evals", detail: "Every AI feature is scored, and CI blocks changes that lower the score." },
  { version: "v8", name: "Category Classifier", detail: "Suggests categories, with a fine-tuned MiniLM as the LLM fallback." },
  { version: "v9", name: "MCP Gateway", detail: "Claude Desktop can securely query a user's data through 9 read tools." },
];

export const VAULTAI_METRICS = [
  { value: "65% → 95%", label: "Insight groundedness, scored by an LLM judge" },
  { value: "85.6% → 100%", label: "Router accuracy on a 118-message eval set" },
  { value: "90.6%", label: "Macro-F1 of the fine-tuned MiniLM classifier" },
  { value: "~15 ms", label: "Local classifier on CPU, vs ~850 ms for the LLM" },
];

export const VAULTAI_STACK = [
  { layer: "Frontend", value: "Next.js · TypeScript" },
  { layer: "Backend", value: "FastAPI · JWT" },
  { layer: "Database", value: "Neon Postgres · Redis" },
  { layer: "RAG", value: "Qdrant · Sentence Transformers" },
  { layer: "Models", value: "Groq LLMs · Vision · Whisper" },
  { layer: "Fine-tuning", value: "PyTorch · Transformers" },
  { layer: "Agents", value: "LangGraph" },
  { layer: "Integration", value: "MCP server" },
  { layer: "Evals", value: "LLM-as-a-judge · MLflow" },
  { layer: "Monitoring", value: "Langfuse · Prometheus · Grafana" },
  { layer: "CI/CD", value: "GitHub Actions · Docker" },
  { layer: "Deploy", value: "Vercel · Hugging Face" },
];
