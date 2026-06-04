import type { ProjectEntry } from "@/lib/types";

export const projects: ProjectEntry[] = [
  {
    name: "This Portfolio",
    description: "This website.",
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "React Three Fiber",
      "Claude Code",
      "21st.dev Magic MCP",
      "UI/UX Pro Max",
      "Nano Banana",
      "Kling AI",
    ],
    repoUrl: "https://github.com/ticklestk/personal_portfolio",
  },
  {
    name: "EcoLens",
    description:
      "Chrome extension that scrapes e-commerce product data and generates an LLM-powered sustainability score based on carbon footprint, materials, and labour practices.",
    stack: ["Python", "React", "Vite", "JavaScript", "LLMs", "Web Scraping"],
    repoUrl: "https://github.com/ticklestk/LifeHack25",
    demoUrl: "https://devpost.com/software/ecolens-bkx3hf",
  },
  {
    name: "PawPatrol",
    description:
      "K-means clustering model identifying crime hotspots and optimising patrol routes, with a React HQ dashboard and Telegram bot for officer dispatch.",
    stack: ["Python", "Scikit-Learn", "K-Means", "SQL", "React", "Telegram API"],
    repoUrl: "#",
    demoUrl: "https://devpost.com/software/project-pawpatrol",
  },
  {
    name: "AuthChain",
    description:
      "Decentralised authenticity-verification platform tackling the $2.3T counterfeit market. 10 Solidity smart contracts (ERC-20/721) with on-chain dispute resolution, automated revenue sharing, and token-based governance — paired with a React app, wallet integration, real-time dashboard, and an NFT marketplace.",
    stack: ["Solidity", "Hardhat", "OpenZeppelin", "React", "ethers.js", "IPFS", "Ethereum L2"],
    repoUrl: "https://github.com/ticklestk/IS4302Project",
  },
  {
    name: "Truflation CPI Nowcaster",
    description:
      "Walk-forward nowcast model using Truflation's daily inflation series as a CPI proxy — 42% lower error than baseline and 72.5% directional accuracy, paired with a live Plotly Dash dashboard deployed on Render.",
    stack: ["Python", "Plotly Dash", "Scikit-Learn", "Pandas", "Pydantic", "Truflation API", "FRED API"],
    repoUrl: "https://github.com/ticklestk/Algebris_Case_Study",
    demoUrl: "https://algebris-case-study.onrender.com",
  },
  {
    name: "NUSpot",
    description:
      "Real-time location-based web app for NUS students to discover spontaneous campus events via an interactive map, with AI-powered natural language event creation.",
    stack: ["Vue 3", "Firebase", "OpenAI", "Leaflet", "Vite"],
    repoUrl: "https://github.com/ticklestk/NUSpot",
  },
  {
    name: "Olist E-commerce Analytics",
    description:
      "Exploratory and predictive analysis on 100k+ orders to surface churn drivers, satisfaction patterns, and revenue levers — visualised in Tableau.",
    stack: ["SQL", "Python", "Pandas", "Tableau", "R", "EDA"],
    repoUrl: "#",
  },
  {
    name: "ML & Agentic Kindle Recommender",
    description:
      "Hybrid recommender combining ALS collaborative filtering with TF-IDF and Word2Vec content features, tuned via a two-stage LangGraph agentic workflow.",
    stack: ["PySpark", "LangGraph", "LangChain", "Spark MLlib", "Word2Vec", "ALS", "Pydantic"],
    repoUrl: "#",
  },
];
