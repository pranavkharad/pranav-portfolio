export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface GitHubProfileData {
  source: "live" | "fallback";
  fetchedAt: string;
  username: string;
  profileUrl: string;
  name: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  repos: GitHubRepoSummary[];
}

export const FALLBACK_GITHUB_DATA: GitHubProfileData = {
  source: "fallback",
  fetchedAt: "2026-12-23",
  username: "pranavkharad",
  profileUrl: "https://github.com/pranavkharad",
  name: "Pranav Kharad",
  bio: "Final Year CSE Student | Python, AI & Full-Stack Developer | Building practical AI systems like AttendAI & MediFlow-AI-Pro",
  publicRepos: 10,
  followers: 1,
  following: 1,
  repos: [
    {
      id: 1,
      name: "ai-resume-ats",
      description:
        "AI Resume ATS Scorer built with FastAPI, Streamlit, spaCy, Sentence Transformers, Supabase, and Groq — by Pranav Kharad",
      htmlUrl: "https://github.com/pranavkharad/ai-resume-ats",
      homepage: "https://frontend-production-be2a2395.up.railway.app",
      language: "Python",
      topics: ["fastapi", "streamlit", "spacy", "nlp", "supabase", "docker"],
      stars: 0,
      forks: 0,
      updatedAt: "2026-12-23",
    },
    {
      id: 2,
      name: "AttendAI",
      description:
        "AI-powered attendance management system using face and voice recognition.",
      htmlUrl: "https://github.com/pranavkharad/AttendAI",
      homepage: "https://attendai-pranav-kharad.streamlit.app",
      language: "Python",
      topics: ["ai", "computer-vision", "face-recognition", "voice-recognition", "streamlit", "supabase"],
      stars: 1,
      forks: 0,
      updatedAt: "2026-12-22",
    },
    {
      id: 3,
      name: "ai-gym-coach",
      description:
        "Real-time AI Gym Coach with MediaPipe pose detection, Groq voice coaching, dark-theme UI, and workout analytics dashboard",
      htmlUrl: "https://github.com/pranavkharad/ai-gym-coach",
      homepage: "https://ai-gym-coach-pranavkharad.streamlit.app/",
      language: "Python",
      topics: ["ai", "computer-vision", "mediapipe", "opencv", "groq", "streamlit"],
      stars: 1,
      forks: 0,
      updatedAt: "2026-12-23",
    },
    {
      id: 4,
      name: "ai-nst-project",
      description:
        "AI Neural Style Transfer (AdaIN) web app built with Python, PyTorch, and Flask",
      htmlUrl: "https://github.com/pranavkharad/ai-nst-project",
      homepage: "https://ai-nst-web-production.up.railway.app",
      language: "Python",
      topics: ["pytorch", "flask", "neural-style-transfer", "docker"],
      stars: 1,
      forks: 0,
      updatedAt: "2026-12-22",
    },
    {
      id: 5,
      name: "MediFlow-AI-Pro",
      description:
        "AI-powered Multi-Agent Hospital Operations and Emergency Coordination System",
      htmlUrl: "https://github.com/pranavkharad/MediFlow-AI-Pro",
      homepage: null,
      language: "Python",
      topics: ["ai", "healthcare", "multi-agent"],
      stars: 0,
      forks: 0,
      updatedAt: "2026-11-26",
    },
    {
      id: 6,
      name: "Student-Registration-Academic-Management-System-",
      description:
        "Student Registration Management System (SRMS) is a web-based application that helps manage student registrations, courses, examinations, results, and feedback through a centralized and user-friendly platform",
      htmlUrl:
        "https://github.com/pranavkharad/Student-Registration-Academic-Management-System-",
      homepage: null,
      language: "Java",
      topics: ["java", "student-management", "web-application"],
      stars: 0,
      forks: 0,
      updatedAt: "2026-06-14",
    },
    {
      id: 7,
      name: "Bank_Management_System",
      description: "Java-based Bank Management System.",
      htmlUrl: "https://github.com/pranavkharad/Bank_Management_System",
      homepage: null,
      language: "Java",
      topics: ["banking-system", "java", "oop"],
      stars: 0,
      forks: 0,
      updatedAt: "2026-06-14",
    },
  ],
};

interface RawGitHubUser {
  login: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

const EXCLUDED_REPOS = new Set(["pranavkharad", "delta-demo", "project2", "pranav-portfolio"]);

export async function fetchGitHubProfile(): Promise<GitHubProfileData> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "pranav-kharad-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/pranavkharad", {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        "https://api.github.com/users/pranavkharad/repos?per_page=100&sort=updated",
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_GITHUB_DATA;
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    const repos: GitHubRepoSummary[] = rawRepos
      .filter((r) => !r.fork && !EXCLUDED_REPOS.has(r.name))
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        homepage: r.homepage && r.homepage.trim().length > 0 ? r.homepage : null,
        language: r.language,
        topics: Array.isArray(r.topics) ? r.topics : [],
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        updatedAt: (r.pushed_at || "").slice(0, 10),
      }))
      .sort((a, b) => b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt));

    if (repos.length === 0) {
      return FALLBACK_GITHUB_DATA;
    }

    return {
      source: "live",
      fetchedAt: new Date().toISOString().slice(0, 10),
      username: user.login || "pranavkharad",
      profileUrl: user.html_url || "https://github.com/pranavkharad",
      name: user.name || "Pranav Kharad",
      bio: user.bio,
      publicRepos: user.public_repos ?? repos.length,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      repos,
    };
  } catch {
    return FALLBACK_GITHUB_DATA;
  }
}
