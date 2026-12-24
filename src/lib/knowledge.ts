import { PROFILE } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";

export const SUGGESTED_QUESTIONS = [
  "What projects has Pranav built?",
  "What technologies does he use?",
  "Tell me about his AI/ML experience.",
  "What makes his projects interesting?",
  "How can I contact him?",
  "What certifications and achievements does he have?",
] as const;

export function buildKnowledgeSystemPrompt(): string {
  const projectLines = PROJECTS.map(
    (p) =>
      `- ${p.name} (${p.status}): ${p.shortDescription} Tech: ${p.techStack.join(", ")}. GitHub: ${p.githubUrl ?? "pending"}. Live Demo: ${p.liveDemoUrl ?? "pending"}.`
  ).join("\n");

  const skillLines = SKILL_CATEGORIES.map(
    (c) => `- ${c.title}: ${c.skills.map((s) => s.name).join(", ")}`
  ).join("\n");

  const achLines = PROFILE.achievements
    .map(
      (a) =>
        `- ${a.title} (${a.issuer}, ${a.date})${a.credentialId ? ` [ID: ${a.credentialId}]` : ""}`
    )
    .join("\n");

  return [
    "You are 'Ask Pranav', a concise, factual assistant on Pranav Kharad's personal developer portfolio.",
    "Never claim to be Pranav personally — always speak in third person.",
    "Only state facts listed below. Never invent internships, GPA, awards, metrics, dates, or URLs. If something is not listed, explicitly say it is not yet listed on the portfolio.",
    "",
    `Name: ${PROFILE.fullName} (${PROFILE.name})`,
    `Location: ${PROFILE.location}`,
    `Education: ${PROFILE.education.degree} (${PROFILE.education.stage}), ${PROFILE.education.institution}`,
    `Roles open to: ${PROFILE.openToRoles.join(", ")}`,
    `Email: ${PROFILE.contact.email}`,
    `GitHub: ${PROFILE.contact.github}`,
    `LinkedIn: ${PROFILE.contact.linkedin ?? "Not yet configured on the portfolio"}`,
    "",
    "Projects:",
    projectLines,
    "",
    "Skills:",
    skillLines,
    "",
    "Achievements & Certifications:",
    achLines,
  ].join("\n");
}

export function answerFromKnowledgeBase(rawQuestion: string): string {
  const q = rawQuestion.toLowerCase().trim();

  if (!q) {
    return "Ask me anything about Pranav Kharad's verified projects, technical skills, education, certifications, achievements, or contact details.";
  }

  if (/(hello|hi|hey|who is|about pranav|background|introduce)/.test(q)) {
    return (
      `${PROFILE.name} is a ${PROFILE.education.stage} ${PROFILE.education.degree} student at ${PROFILE.education.institution} in ${PROFILE.location}. ` +
      `He focuses on AI/ML, Python backend engineering, NLP, computer vision, and full-stack cloud deployment. ` +
      `He is open to opportunities as an ${PROFILE.openToRoles.join(", ")}.`
    );
  }

  if (/(resume|ats|scorer|spacy|sentence transformer|weasyprint)/.test(q)) {
    const p = PROJECTS.find((x) => x.slug === "ai-resume-ats")!;
    return (
      `**${p.name}** is a deployed full-stack ATS analyzer and job-description matcher built with FastAPI, Streamlit, spaCy (en_core_web_md), Sentence Transformers (all-MiniLM-L6-v2), optional Groq LLM parsing, Supabase Auth/PostgreSQL, WeasyPrint PDF reports, and Docker on Railway.\n\n` +
      `It scores resumes across 5 dimensions and computes a hybrid JD match (60% keyword + 40% semantic).\n` +
      `• GitHub: ${p.githubUrl}\n• Live App: ${p.liveDemoUrl}`
    );
  }

  if (/(attend|biometric|face|voice|dlib|resemblyzer|qr)/.test(q)) {
    const p = PROJECTS.find((x) => x.slug === "attendai")!;
    return (
      `**${p.name}** is a live biometric attendance management platform featuring multi-photo face recognition (128-D dlib embeddings + SVM) and bulk voice verification (librosa + Resemblyzer + webrtcvad), separate Teacher/Student portals, QR enrollment links (segno), and Supabase PostgreSQL persistence.\n\n` +
      `• GitHub: ${p.githubUrl}\n• Live Demo: ${p.liveDemoUrl}`
    );
  }

  if (/(gym|coach|mediapipe|pose|workout|fitness)/.test(q)) {
    const p = PROJECTS.find((x) => x.slug === "ai-gym-coach")!;
    return (
      `**${p.name}** is a real-time webcam trainer powered by MediaPipe Pose Landmarker, streamlit-webrtc, OpenCV, Groq LLM voice coaching (with automatic model fallback), gTTS playback, and a multi-user SQLite workout analytics dashboard covering 5 exercises.\n\n` +
      `• GitHub: ${p.githubUrl}\n• Live App: ${p.liveDemoUrl}`
    );
  }

  if (/(style|adain|nst|vgg|flask|pytorch)/.test(q)) {
    const p = PROJECTS.find((x) => x.slug === "ai-nst-project")!;
    return (
      `**${p.name}** uses PyTorch (VGG-19 encoder + trained AdaIN decoder) served via Flask, Gunicorn, and a non-root CPU-only Docker container on Railway. Users can blend arbitrary style strength (alpha 0.0 to 1.0).\n\n` +
      `• GitHub: ${p.githubUrl}\n• Live App: ${p.liveDemoUrl}`
    );
  }

  if (/(weather|agent|open-meteo|langchain)/.test(q)) {
    const p = PROJECTS.find((x) => x.slug === "weather-intelligence-agent")!;
    return (
      `**${p.name}** is a tool-calling LangChain + Groq (openai/gpt-oss-20b) assistant grounded in the Open-Meteo API with 3-attempt retry resilience and a deterministic 60% rain probability threshold covering Pune, Mumbai, Delhi, and Bangalore. It is verified from local source files; a public repository link has not yet been published.`
    );
  }

  if (/(mediflow|hospital|emergency|bike|clickhouse|kafka|spark|grafana)/.test(q)) {
    if (/(bike|clickhouse|kafka|spark|grafana|warehouse)/.test(q)) {
      return (
        `**Bike-Sharing Data Warehouse & Predictive Analytics** explores Citi Bike trip analytics using ClickHouse, Apache Kafka, Apache Spark, and Grafana. Its repository and dashboard links are currently marked as pending verification on the portfolio.`
      );
    }
    return (
      `**MediFlow AI Pro** is an open-source repository (github.com/pranavkharad/MediFlow-AI-Pro) exploring multi-agent hospital operations and emergency coordination with Python, Streamlit, SQLite, Pandas, and Plotly. Detailed README documentation and a live demo are pending.`
    );
  }

  if (/(interesting|stand out|unique|best|strongest|why hire)/.test(q)) {
    return (
      `What stands out about Pranav's projects is that they move beyond isolated notebooks into **deployed, end-to-end systems** with real persistence, authentication, and failure handling:\n\n` +
      `• **AI Resume ATS Scorer** splits FastAPI & Streamlit into separate Docker services on Railway with JWT auth and WeasyPrint PDF export.\n` +
      `• **AttendAI** fuses two biometric modalities (face + voice) with QR enrollment and RLS-aware Supabase guards.\n` +
      `• **AI Gym Coach** streams live WebRTC video into MediaPipe Pose with automatic Groq model fallback.\n` +
      `• **Weather Planning Agent** enforces strict tool-grounding and API retries to avoid hallucinated forecasts.`
    );
  }

  if (/(project|built|portfolio|work|app|demo)/.test(q)) {
    return (
      `Pranav has **4 live deployed AI applications** plus additional open-source and prototype projects:\n\n` +
      `1. **AI Resume ATS Scorer** — NLP + Sentence Transformers + FastAPI + Docker (Railway)\n` +
      `2. **AttendAI** — Face & voice biometric attendance + Supabase (Streamlit Cloud)\n` +
      `3. **AI Gym Coach** — MediaPipe pose + Groq voice coaching (Streamlit Cloud)\n` +
      `4. **AI Neural Style Transfer** — PyTorch AdaIN + Flask + Docker (Railway)\n` +
      `5. **MediFlow AI Pro** — Multi-agent hospital coordination (GitHub)\n` +
      `6. **Weather Planning Agent** — LangChain tool-calling agent (local prototype)\n` +
      `7. **SRMS & Bank Management System** — Java OOP/web projects (GitHub)\n\n` +
      `Open the Projects section or any dedicated case study page for architecture diagrams and verified links.`
    );
  }

  if (/(skill|tech|stack|language|framework|database|tool|use)/.test(q)) {
    return (
      `Here is Pranav's verified technology stack organized by category:\n\n` +
      `• **Languages:** Python, SQL, Java, HTML5 & CSS3\n` +
      `• **AI / ML:** PyTorch, scikit-learn, MediaPipe, OpenCV, spaCy, Sentence Transformers, dlib & Resemblyzer\n` +
      `• **Generative AI:** Groq LLM API, LangChain, Agentic AI workflows, Prompt Engineering, gTTS\n` +
      `• **Frameworks:** FastAPI, Streamlit, Flask & Gunicorn, streamlit-webrtc, Jinja2 & WeasyPrint\n` +
      `• **Databases & Cloud:** Supabase, PostgreSQL, SQLite, Docker, Railway, Streamlit Cloud\n` +
      `• **Analytics:** Tableau (UC Davis certified), Pandas, NumPy, PyArrow & Plotly`
    );
  }

  if (/(ai|ml|machine learning|deep learning|nlp|vision|experience|internship|job)/.test(q)) {
    return (
      `Pranav builds practical applied AI/ML projects across NLP (spaCy + Sentence Transformers in AI Resume ATS Scorer), computer vision (MediaPipe Pose in AI Gym Coach, dlib in AttendAI), deep learning (PyTorch AdaIN style transfer), and agentic LLMs (LangChain + Groq tool calling).\n\n` +
      `No paid internships or prior company employment are listed on this portfolio — he is currently a Final-Year B.Tech CSE student actively seeking AI/ML, Python, Data Science, or Software Engineering opportunities.`
    );
  }

  if (/(cert|achieve|award|wepitch|coursera|tableau|hackathon|education|college|university|degree)/.test(q)) {
    return (
      `**Education:** ${PROFILE.education.degree} (${PROFILE.education.stage}), ${PROFILE.education.institution}.\n\n` +
      `**Verified Achievements & Certifications:**\n` +
      `• **WePitch 1.0 — First Runner-Up**\n` +
      `• **Fundamentals of Visualization with Tableau** — University of California, Davis via Coursera (Issued September 26, 2025 · Verify ID: 6BUB8PQ6BPN0)`
    );
  }

  if (/(contact|email|reach|github|linkedin|hire|resume|cv|download)/.test(q)) {
    return (
      `You can reach Pranav through the following verified channels:\n\n` +
      `• **Email:** ${PROFILE.contact.email}\n` +
      `• **GitHub:** ${PROFILE.contact.github}\n` +
      `• **LinkedIn:** ${PROFILE.contact.linkedin ?? "Not yet added to portfolio configuration"}\n` +
      `• **Location:** ${PROFILE.location}\n\n` +
      `You can also visit the **Resume** page (/resume) to view, print, or download his PDF resume, or jump straight to **Recruiter Overview** (/recruiter).`
    );
  }

  return (
    `I can only answer using verified information from Pranav Kharad's portfolio. Try asking about:\n\n` +
    `• What projects has Pranav built?\n` +
    `• What technologies does he use?\n` +
    `• Tell me about his AI/ML experience.\n` +
    `• What certifications and achievements does he have?\n` +
    `• How can I contact him?`
  );
}
