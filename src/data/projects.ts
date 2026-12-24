import { withBasePath } from "@/lib/paths";

export type ProjectCategory =
  | "AI / ML"
  | "NLP & LLM"
  | "Computer Vision"
  | "Systems & Data"
  | "Java";

export type ProjectStatus =
  | "Live & Open Source"
  | "Open Source"
  | "Local Prototype"
  | "Planned / Docs Pending";

export interface ArchitectureStep {
  stage: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featuredLaunch: boolean;
  year: string;
  role: string;
  shortDescription: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techStack: string[];
  architecture: ArchitectureStep[];
  architectureNote: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  apiDocsUrl?: string | null;
  screenshot?: {
    src: string;
    alt: string;
    caption: string;
  } | null;
  accentLabel: string;
  verificationNote: string;
  metricsLabel?: string[];
  visualTheme: "ats" | "attendai" | "gym" | "nst" | "mediflow" | "weather" | "bike" | "srms" | "bank";
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI / ML",
  "NLP & LLM",
  "Computer Vision",
  "Systems & Data",
  "Java",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "ai-resume-ats",
    name: "AI Resume ATS Scorer",
    tagline: "Semantic resume intelligence, built end to end.",
    category: "NLP & LLM",
    status: "Live & Open Source",
    featuredLaunch: true,
    year: "2026",
    role: "Creator & Full-Stack AI Engineer",
    shortDescription:
      "Full-stack ATS resume analyzer and job-description matcher combining spaCy NLP, Sentence Transformer embeddings, skill validation, Supabase auth, and multi-page PDF reports deployed on Railway.",
    problem:
      "Most resume checkers rely on brittle keyword counting that penalizes qualified candidates for phrasing differences and fails to verify whether claimed skills are actually backed by project or work experience.",
    solution:
      "Built a decoupled FastAPI + Streamlit architecture that combines deterministic 5-dimension ATS scoring with semantic similarity via Sentence Transformers (all-MiniLM-L6-v2), evidence-based skill validation, optional Groq LLM parsing, Supabase persistence, and WeasyPrint PDF report export.",
    keyFeatures: [
      "Multi-format resume parsing supporting PDF, DOC, and DOCX files up to 5 MB with MIME validation.",
      "Two analysis modes: General ATS Audit (5 weighted dimensions out of 100) and Job Description Matching (60% keyword + 40% semantic similarity).",
      "Context-aware Skill Validation Engine that cross-references claimed skills against projects and experience.",
      "Multi-page HTML-to-PDF report generation (Score Summary, Action Items, JD Match Analysis, Quick Actions) using Jinja2 and WeasyPrint.",
      "Email/password and Google OAuth via Supabase with Bearer JWT verification and saved analysis history.",
      "Separate Docker containers for the Streamlit frontend and CPU-optimized FastAPI backend deployed on Railway.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Streamlit",
      "spaCy",
      "Sentence Transformers",
      "Groq LLM",
      "Supabase",
      "PostgreSQL",
      "WeasyPrint",
      "Jinja2",
      "Docker",
      "Railway",
    ],
    architecture: [
      {
        stage: "01",
        label: "Streamlit Client",
        detail: "Uploads resume & JD, handles Supabase Auth & OAuth session",
      },
      {
        stage: "02",
        label: "FastAPI Service",
        detail: "Verifies Bearer JWT (JWKS / HS256) and MIME-validates document",
      },
      {
        stage: "03",
        label: "NLP & LLM Engine",
        detail: "spaCy en_core_web_md + all-MiniLM-L6-v2 + optional Groq llama-3.3-70b-versatile",
      },
      {
        stage: "04",
        label: "PDF & Persistence",
        detail: "Jinja2 + WeasyPrint report export and history saved to Supabase PostgreSQL",
      },
    ],
    architectureNote:
      "Verified directly from github.com/pranavkharad/ai-resume-ats README and API specification.",
    githubUrl: "https://github.com/pranavkharad/ai-resume-ats",
    liveDemoUrl: "https://frontend-production-be2a2395.up.railway.app",
    apiDocsUrl: "https://backend-production-3c84535c.up.railway.app/docs",
    screenshot: null,
    accentLabel: "NLP · FASTAPI · DOCKER",
    verificationNote: "Repository, live frontend, and Swagger API docs verified from GitHub.",
    metricsLabel: ["5 Scoring Dimensions", "PDF / DOC / DOCX", "60/40 Hybrid JD Match"],
    visualTheme: "ats",
  },
  {
    slug: "attendai",
    name: "AttendAI",
    tagline: "Biometric attendance. Effortless, verifiable, cloud-native.",
    category: "Computer Vision",
    status: "Live & Open Source",
    featuredLaunch: true,
    year: "2026",
    role: "Creator & AI/ML Developer",
    shortDescription:
      "AI-powered attendance management system combining multi-photo face recognition (dlib + SVM) and bulk voice recognition (librosa + Resemblyzer) with dedicated Teacher/Student portals and QR enrollment.",
    problem:
      "Manual classroom attendance is slow, error-prone, and vulnerable to proxy entries, while managing enrollment across subjects creates recurring administrative overhead for educators and limits student visibility.",
    solution:
      "Engineered a dual-modality biometric attendance platform in Streamlit backed by Supabase PostgreSQL. Teachers verify attendance via multi-photo face analysis or bulk voice recordings, while students enroll instantly via QR codes and track subject-level attendance.",
    keyFeatures: [
      "Dual biometric verification: 128-D face embeddings (dlib + SVM) and speaker embeddings (librosa + Resemblyzer + webrtcvad).",
      "Dedicated Teacher Portal with bcrypt-hashed authentication, subject creation, multi-photo face analysis, and bulk audio attendance.",
      "Student Portal featuring FaceID login/registration, optional voice profile enrollment, and per-subject attendance statistics.",
      "QR Quick Enrollment generating scannable join links directly to /?join-code=SUBJECT_CODE using segno.",
      "Cloud persistence on Supabase PostgreSQL with explicit secret validation blocking service_role/secret keys in client configs.",
    ],
    techStack: [
      "Python",
      "Streamlit",
      "dlib",
      "scikit-learn",
      "PyTorch",
      "librosa",
      "Resemblyzer",
      "webrtcvad",
      "Supabase",
      "PostgreSQL",
      "bcrypt",
      "segno",
      "Pandas",
      "NumPy",
    ],
    architecture: [
      {
        stage: "01",
        label: "Role Portals",
        detail: "Teacher & Student workflows routed through modular Streamlit screens",
      },
      {
        stage: "02",
        label: "Face Pipeline",
        detail: "128-D facial embeddings via dlib paired with an SVM classifier",
      },
      {
        stage: "03",
        label: "Voice Pipeline",
        detail: "VAD + librosa audio processing and Resemblyzer speaker verification",
      },
      {
        stage: "04",
        label: "QR & Supabase",
        detail: "segno enrollment links with relational persistence in PostgreSQL",
      },
    ],
    architectureNote:
      "Verified directly from github.com/pranavkharad/AttendAI README and live screenshot asset.",
    githubUrl: "https://github.com/pranavkharad/AttendAI",
    liveDemoUrl: "https://attendai-pranav-kharad.streamlit.app",
    screenshot: {
      src: withBasePath("/images/attendai-home.png"),
      alt: "AttendAI live deployment screenshot on Streamlit Community Cloud",
      caption: "Actual AttendAI deployment screenshot from github.com/pranavkharad/AttendAI",
    },
    accentLabel: "BIOMETRICS · COMPUTER VISION",
    verificationNote: "Repository, live demo, and screenshot verified from GitHub.",
    metricsLabel: ["128-D Face Embeddings", "Dual Biometric Auth", "QR Enrollment"],
    visualTheme: "attendai",
  },
  {
    slug: "ai-gym-coach",
    name: "AI Gym Coach",
    tagline: "Real-time pose tracking meets proactive voice coaching.",
    category: "Computer Vision",
    status: "Live & Open Source",
    featuredLaunch: true,
    year: "2026",
    role: "Creator & Computer Vision Developer",
    shortDescription:
      "Real-time AI fitness trainer powered by MediaPipe Pose Landmarker, OpenCV, Groq LLM voice coaching, and gTTS audio playback with a dark-theme workout analytics dashboard.",
    problem:
      "Solo exercisers often lack immediate feedback on form, joint alignment, and rep depth — making it difficult to train consistently and safely without a live trainer.",
    solution:
      "Created a browser-based webcam coach using MediaPipe Pose Landmarker and streamlit-webrtc to compute live joint angles and count reps across 5 exercises, paired with Groq-powered voice cues (with automatic model fallback) and SQLite progress tracking.",
    keyFeatures: [
      "Real-time pose detection and rep counting for Squats, Push-ups, Biceps Curls, Shoulder Press, and Lunges.",
      "Live joint-angle tracking including knee, elbow, back, torso, and hip alignment metrics.",
      "Proactive Groq LLM voice coaching (openai/gpt-oss-20b with automatic fallback to openai/gpt-oss-120b) rendered through gTTS.",
      "Resilient non-fatal coaching pipeline with single-play audio state to prevent looping cues during live tracking.",
      "Multi-user SQLite persistence with progress analytics dashboard (total reps, sets, estimated calories, streaks, charts, and CSV export).",
    ],
    techStack: [
      "Python",
      "Streamlit",
      "MediaPipe",
      "OpenCV",
      "streamlit-webrtc",
      "Groq LLM",
      "gTTS",
      "SQLite",
      "Pandas",
      "NumPy",
    ],
    architecture: [
      {
        stage: "01",
        label: "WebRTC Stream",
        detail: "Browser webcam frames streamed via streamlit-webrtc into Python",
      },
      {
        stage: "02",
        label: "Pose Detectors",
        detail: "MediaPipe Pose Landmarker + modular detectors for 5 exercises",
      },
      {
        stage: "03",
        label: "Coaching Engine",
        detail: "Groq LLM generates form cues with model fallback & gTTS playback",
      },
      {
        stage: "04",
        label: "Workout Store",
        detail: "SQLite repository aggregates reps, streaks & CSV export metrics",
      },
    ],
    architectureNote:
      "Verified directly from github.com/pranavkharad/ai-gym-coach README.",
    githubUrl: "https://github.com/pranavkharad/ai-gym-coach",
    liveDemoUrl: "https://ai-gym-coach-pranavkharad.streamlit.app/",
    screenshot: null,
    accentLabel: "MEDIAPIPE · WEBRTC · GROQ",
    verificationNote: "Repository and live Streamlit deployment verified from GitHub.",
    metricsLabel: ["5 Tracked Exercises", "Live Voice Coaching", "SQLite Analytics"],
    visualTheme: "gym",
  },
  {
    slug: "ai-nst-project",
    name: "AI Neural Style Transfer",
    tagline: "Arbitrary artistic style transfer with AdaIN and PyTorch.",
    category: "AI / ML",
    status: "Live & Open Source",
    featuredLaunch: false,
    year: "2026",
    role: "Creator & Deep Learning Engineer",
    shortDescription:
      "Interactive web application for arbitrary neural style transfer using Adaptive Instance Normalization (AdaIN), built with Python, PyTorch, Flask, and a hardened non-root CPU Docker container.",
    problem:
      "Classical style transfer approaches either require slow iterative optimization per image or per-style retraining, making real-time artistic transfer impractical on standard CPU servers.",
    solution:
      "Implemented an AdaIN encoder-decoder pipeline with a pretrained VGG-19 encoder and trained decoder weights in PyTorch, exposed through a hardened Flask + Gunicorn web server with adjustable style strength (alpha).",
    keyFeatures: [
      "Arbitrary style transfer with zero per-style retraining needed.",
      "Adjustable style strength control (alpha from 0.0 original to 1.0 full stylization).",
      "Automatic CUDA detection with CPU fallback via map_location=device checkpoint loading.",
      "Production hardening: 16 MB upload cap, filename sanitization, file-type validation, /health endpoint, and non-root CPU-only Dockerfile.",
    ],
    techStack: ["Python", "PyTorch", "Flask", "Gunicorn", "Docker", "Railway", "HTML", "CSS"],
    architecture: [
      {
        stage: "01",
        label: "Upload & Validate",
        detail: "Flask route enforces file-type checks, sanitization & 16 MB limit",
      },
      {
        stage: "02",
        label: "VGG-19 Encoder",
        detail: "Extracts deep feature maps for content and reference style images",
      },
      {
        stage: "03",
        label: "AdaIN Layer",
        detail: "Aligns content mean/std with style statistics scaled by alpha",
      },
      {
        stage: "04",
        label: "Decoder Output",
        detail: "Trained PyTorch decoder reconstructs downloadable stylized image",
      },
    ],
    architectureNote:
      "Verified directly from github.com/pranavkharad/ai-nst-project README.",
    githubUrl: "https://github.com/pranavkharad/ai-nst-project",
    liveDemoUrl: "https://ai-nst-web-production.up.railway.app",
    screenshot: null,
    accentLabel: "PYTORCH · ADAIN · FLASK",
    verificationNote: "Repository and Railway live demo verified from GitHub.",
    metricsLabel: ["Arbitrary Styles", "Alpha Blend 0–1", "CPU-Only Docker"],
    visualTheme: "nst",
  },
  {
    slug: "weather-intelligence-agent",
    name: "Weather Planning Agent",
    tagline: "Tool-calling agentic AI for real-world forecast decisions.",
    category: "NLP & LLM",
    status: "Local Prototype",
    featuredLaunch: false,
    year: "2026",
    role: "Creator & Agentic AI Developer",
    shortDescription:
      "Agentic AI weather decision assistant that parses natural-language queries, calls the Open-Meteo API with retry resilience, evaluates precipitation probability against a 60% threshold, and explains its reasoning.",
    problem:
      "Raw weather forecasts force users to interpret numerical precipitation tables manually, while LLM-only responses risk hallucinating current or future weather data.",
    solution:
      "Built a tool-calling LangChain agent powered by Groq (openai/gpt-oss-20b, temperature 0) strictly instructed never to invent forecasts, grounded in a resilient Open-Meteo API tool with 3-attempt retries and transparent workflow status steps.",
    keyFeatures: [
      "Natural-language location and date parsing routed to a structured LangChain @tool function.",
      "Live forecast retrieval from Open-Meteo API covering Pune, Mumbai, Delhi, and Bangalore.",
      "3-attempt retry mechanism with clear failure reporting so the agent never fabricates weather data.",
      "Deterministic 60% precipitation probability threshold with step-by-step Streamlit workflow trace.",
    ],
    techStack: ["Python", "Streamlit", "LangChain", "Groq LLM", "Open-Meteo API", "Requests"],
    architecture: [
      {
        stage: "01",
        label: "User Prompt",
        detail: "Natural-language question entered in Streamlit interface",
      },
      {
        stage: "02",
        label: "LangChain Agent",
        detail: "Groq openai/gpt-oss-20b (temp=0) extracts city & invokes tool",
      },
      {
        stage: "03",
        label: "Weather Tool",
        detail: "Calls Open-Meteo forecast endpoint with 3-attempt retry guard",
      },
      {
        stage: "04",
        label: "Decision Output",
        detail: "Applies 60% rain probability threshold & returns grounded advice",
      },
    ],
    architectureNote:
      "Verified directly from local source files (app.py, agent.py, tools.py) in workspace inspection.",
    githubUrl: null,
    liveDemoUrl: null,
    screenshot: null,
    accentLabel: "LANGCHAIN · AGENTIC AI",
    verificationNote:
      "Verified from local project files. Public GitHub URL and live deployment link pending.",
    metricsLabel: ["Tool-Calling Agent", "3x API Retry", "60% Rain Threshold"],
    visualTheme: "weather",
  },
  {
    slug: "mediflow-ai-pro",
    name: "MediFlow AI Pro",
    tagline: "Multi-agent hospital operations and emergency coordination.",
    category: "AI / ML",
    status: "Open Source",
    featuredLaunch: false,
    year: "2026",
    role: "Creator & AI Developer",
    shortDescription:
      "AI-powered multi-agent hospital operations and emergency coordination system exploring coordinated triage, resource visibility, and operational workflows.",
    problem:
      "Hospital emergency departments face fragmented coordination across intake, resource availability, and operational decision-making under time pressure.",
    solution:
      "Structured a multi-agent healthcare coordination repository using Python and data/dashboard tooling (Streamlit, SQLite, Pandas, Plotly) to explore streamlined hospital operations workflows.",
    keyFeatures: [
      "Multi-agent architecture concept targeting hospital operations and emergency coordination.",
      "Designed around healthcare workflow clarity using Python, Streamlit, SQLite, Pandas, and Plotly.",
      "Public GitHub repository available; detailed README documentation and live deployment link are pending.",
    ],
    techStack: ["Python", "Streamlit", "SQLite", "Pandas", "Plotly", "Multi-Agent AI"],
    architecture: [
      {
        stage: "01",
        label: "Operations UI",
        detail: "Interactive dashboard surface planned around Streamlit & Plotly",
      },
      {
        stage: "02",
        label: "Agent Layer",
        detail: "Multi-agent coordination model for hospital & emergency workflows",
      },
      {
        stage: "03",
        label: "Data Layer",
        detail: "Structured operational state powered by SQLite and Pandas",
      },
      {
        stage: "04",
        label: "Documentation",
        detail: "Placeholder: expand exact node details once repo README is published",
      },
    ],
    architectureNote:
      "Repository metadata verified on GitHub (topics: ai, healthcare, multi-agent); stack details taken from project brief.",
    githubUrl: "https://github.com/pranavkharad/MediFlow-AI-Pro",
    liveDemoUrl: null,
    screenshot: null,
    accentLabel: "HEALTHCARE · MULTI-AGENT",
    verificationNote:
      "GitHub repository exists and is public. Live demo and detailed README metrics not yet published.",
    visualTheme: "mediflow",
  },
  {
    slug: "bike-sharing-analytics",
    name: "Bike-Sharing Data Warehouse & Predictive Analytics",
    tagline: "High-throughput mobility analytics architecture.",
    category: "Systems & Data",
    status: "Planned / Docs Pending",
    featuredLaunch: false,
    year: "2026",
    role: "Data Engineering & Analytics",
    shortDescription:
      "Citi Bike trip history analytics and data warehouse initiative exploring streaming ingestion, columnar storage, distributed processing, and observability with ClickHouse, Kafka, Spark, and Grafana.",
    problem:
      "Large-scale urban mobility logs demand high-throughput ingestion and fast analytical aggregation beyond single-node spreadsheet or transactional database limits.",
    solution:
      "Designed an analytics pipeline concept pairing Kafka for streaming events, Spark for transformations, ClickHouse for columnar warehousing, and Grafana for operational visualization.",
    keyFeatures: [
      "Streaming ingestion architecture modeled around Apache Kafka.",
      "Batch/stream processing concept utilizing Apache Spark.",
      "Columnar OLAP warehousing layer in ClickHouse with Grafana dashboarding.",
      "Honest status note: repository URL, dashboard link, and verified benchmark numbers are placeholders until published.",
    ],
    techStack: ["ClickHouse", "Apache Kafka", "Apache Spark", "Grafana", "SQL", "Python"],
    architecture: [
      {
        stage: "01",
        label: "Event Stream",
        detail: "Citi Bike trip history ingestion modeled via Kafka topics",
      },
      {
        stage: "02",
        label: "Processing",
        detail: "Schema normalization & feature aggregation via Spark",
      },
      {
        stage: "03",
        label: "Warehouse",
        detail: "Columnar OLAP analytics storage in ClickHouse",
      },
      {
        stage: "04",
        label: "Dashboards",
        detail: "Time-series utilization & trend panels in Grafana",
      },
    ],
    architectureNote:
      "Placeholder entry from project brief — no unverified links or performance metrics displayed.",
    githubUrl: null,
    liveDemoUrl: null,
    screenshot: null,
    accentLabel: "DATA ENGINEERING · OLAP",
    verificationNote: "Repository and dashboard links pending verification.",
    visualTheme: "bike",
  },
  {
    slug: "student-registration-system",
    name: "Student Registration & Academic Management System",
    tagline: "Centralized academic operations in Java.",
    category: "Java",
    status: "Open Source",
    featuredLaunch: false,
    year: "2026",
    role: "Creator & Java Developer",
    shortDescription:
      "Web-based Java platform for managing student registrations, courses, examinations, results, and feedback through a centralized interface.",
    problem:
      "Handling student registrations, course enrollments, exam records, results, and feedback across disconnected spreadsheets creates inconsistency and manual work.",
    solution:
      "Built a structured Java web application unifying academic registration and examination workflows into one centralized system.",
    keyFeatures: [
      "Student registration and course record management.",
      "Examination scheduling, result tracking, and feedback collection.",
      "Clean Java OOP architecture published as open source on GitHub.",
    ],
    techStack: ["Java", "SQL", "HTML", "CSS"],
    architecture: [
      {
        stage: "01",
        label: "Web Layer",
        detail: "User-facing views for students and academic administration",
      },
      {
        stage: "02",
        label: "Java Core",
        detail: "Object-oriented modules managing registration, courses & results",
      },
      {
        stage: "03",
        label: "Persistence",
        detail: "Structured academic record storage",
      },
    ],
    architectureNote:
      "Verified directly from github.com/pranavkharad/Student-Registration-Academic-Management-System- metadata.",
    githubUrl:
      "https://github.com/pranavkharad/Student-Registration-Academic-Management-System-",
    liveDemoUrl: null,
    screenshot: null,
    accentLabel: "JAVA · WEB APPLICATION",
    verificationNote: "Public GitHub repository verified.",
    visualTheme: "srms",
  },
  {
    slug: "bank-management-system",
    name: "Bank Management System",
    tagline: "Core banking workflows modeled with Java OOP.",
    category: "Java",
    status: "Open Source",
    featuredLaunch: false,
    year: "2026",
    role: "Creator & Java Developer",
    shortDescription:
      "Java-based banking management application implementing core account and transaction workflows with object-oriented design principles.",
    problem:
      "Building reliable financial account workflows requires clear encapsulation, transaction integrity, and predictable state updates.",
    solution:
      "Developed a Java OOP application modeling core banking operations such as account management and transactions.",
    keyFeatures: [
      "Object-oriented modeling of accounts and banking transactions.",
      "Structured control flow for core account lifecycle operations.",
      "Published on GitHub under pranavkharad/Bank_Management_System.",
    ],
    techStack: ["Java", "OOP"],
    architecture: [
      {
        stage: "01",
        label: "Interface",
        detail: "User command flow for account and transaction operations",
      },
      {
        stage: "02",
        label: "Domain Logic",
        detail: "Encapsulated Java OOP classes representing banking entities",
      },
    ],
    architectureNote:
      "Verified directly from github.com/pranavkharad/Bank_Management_System metadata.",
    githubUrl: "https://github.com/pranavkharad/Bank_Management_System",
    liveDemoUrl: null,
    screenshot: null,
    accentLabel: "JAVA · OOP",
    verificationNote: "Public GitHub repository verified.",
    visualTheme: "bank",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  return {
    prev: PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length],
    next: PROJECTS[(safeIndex + 1) % PROJECTS.length],
  };
}
