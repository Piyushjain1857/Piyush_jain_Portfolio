import fallbackRepos from "./githubReposSnapshot.js";

export const GITHUB_USERNAME = "Piyushjain1857";
export const GITHUB_REPOS_URL = `https://github.com/${GITHUB_USERNAME}?tab=repositories`;
const CACHE_KEY = "githubReposCacheV1";
const CACHE_TTL_MS = 15 * 60 * 1000;

export const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Shell: "#89e051",
  Vue: "#41b883",
  Dart: "#00B4AB",
  R: "#198CE7",
};

export function getLangColor(lang) {
  return LANG_COLORS[lang] || "#8b949e";
}

const TECH_DOCS = {
  Python: "https://www.python.org/",
  JavaScript: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  TypeScript: "https://www.typescriptlang.org/",
  HTML: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  HTML5: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  CSS: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  CSS3: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  C: "https://en.cppreference.com/w/c",
  "C++": "https://isocpp.org/",
  React: "https://react.dev/",
  "React 18": "https://react.dev/",
  "React Router": "https://reactrouter.com/",
  Vite: "https://vitejs.dev/",
  "Node.js": "https://nodejs.org/",
  Express: "https://expressjs.com/",
  FastAPI: "https://fastapi.tiangolo.com/",
  Flask: "https://flask.palletsprojects.com/",
  PostgreSQL: "https://www.postgresql.org/",
  "Prisma ORM": "https://www.prisma.io/",
  SQLAlchemy: "https://www.sqlalchemy.org/",
  SQLite: "https://www.sqlite.org/",
  "Google Gemini": "https://ai.google.dev/",
  Streamlit: "https://streamlit.io/",
  Docker: "https://www.docker.com/",
  "Socket.IO": "https://socket.io/",
  "Grafana k6": "https://k6.io/",
  JWT: "https://jwt.io/",
  "Arduino Uno": "https://docs.arduino.cc/hardware/uno-rev3/",
  "REST APIs": "https://restfulapi.net/",
  "Framer Motion": "https://motion.dev/",
  Recharts: "https://recharts.org/",
};

export function getTechUrl(name) {
  return (
    TECH_DOCS[name] ||
    `https://github.com/topics/${encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-"))}`
  );
}

export function buildFallbackImageSvg(title) {
  const safeTitle = (title || "Project").replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="338" viewBox="0 0 600 338">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#090d16"/>
                <stop offset="100%" stop-color="#1e1b4b"/>
            </linearGradient>
        </defs>
        <rect width="600" height="338" fill="url(#g)"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#e2e8f0" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="600">${safeTitle}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const PROJECT_SECTIONS = [
  {
    id: "top",
    label: "Top Projects",
    icon: "⭐",
    subtitle:
      "Top 5 ranked flagship applications across full-stack engineering and AI",
  },
  {
    id: "fullstack",
    label: "Full-Stack Projects",
    icon: "🧱",
    subtitle:
      "End-to-end production web systems, APIs, and intelligent monitoring platforms",
  },
  {
    id: "react",
    label: "React Frontend Projects",
    icon: "⚛️",
    subtitle:
      "Interactive React & TypeScript interfaces backed by live deployments",
  },
  {
    id: "games",
    label: "Games",
    icon: "🎮",
    subtitle:
      "Browser arcade games, reflex mechanics, and interactive game loops",
  },
  {
    id: "aiml",
    label: "AI, ML & Generative AI",
    icon: "🤖",
    subtitle:
      "Gemini workflows, RAG chatbots, computer vision, and diagnostics tooling",
  },
  {
    id: "html",
    label: "HTML, CSS & JavaScript Projects",
    icon: "🎨",
    subtitle: "Responsive landing pages and interactive multi-section websites",
  },
  {
    id: "simple",
    label: "Simple Projects",
    icon: "⚡",
    subtitle:
      "Focused utility apps, productivity tools, AI studio, and hardware builds",
  },
];

function mkTech(names) {
  return names.map((name) => ({ name, url: getTechUrl(name) }));
}

export const CURATED_PROJECTS = [
  // ─── 1. TOP PROJECTS (1-5) ───
  {
    section: "top",
    rank: 1,
    repoName: "AgroAi-frontend",
    category: "Top Project · #1",
    title: "AgroAi",
    desc: "Smart agriculture platform helping farmers with crop disease diagnostics, yield forecasts, and bilingual climate guidance.",
    tech: mkTech(["React", "FastAPI", "Python"]),
    img: "/assets/agro_ai.png",
    github: "https://github.com/Piyushjain1857/AgroAi-frontend",
    demo: "#",
    hideLive: true,
  },
  {
    section: "top",
    rank: 2,
    repoName: "Cloud-Based-Online-Quiz-System",
    category: "Top Project · #2",
    title: "Curio",
    desc: "Cloud-based adaptive online quiz platform integrating multi-model AI pathways with automated assessment and analytics.",
    tech: mkTech(["React", "Flask", "SQLAlchemy"]),
    img: "/assets/curio_ai.png",
    github: "https://github.com/Piyushjain1857/Cloud-Based-Online-Quiz-System",
    demo: "#",
  },
  {
    section: "top",
    rank: 3,
    repoName: "hostel-leave-management-system-frontend",
    category: "Top Project · #3",
    title: "Hostel Leave Management system",
    desc: "Multi-portal campus leave and digital outpass platform for students, wardens, and admins with approval tracking.",
    tech: mkTech(["React", "Node.js", "PostgreSQL"]),
    img: "/assets/hostel_leave_app.png",
    github:
      "https://github.com/Piyushjain1857/hostel-leave-management-system-frontend",
    demo: "https://hostel-leave-management-system.vercel.app",
  },
  {
    section: "top",
    rank: 4,
    repoName: "PJ-Social--Social-Media-Verification-Portal",
    category: "Top Project · #4",
    title: "PJ-Social",
    desc: "Full-stack portal built to verify creator campaign deliverables and social engagement metrics across platforms.",
    tech: mkTech(["React", "Node.js", "Express", "REST APIs"]),
    img: "/assets/pj_social.png",
    github:
      "https://github.com/Piyushjain1857/PJ-Social--Social-Media-Verification-Portal",
    demo: "#",
  },
  {
    section: "top",
    rank: 5,
    repoName: "PJ-Study",
    category: "Top Project · #5",
    title: "PJ-Study",
    desc: "Production-ready academic resource & study PWA with offline caching, Google Drive OAuth 2.0 proxy, and 420+ tests.",
    tech: mkTech(["React 18", "Express", "PostgreSQL", "Prisma ORM"]),
    img: "/assets/pj_study.png",
    github: "https://github.com/Piyushjain1857/PJ-Study",
    demo: "https://pj-study.onrender.com",
  },

  // ─── 2. FULL-STACK PROJECTS (1-5) ───
  {
    section: "fullstack",
    rank: 1,
    repoName: "InfraWatch",
    category: "Full-Stack · #1",
    title: "InfraWatch",
    desc: "Smart City Infrastructure Intelligence platform combining multimodal Gemini photo analysis, PostGIS spatial checks, and live Socket.IO.",
    tech: mkTech(["React", "Node.js", "PostgreSQL", "Google Gemini"]),
    img: "/assets/infrawatch_ai.png",
    github: "https://github.com/Piyushjain1857/InfraWatch",
    demo: "#",
  },
  {
    section: "fullstack",
    rank: 2,
    repoName: "SmartEval-Ai-Project",
    category: "Full-Stack · #2",
    title: "SmartEval-Ai-Project",
    desc: "AI-assisted crop diagnostics and smart agricultural evaluation platform built for PS7 by Team VisionX.",
    tech: mkTech(["React", "FastAPI", "Python"]),
    img: "/assets/smarteval_ai.png",
    github: "https://github.com/Piyushjain1857/SmartEval-Ai-Project",
    demo: "#",
  },
  {
    section: "fullstack",
    rank: 3,
    repoName: "CV-Analyser",
    category: "Full-Stack · #3",
    title: "CV-Analyser",
    desc: "AI career intelligence and ATS resume simulator with XYZ bullet rewrites, skill-gap roadmaps, and STAR interview prep.",
    tech: mkTech(["React 18", "Node.js", "PostgreSQL", "Prisma ORM"]),
    img: "/assets/cv_insight_ai.png",
    github: "https://github.com/Piyushjain1857/CV-Analyser",
    demo: "#",
  },
  {
    section: "fullstack",
    rank: 4,
    repoName: "LogPilot-AI",
    category: "Full-Stack · #4",
    title: "LogPilot-AI",
    desc: "Autonomous AIOps & SRE platform pairing Isolation Forest anomaly detection, Drain3 log clustering, and Gemini diagnosis.",
    tech: mkTech(["Python", "FastAPI", "React 18", "Docker"]),
    img: "/assets/logpilot_ai.png",
    github: "https://github.com/Piyushjain1857/LogPilot-AI",
    demo: "#",
  },
  {
    section: "fullstack",
    rank: 5,
    repoName: "Smart-Infrastructure-Monitoring",
    category: "Full-Stack · #5",
    title: "Smart-Infrastructure-Monitoring",
    desc: "Civic infrastructure issue reporting portal featuring React 18, Express, JWT authentication, and JSON persistence.",
    tech: mkTech(["React 18", "Vite", "Node.js", "Express", "JWT"]),
    img: "/assets/smart_infrastructure.png",
    github: "https://github.com/Piyushjain1857/Smart-Infrastructure-Monitoring",
    demo: "#",
  },

  // ─── 3. REACT FRONTEND PROJECTS (1-5) ───
  {
    section: "react",
    rank: 1,
    repoName: "Maison-Doree",
    category: "React Frontend · #1",
    title: "Maison-Doree",
    desc: "Luxury fine-jewelry and editorial showcase experience featuring interactive 3D ring customization and rich ambient layout.",
    tech: mkTech(["React", "Vite", "CSS3"]),
    img: "/assets/maison_doree_app.png",
    github: "https://github.com/Piyushjain1857/Maison-Doree",
    demo: "https://maison-doree-jewellery.vercel.app",
  },
  {
    section: "react",
    rank: 2,
    repoName: "Streamhub",
    category: "React Frontend · #2",
    title: "Streamhub",
    desc: "Netflix-inspired video streaming discovery interface with trending carousels, genre filtering, and cinematic previews.",
    tech: mkTech(["React", "Vite", "TMDB API"]),
    img: "/assets/streamhub_app.png",
    github: "https://github.com/Piyushjain1857/Streamhub",
    demo: "https://streamhub-dusky.vercel.app",
  },
  {
    section: "react",
    rank: 3,
    repoName: "Healthcare-Appointment-system",
    category: "React Frontend · #3",
    title: "Healthcare-Appointment-system",
    desc: "MediCare+ healthcare appointment UI offering doctor discovery, slot availability, and patient metrics tracking.",
    tech: mkTech(["React", "Vite", "CSS3"]),
    img: "/assets/healthcare_app.png",
    github: "https://github.com/Piyushjain1857/Healthcare-Appointment-system",
    demo: "https://healthcare-appointment-system-sigma.vercel.app",
  },
  {
    section: "react",
    rank: 4,
    repoName: "Travel",
    category: "React Frontend · #4",
    title: "Travel",
    desc: "Interactive travel itinerary planner and trip budget visualizer built with React, Vite, Framer Motion, and Recharts.",
    tech: mkTech(["React", "Vite", "Framer Motion", "Recharts"]),
    img: "/assets/travel_app.png",
    github: "https://github.com/Piyushjain1857/Travel",
    demo: "https://travel-one-beryl.vercel.app",
  },
  {
    section: "react",
    rank: 5,
    repoName: "FORTUNA",
    category: "React Frontend · #5",
    title: "FORTUNA",
    desc: "Personal wealth manager and expense tracker featuring high-contrast card telemetry and local persistence.",
    tech: mkTech(["TypeScript", "React", "Vite"]),
    img: "/assets/fortuna_app.png",
    github: "https://github.com/Piyushjain1857/FORTUNA",
    demo: "https://fortuna-xi-nine.vercel.app",
  },

  // ─── 4. GAMES (1-5) ───
  {
    section: "games",
    rank: 1,
    repoName: "Tic_Tac_Toe-Game",
    category: "Games · #1",
    title: "Tic_Tac_Toe-Game",
    desc: "Two-player browser Tic Tac Toe game with neon UI, win detection, score counters, and animated winner overlay.",
    tech: mkTech(["HTML5", "CSS3", "JavaScript"]),
    img: "/assets/tictactoe_game.png",
    github: "https://github.com/Piyushjain1857/Tic_Tac_Toe-Game",
    demo: "https://piyushjain1857.github.io/Tic_Tac_Toe-Game/",
  },
  {
    section: "games",
    rank: 2,
    repoName: "Chicken_Roads",
    category: "Games · #2",
    title: "Chicken_Roads",
    desc: "Horizontal arcade crossing game with procedural Web Audio sound effects, multipliers, and smooth collision loops.",
    tech: mkTech(["JavaScript", "HTML5 Canvas", "CSS3"]),
    img: "/assets/chicken_roads.png",
    github: "https://github.com/Piyushjain1857/Chicken_Roads",
    demo: "#",
  },
  {
    section: "games",
    rank: 3,
    repoName: "Limbo",
    category: "Games · #3",
    title: "Limbo",
    desc: "Fast-paced browser reflex arcade game with moving obstacles, keyboard dodge controls, lives counter, and score tracking.",
    tech: mkTech(["HTML5", "CSS3", "JavaScript"]),
    img: "/assets/limbo_game.png",
    github: "https://github.com/Piyushjain1857/Limbo",
    demo: "https://piyushjain1857.github.io/Limbo/",
  },
  {
    section: "games",
    rank: 4,
    repoName: "Mines",
    category: "Games · #4",
    title: "Mines",
    desc: "Strategic grid-based Mines game built with vanilla HTML5, CSS3, and JavaScript for crisp browser gameplay.",
    tech: mkTech(["HTML5", "CSS3", "JavaScript"]),
    img: "/assets/mines_game.png",
    github: "https://github.com/Piyushjain1857/Mines",
    demo: "https://piyushjain1857.github.io/Mines/",
  },
  {
    section: "games",
    rank: 5,
    repoName: "Rock_Paper_Scisers",
    category: "Games · #5",
    title: "Rock_Paper_Scisers",
    desc: "Cyberpunk Rock Paper Scissors browser game featuring glowing choice controls and a live player-vs-CPU scoreboard.",
    tech: mkTech(["HTML5", "CSS3", "JavaScript"]),
    img: "/assets/rock_paper_scissors.png",
    github: "https://github.com/Piyushjain1857/Rock_Paper_Scisers",
    demo: "https://piyushjain1857.github.io/Rock_Paper_Scisers/",
  },

  // ─── 5. AI, ML & GENERATIVE AI (1-5) ───
  {
    section: "aiml",
    rank: 1,
    repoName: "PDF Analyser",
    category: "AI & GenAI · #1",
    title: "PDF Analyser",
    desc: "Retrieval-Augmented Generation (RAG) PDF analyzer built with Python and Google Generative AI for document Q&A.",
    tech: mkTech(["Python", "Google Gemini"]),
    img: "/assets/pdf_rag_ai.png",
    github:
      "https://github.com/Piyushjain1857/GenAI-Programme-to-make-pdf-analyser",
    demo: "#",
  },
  {
    section: "aiml",
    rank: 2,
    repoName: "TextToSqlByGenAI",
    category: "AI & GenAI · #2",
    title: "TextToSqlByGenAI",
    desc: "Natural-language to SQL query translator powered by Google Gemini, executing generated queries live on SQLite.",
    tech: mkTech(["Python", "Google Gemini", "SQLite", "Streamlit"]),
    img: "/assets/text_to_sql.png",
    github: "https://github.com/Piyushjain1857/TextToSqlByGenAI",
    demo: "#",
  },
  {
    section: "aiml",
    rank: 3,
    repoName: "Youtube-Video-Transcribe-Summarizer",
    category: "AI & GenAI · #3",
    title: "Youtube-Video-Transcribe-Summarizer",
    desc: "Automated video summarization pipeline extracting transcripts and structuring timestamps and executive takeaways.",
    tech: mkTech(["Python", "Google Gemini", "Streamlit"]),
    img: "/assets/yt_summarizer.png",
    github:
      "https://github.com/Piyushjain1857/Youtube-Video-Transcribe-Summarizer",
    demo: "#",
  },
  {
    section: "aiml",
    rank: 4,
    repoName: "PJ-LoadLab",
    category: "Telemetry & Load · #4",
    title: "PJ-LoadLab",
    desc: "Website stress testing, breakpoint detection, and live Server-Sent Events telemetry dashboard powered by Grafana k6.",
    tech: mkTech(["JavaScript", "Node.js", "Express", "Grafana k6"]),
    img: "/assets/pj_loadlab.png",
    github: "https://github.com/Piyushjain1857/PJ-LoadLab",
    demo: "#",
  },
  {
    section: "aiml",
    rank: 5,
    repoName: "AI-Virtual-Mouse",
    category: "AI & Vision · #5",
    title: "AI-Virtual-Mouse",
    desc: "Contactless hand-tracking virtual mouse with pinch-click and scroll gestures paired with a React + Vite HUD panel.",
    tech: mkTech(["Python", "React 18", "Vite"]),
    img: "/assets/ai_virtual_mouse.png",
    github: "https://github.com/Piyushjain1857/AI-Virtual-Mouse",
    demo: "#",
  },

  // ─── 6. HTML, CSS & JAVASCRIPT PROJECTS (1-5) ───
  {
    section: "html",
    rank: 1,
    repoName: "Health-Center",
    category: "HTML / CSS / JS · #1",
    title: "Health-Center",
    desc: "Medical clinic and specialist directory site featuring cardiology, dentistry, and orthopedics with appointment booking.",
    tech: mkTech(["HTML", "CSS", "JavaScript"]),
    img: "/assets/health_center.png",
    github: "https://github.com/Piyushjain1857/Health-Center",
    demo: "https://piyushjain1857.github.io/Health-Center/",
  },
  {
    section: "html",
    rank: 2,
    repoName: "Restorent-Project",
    category: "HTML / CSS / JS · #2",
    title: "Restorent-Project",
    desc: "Responsive restaurant showcase with curated menu categories, reservation workflow, and multi-section layout.",
    tech: mkTech(["HTML", "CSS", "JavaScript"]),
    img: "/assets/restaurant_project.png",
    github: "https://github.com/Piyushjain1857/Restorent-Project",
    demo: "https://piyushjain1857.github.io/Restorent-Project/",
  },
  {
    section: "html",
    rank: 3,
    repoName: "Inner-Peace-Project",
    category: "HTML / CSS / JS · #3",
    title: "Inner-Peace-Project",
    desc: "Mindfulness and wellness web experience presenting guided meditation resources, yoga practices, and calm visuals.",
    tech: mkTech(["HTML", "CSS", "JavaScript"]),
    img: "/assets/inner_peace.png",
    github: "https://github.com/Piyushjain1857/Inner-Peace-Project",
    demo: "https://piyushjain1857.github.io/Inner-Peace-Project/",
  },
  {
    section: "html",
    rank: 4,
    repoName: "The_Bodyline_GYM",
    category: "HTML / CSS / JS · #4",
    title: "The_Bodyline_GYM",
    desc: "Dark-themed gym landing site featuring membership plans, class schedules, and trainer spotlights.",
    tech: mkTech(["HTML", "CSS", "JavaScript"]),
    img: "/assets/bodyline_gym.png",
    github: "https://github.com/Piyushjain1857/The_Bodyline_GYM",
    demo: "https://piyushjain1857.github.io/The_Bodyline_GYM/",
  },
  {
    section: "html",
    rank: 5,
    repoName: "CLUBONIX",
    category: "HTML / CSS / JS · #5",
    title: "CLUBONIX",
    desc: "Editorial landing site for Delhi NCR's creator & nightlife community with canvas effects and sleek interactive styling.",
    tech: mkTech(["HTML", "CSS", "JavaScript"]),
    img: "/assets/clubonix_app.png",
    github: "https://github.com/Piyushjain1857/CLUBONIX",
    demo: "https://piyushjain1857.github.io/CLUBONIX/",
  },

  // ─── 7. SIMPLE PROJECTS (1-5) ───
  {
    section: "simple",
    rank: 1,
    repoName: "Qr-Code-generator",
    category: "Simple Project · #1",
    title: "Qr-Code-generator",
    desc: "Lightweight Python CLI utility converting URLs and text inputs into custom downloadable PNG QR codes.",
    tech: mkTech(["Python"]),
    img: "/assets/qr_code_cli.png",
    github: "https://github.com/Piyushjain1857/Qr-Code-generator",
    demo: "#",
  },
  {
    section: "simple",
    rank: 2,
    repoName: "01_password_strength_checker",
    category: "Simple Project · #2",
    title: "password_strength_checker",
    desc: "Security utility evaluating password entropy, length, character variety, and patterns via FastAPI and React.",
    tech: mkTech(["Python", "FastAPI", "React", "Vite"]),
    img: "/assets/password_checker.png",
    github: "https://github.com/Piyushjain1857/01_password_strength_checker",
    demo: "#",
  },
  {
    section: "simple",
    rank: 3,
    repoName: "To-Do-List-App",
    category: "Simple Project · #3",
    title: "To-Do-List-App",
    desc: "TaskFlow PRO desktop task workspace featuring keyboard command palette, chime feedback, and Python REST/CLI sync.",
    tech: mkTech(["JavaScript", "Python", "HTML", "CSS"]),
    img: "/assets/taskflow_pro.png",
    github: "https://github.com/Piyushjain1857/To-Do-List-App",
    demo: "#",
  },
  {
    section: "simple",
    rank: 4,
    repoName: "Photo-Analyser",
    category: "Simple Project · #4",
    title: "Photo-Analyser",
    desc: "Gemini Studio 2.5 Flash — Glassmorphic multimodal AI prompt & image studio backed by a Python Flask REST API.",
    tech: mkTech(["Python", "Flask", "Google Gemini", "CSS3"]),
    img: "/assets/gemini_studio.png",
    github: "https://github.com/Piyushjain1857/Photo-Analyser",
    demo: "#",
  },
  {
    section: "simple",
    rank: 5,
    repoName: "EMG-CONTROLLED-BIONIC-HAND",
    category: "Simple Project · #5",
    title: "EMG-CONTROLLED-BIONIC-HAND",
    desc: "Surface EMG muscle-signal controlled 5-finger bionic hand built with Arduino Uno, MyoWare sensor, and servos.",
    tech: mkTech(["C++", "Arduino Uno"]),
    img: "/assets/emg_bionic_hand.png",
    github: "https://github.com/Piyushjain1857/EMG-CONTROLLED-BIONIC-HAND",
    demo: "#",
  },
];

export function getProjectSection(project) {
  return project.section || "top";
}

export function matchesProjectFilter(project, filterId) {
  if (filterId === "all") return true;
  return getProjectSection(project) === filterId;
}

export function mergeProjectsWithGitHub(repos) {
  const repoByLowerName = new Map();
  for (const r of repos) {
    repoByLowerName.set(r.name.toLowerCase(), r);
  }

  return CURATED_PROJECTS.map((project) => {
    const liveRepo = project.repoName
      ? repoByLowerName.get(project.repoName.toLowerCase())
      : null;

    if (!liveRepo) return project;

    const hostedUrl = project.hideLive
      ? "#"
      : project.demo && project.demo !== "#"
        ? project.demo
        : liveRepo.homepage && liveRepo.homepage.trim()
          ? liveRepo.homepage.trim()
          : "#";

    return {
      ...project,
      stars: liveRepo.stargazers_count || 0,
      forks: liveRepo.forks_count || 0,
      updatedAt: liveRepo.updated_at,
      demo: hostedUrl,
    };
  });
}

export function getInitialGitHubRepos() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.repos) && parsed.repos.length > 0) {
        return {
          repos: parsed.repos,
          source: "cache",
          syncedAt: parsed.timestamp || null,
        };
      }
    }
  } catch {
    // Ignore malformed cache
  }
  return {
    repos: fallbackRepos,
    source: "snapshot",
    syncedAt: null,
  };
}

export async function fetchAllGitHubRepos({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          Array.isArray(parsed.repos) &&
          parsed.repos.length > 0 &&
          Date.now() - (parsed.timestamp || 0) < CACHE_TTL_MS
        ) {
          return {
            repos: parsed.repos,
            source: "cache",
            syncedAt: parsed.timestamp,
          };
        }
      }
    } catch {
      // Ignore malformed cache
    }
  }

  const allRepos = [];
  let page = 1;
  const maxPages = 10;

  while (page <= maxPages) {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&page=${page}`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) {
      throw new Error(`GitHub API returned ${res.status}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    allRepos.push(
      ...batch.map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        language: r.language,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        fork: r.fork,
        html_url: r.html_url,
        homepage: r.homepage,
        updated_at: r.updated_at,
        pushed_at: r.pushed_at,
        topics: Array.isArray(r.topics) ? r.topics : [],
      })),
    );

    if (batch.length < 100) break;
    page += 1;
  }

  const syncedAt = Date.now();
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: syncedAt, repos: allRepos }),
    );
  } catch {
    // Ignore storage quota failure
  }

  return {
    repos: allRepos,
    source: "live",
    syncedAt,
  };
}
