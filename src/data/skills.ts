export interface SkillItem {
  name: string;
  usage: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core languages used across production apps, ML pipelines, and OOP systems.",
    skills: [
      {
        name: "Python",
        usage:
          "Primary language for AI Resume ATS Scorer, AttendAI, AI Gym Coach, Neural Style Transfer, and Weather Planning Agent.",
        iconKey: "code",
      },
      {
        name: "SQL",
        usage:
          "Relational schema design, enrollment records, and query workflows with PostgreSQL (Supabase) and SQLite.",
        iconKey: "database",
      },
      {
        name: "Java",
        usage:
          "Built Student Registration & Academic Management System and Bank Management System using Java OOP principles.",
        iconKey: "braces",
      },
      {
        name: "HTML5 & CSS3",
        usage:
          "Structured landing pages, Jinja2 PDF report templates, Flask UI views, and custom dark-theme styling.",
        iconKey: "layout",
      },
    ],
  },
  {
    id: "ai-ml",
    title: "AI and Machine Learning",
    subtitle: "Applied computer vision, NLP, deep learning, and biometric verification.",
    skills: [
      {
        name: "PyTorch",
        usage:
          "Used to run the VGG-19 encoder and AdaIN decoder in AI Neural Style Transfer and speaker pipelines in AttendAI.",
        iconKey: "flame",
      },
      {
        name: "scikit-learn",
        usage:
          "Trained the SVM classifier over 128-D face embeddings in AttendAI alongside core ML experimentation.",
        iconKey: "cpu",
      },
      {
        name: "MediaPipe",
        usage:
          "Real-time Pose Landmarker joint-angle detection across 5 exercises in AI Gym Coach.",
        iconKey: "activity",
      },
      {
        name: "OpenCV",
        usage:
          "Live video frame processing, headless deployment support, and visual overlay pipelines in AI Gym Coach.",
        iconKey: "eye",
      },
      {
        name: "spaCy",
        usage:
          "Linguistic parsing and entity/keyword extraction (en_core_web_md) inside AI Resume ATS Scorer.",
        iconKey: "sparkles",
      },
      {
        name: "Sentence Transformers",
        usage:
          "Computed semantic similarity (all-MiniLM-L6-v2) between resumes and job descriptions.",
        iconKey: "layers",
      },
      {
        name: "dlib & Resemblyzer",
        usage:
          "Combined 128-D face embeddings with librosa + Resemblyzer speaker verification inside AttendAI.",
        iconKey: "scan",
      },
    ],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    subtitle: "LLM orchestration, tool-calling agents, and grounded prompt design.",
    skills: [
      {
        name: "Groq LLM API",
        usage:
          "Low-latency inference for AI Gym Coach voice cues (gpt-oss-20b/120b fallback), ATS parsing (llama-3.3-70b-versatile), and Weather Agent.",
        iconKey: "zap",
      },
      {
        name: "LangChain",
        usage:
          "Built the tool-calling Weather Planning Agent connecting natural-language prompts to a retry-guarded Open-Meteo tool.",
        iconKey: "workflow",
      },
      {
        name: "Agentic AI Workflows",
        usage:
          "Designed grounded multi-step decision loops with strict anti-hallucination constraints and fallback logic.",
        iconKey: "bot",
      },
      {
        name: "Prompt Engineering",
        usage:
          "Structured system prompts enforcing JSON/deterministic thresholds (e.g., 60% rain decision rule, concise coaching cues).",
        iconKey: "terminal",
      },
      {
        name: "gTTS (Text-to-Speech)",
        usage:
          "Converted real-time coaching cues into single-play browser audio inside AI Gym Coach.",
        iconKey: "volume",
      },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    subtitle: "APIs, interactive interfaces, and document-rendering libraries.",
    skills: [
      {
        name: "FastAPI",
        usage:
          "REST backend for AI Resume ATS Scorer handling JWT auth, file validation, NLP scoring, and Swagger API docs.",
        iconKey: "server",
      },
      {
        name: "Streamlit",
        usage:
          "Rapid production frontends for AI Resume ATS Scorer, AttendAI, AI Gym Coach, and Weather Planning Agent.",
        iconKey: "app",
      },
      {
        name: "Flask & Gunicorn",
        usage:
          "Served the PyTorch AdaIN Neural Style Transfer inference API and responsive upload UI on Railway.",
        iconKey: "globe",
      },
      {
        name: "streamlit-webrtc",
        usage:
          "Real-time browser webcam streaming into Python pose-detection pipelines for AI Gym Coach.",
        iconKey: "video",
      },
      {
        name: "Jinja2 & WeasyPrint",
        usage:
          "Generated multi-page HTML-to-PDF ATS analysis reports with score breakdowns and action checklists.",
        iconKey: "file",
      },
      {
        name: "bcrypt & segno",
        usage:
          "Password hashing for Teacher accounts and scannable QR enrollment links in AttendAI.",
        iconKey: "shield",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational cloud storage, local persistence, and analytics warehousing.",
    skills: [
      {
        name: "Supabase",
        usage:
          "Cloud PostgreSQL database, Auth, Google OAuth, and RLS-aware persistence for AttendAI and AI Resume ATS Scorer.",
        iconKey: "cloud",
      },
      {
        name: "PostgreSQL",
        usage:
          "Structured tables for teachers, students, subjects, enrollments, attendance logs, and ATS history.",
        iconKey: "database",
      },
      {
        name: "SQLite",
        usage:
          "Lightweight multi-user persistence for workout logs and daily streaks in AI Gym Coach.",
        iconKey: "harddrive",
      },
      {
        name: "ClickHouse (Architecture)",
        usage:
          "Columnar OLAP layer explored in the Bike-Sharing Data Warehouse and Predictive Analytics initiative.",
        iconKey: "barChart",
      },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    subtitle: "Containerization, deployment, version control, and daily engineering environment.",
    skills: [
      {
        name: "Docker",
        usage:
          "Built separate frontend/backend images for AI Resume ATS Scorer and a non-root CPU-only image for AI Neural Style Transfer.",
        iconKey: "box",
      },
      {
        name: "Railway",
        usage:
          "Production hosting for AI Resume ATS Scorer (frontend + backend) and AI Neural Style Transfer web app.",
        iconKey: "rocket",
      },
      {
        name: "Streamlit Cloud",
        usage:
          "Cloud deployments for live AttendAI and AI Gym Coach interactive web applications.",
        iconKey: "upload",
      },
      {
        name: "Git & GitHub",
        usage:
          "Version control, open-source documentation, and project portfolio management across 10 public repositories.",
        iconKey: "git",
      },
      {
        name: "VS Code",
        usage:
          "Primary IDE for Python, Java, FastAPI, web development, and notebook workflows.",
        iconKey: "code2",
      },
    ],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    subtitle: "Data wrangling, visual storytelling, and interactive dashboards.",
    skills: [
      {
        name: "Tableau",
        usage:
          "Certified in Fundamentals of Visualization with Tableau (UC Davis via Coursera, Sep 2025 · ID: 6BUB8PQ6BPN0).",
        iconKey: "pieChart",
      },
      {
        name: "Pandas",
        usage:
          "Data aggregation, workout history analytics, CSV export, and preprocessing across Streamlit applications.",
        iconKey: "table",
      },
      {
        name: "NumPy",
        usage:
          "Numerical computing for joint-angle geometry, embedding vectors, and tensor preprocessing.",
        iconKey: "sigma",
      },
      {
        name: "PyArrow & Plotly",
        usage:
          "Columnar DataFrame support in Streamlit apps and interactive charting planned for MediFlow AI Pro.",
        iconKey: "trending",
      },
      {
        name: "Power BI / Grafana",
        usage:
          "Business intelligence and time-series dashboarding explored alongside data warehouse modeling.",
        iconKey: "gauge",
      },
    ],
  },
];
