import fallbackRepos from './githubReposSnapshot.js';

export const GITHUB_USERNAME = 'Piyushjain1857';
export const GITHUB_REPOS_URL = `https://github.com/${GITHUB_USERNAME}?tab=repositories`;
const CACHE_KEY = 'githubReposCacheV1';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export const LANG_COLORS = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    C: '#555555',
    'C++': '#f34b7d',
    Go: '#00ADD8',
    Rust: '#dea584',
    Ruby: '#701516',
    PHP: '#4F5D95',
    Swift: '#F05138',
    Kotlin: '#A97BFF',
    Shell: '#89e051',
    Vue: '#41b883',
    Dart: '#00B4AB',
    R: '#198CE7'
};

export function getLangColor(lang) {
    return LANG_COLORS[lang] || '#8b949e';
}

const TECH_DOCS = {
    Python: 'https://www.python.org/',
    JavaScript: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    TypeScript: 'https://www.typescriptlang.org/',
    HTML: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    HTML5: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    CSS: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    CSS3: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    C: 'https://en.cppreference.com/w/c',
    'C++': 'https://isocpp.org/',
    React: 'https://react.dev/',
    'React 18': 'https://react.dev/',
    'React Router': 'https://reactrouter.com/',
    Vite: 'https://vitejs.dev/',
    'Node.js': 'https://nodejs.org/',
    Express: 'https://expressjs.com/',
    FastAPI: 'https://fastapi.tiangolo.com/',
    Flask: 'https://flask.palletsprojects.com/',
    PostgreSQL: 'https://www.postgresql.org/',
    'Prisma ORM': 'https://www.prisma.io/',
    SQLAlchemy: 'https://www.sqlalchemy.org/',
    'Google Gemini': 'https://ai.google.dev/',
    'Scikit-learn': 'https://scikit-learn.org/',
    Docker: 'https://www.docker.com/',
    'Socket.IO': 'https://socket.io/',
    'Grafana k6': 'https://k6.io/',
    JWT: 'https://jwt.io/',
    pytest: 'https://docs.pytest.org/',
    Bash: 'https://www.gnu.org/software/bash/',
    'Arduino Uno': 'https://docs.arduino.cc/hardware/uno-rev3/',
    'REST APIs': 'https://restfulapi.net/'
};

export function getTechUrl(name) {
    return TECH_DOCS[name] || `https://github.com/topics/${encodeURIComponent(name.toLowerCase().replace(/\s+/g, '-'))}`;
}

export function getRepoOpenGraphImage(repoName) {
    return `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repoName}`;
}

export function buildFallbackImageSvg(title) {
    const safeTitle = (title || 'Project').replace(/[<>&"']/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#090d16"/>
                <stop offset="100%" stop-color="#1e1b4b"/>
            </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#g)"/>
        <circle cx="520" cy="70" r="90" fill="#6366f1" fill-opacity="0.16"/>
        <circle cx="90" cy="340" r="110" fill="#9333ea" fill-opacity="0.14"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#e2e8f0" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600">${safeTitle}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const CURATED_PROJECTS = [
    // ─── 1. ORIGINAL PROJECTS (EXACT ORIGINAL ORDER PRESERVED) ───
    {
        repoName: "Cloud-Based-Online-Quiz-System",
        category: "AI / Full-Stack",
        title: "Curio",
        desc: "A premium platform integrating diverse AI models into a unified interface for seamless experimentation and workflow automation.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "OpenAI API", url: "https://platform.openai.com/" }
        ],
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/Cloud-Based-Online-Quiz-System.git",
        demo: "https://cloud-based-online-quiz-system-fron.vercel.app"
    },
    {
        repoName: "AgroAi-frontend",
        category: "Machine Learning",
        title: "Agro AI",
        desc: "Predictive analytics system for farmers, utilizing climate data and deep learning models to forecast crop yields and detect diseases.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "FastAPI", url: "https://fastapi.tiangolo.com/" }
        ],
        img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/AgroAi-frontend.git",
        github_Backend: "https://github.com/Piyushjain1857/AgroAi-backend.git",
        demo: "https://agro-ai-frontend-xi.vercel.app"
    },
    {
        category: "Security",
        title: "Cyber Guardian",
        desc: "Automated threat detection system analyzing network logs in real-time utilizing anomaly detection algorithms.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "ELK Stack", url: "https://www.elastic.co/elastic-stack/" },
            { name: "Docker", url: "https://www.docker.com/" }
        ],
        img: "/assets/cyber_guardian.png",
        github: "https://github.com/Piyushjain1857",
        demo: "#"
    },
    {
        repoName: "Hostel_Leave_Management_system_backend",
        category: "Web App",
        title: "Hostel Leave Management",
        desc: "A full-stack hostel leave management system enabling students to apply for leaves, track approval status, and allowing wardens to manage requests via an admin dashboard.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "PostgreSQL", url: "https://www.postgresql.org/" }
        ],
        img: "/assets/hostel_leave_app.png",
        github: "https://github.com/Piyushjain1857/Hostel_Leave_Management_system_backend",
        demo: "https://hostel-leave-management-system.vercel.app"
    },
    {
        repoName: "Travel",
        category: "React / Vite App",
        title: "Travel App",
        desc: "A premium travel planning platform designed to budget, plan, and organize trips day-by-day. Features interactive itinerary builders, visual expense analytics, and fluid animations.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "Framer Motion", url: "https://www.framer.com/motion/" },
            { name: "Recharts", url: "https://recharts.org/" }
        ],
        img: "/assets/travel_app.png",
        github: "https://github.com/Piyushjain1857/Travel",
        demo: "https://travel-one-beryl.vercel.app"
    },
    {
        repoName: "Streamhub",
        category: "Entertainment / Full-Stack",
        title: "StreamHub",
        desc: "A sleek, Netflix-inspired video streaming platform with dynamic content discovery, trending carousels, genre filtering, and a cinematic UI built for modern audiences.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "TMDB API", url: "https://developer.themoviedb.org/docs" }
        ],
        img: "/assets/streamhub_app.png",
        github: "https://github.com/Piyushjain1857/Streamhub",
        demo: "https://streamhub-dusky.vercel.app"
    },
    {
        repoName: "Healthcare-Appointment-system",
        category: "Healthcare / Full-Stack",
        title: "MediCare+",
        desc: "A premium healthcare appointment booking platform featuring doctor discovery, real-time slot availability, health metrics tracking, and a seamless patient-doctor interface.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" }
        ],
        img: "/assets/healthcare_app.png",
        github: "https://github.com/Piyushjain1857/Healthcare-Appointment-system",
        demo: "https://healthcare-appointment-system-mu.vercel.app"
    },
    {
        repoName: "Maison-Doree",
        category: "UI / React",
        title: "Maison Dorée",
        desc: "An elegant luxury restaurant web experience featuring a curated menu, table reservation system, and an immersive fine-dining aesthetic with rich typography and ambient design.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
        ],
        img: "/assets/maison_doree_app.png",
        github: "https://github.com/Piyushjain1857/Maison-Doree.git",
        demo: "https://maison-doree-jewellery.vercel.app"
    },
    {
        repoName: "The_Bodyline_GYM",
        category: "HTML / CSS / JS",
        title: "The Bodyline GYM",
        desc: "A high-impact gym fitness website with membership plans, workout class schedules, trainer profiles, and a bold dark theme with neon orange accents.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/bodyline_gym.png",
        github: "https://github.com/piyushjain1857/The_Bodyline_GYM",
        demo: "https://piyushjain1857.github.io/The_Bodyline_GYM/"
    },
    {
        repoName: "Health-Center",
        category: "HTML / CSS / JS",
        title: "Health Center",
        desc: "A professional medical website showcasing healthcare services including cardiology, dentistry, and orthopedics, with a doctor directory and online appointment booking.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/health_center.png",
        github: "https://github.com/piyushjain1857/Health-Center",
        demo: "https://piyushjain1857.github.io/Health-Center/"
    },
    {
        repoName: "CLUBONIX",
        category: "HTML / CSS / JS",
        title: "CLUBONIX™",
        desc: "A bespoke landing page for Delhi NCR's exclusive nightlife and creator community. Features custom canvas particle effects, preloader sequence, custom cursor, and a luxury design aesthetic.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/clubonix_app.png",
        github: "https://github.com/Piyushjain1857/CLUBONIX",
        demo: "https://piyushjain1857.github.io/CLUBONIX/"
    },
    {
        repoName: "Inner-Peace-Project",
        category: "HTML / CSS / JS",
        title: "Inner Peace",
        desc: "A serene mindfulness and mental wellness website featuring guided meditation resources, yoga practices, breathing exercises, and a calming lavender and sage green aesthetic.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/inner_peace.png",
        github: "https://github.com/piyushjain1857/Inner-Peace-Project",
        demo: "https://piyushjain1857.github.io/Inner-Peace-Project/"
    },
    {
        repoName: "Restorent-Project",
        category: "HTML / CSS / JS",
        title: "Restaurant Website",
        desc: "A warm and inviting restaurant website with a hero food banner, menu categories, table reservation form, and smooth navigation across Home, About, Work and Service sections.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/restaurant_project.png",
        github: "https://github.com/piyushjain1857/Restorent-Project",
        demo: "https://piyushjain1857.github.io/Restorent-Project/"
    },
    {
        repoName: "Limbo",
        category: "HTML / CSS / JS · Game",
        title: "Limbo Reflex Game",
        desc: "A fast-paced browser reflex game where players dodge a moving bar using keyboard controls. Features score tracking, lives system, and a neon retro arcade aesthetic.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/limbo_game.png",
        github: "https://github.com/piyushjain1857/Limbo",
        demo: "https://piyushjain1857.github.io/Limbo/"
    },
    {
        repoName: "Tic_Tac_Toe-Game",
        category: "HTML / CSS / JS · Game",
        title: "Tic Tac Toe",
        desc: "A stylish two-player Tic Tac Toe game with a glowing neon UI, win detection, score tracking per player, and a satisfying animated winner announcement overlay.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/tictactoe_game.png",
        github: "https://github.com/piyushjain1857/Tic_Tac_Toe-Game",
        demo: "https://piyushjain1857.github.io/Tic_Tac_Toe-Game/"
    },
    {
        repoName: "Rock_Paper_Scisers",
        category: "HTML / CSS / JS · Game",
        title: "Rock Paper Scissors",
        desc: "A neon cyberpunk edition of Rock Paper Scissors where players battle the computer. Features glowing choice buttons, animated WIN/LOSE/DRAW results, and a live scoreboard.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "/assets/rock_paper_scissors.png",
        github: "https://github.com/piyushjain1857/Rock_Paper_Scisers",
        demo: "https://piyushjain1857.github.io/Rock_Paper_Scisers/"
    },
    {
        repoName: "Mines",
        category: "HTML / CSS / JS · Game",
        title: "Mines",
        desc: "A strategic browser-based logic game where players must uncover safe tiles while avoiding hidden mines. Built with vanilla web technologies for a smooth interactive experience.",
        tech: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/Mines",
        demo: "https://piyushjain1857.github.io/Mines/"
    },

    // ─── 2. ADDITIONAL GAMES & FEATURED PROJECTS ───
    {
        repoName: "Chicken_Roads",
        category: "HTML / CSS / JS · Game",
        title: "Chicken Roads Arcade",
        desc: "Casino-style horizontal arcade crossing game featuring procedural sound effects, dynamic risk multipliers, and smooth collision loops.",
        tech: [
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { name: "HTML5 Canvas", url: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
        ],
        img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/Chicken_Roads",
        demo: "https://piyushjain1857.github.io/Chicken_Roads/"
    },
    {
        repoName: "superpower_ar_engine",
        category: "Games & AR",
        title: "Superpower AR Engine",
        desc: "Cinematic 3D superhero simulator built for 60 FPS gesture-triggered energy blasts, particle FX, and superhero powers.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "Pygame", url: "https://www.pygame.org/" }
        ],
        img: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/superpower_ar_engine",
        demo: "https://github.com/Piyushjain1857/superpower_ar_engine"
    },
    {
        repoName: "AI-Virtual-Mouse",
        category: "Games & AR",
        title: "AI Virtual Mouse & HUD",
        desc: "Contactless computer control system leveraging hand landmark tracking for pinch clicks, drags, and scrolling paired with a futuristic React HUD control panel.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "React 18", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" }
        ],
        img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/AI-Virtual-Mouse",
        demo: "https://github.com/Piyushjain1857/AI-Virtual-Mouse"
    },
    {
        repoName: "FORTUNA",
        category: "Full-Stack & Web",
        title: "FORTUNA Wealth Manager",
        desc: "A Gojek-inspired high-fidelity personal wealth manager and expense tracker featuring a bold Neo-Brutalist UI and zero-server local storage data management.",
        tech: [
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { name: "React", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "CSS Modules", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
        ],
        img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/FORTUNA",
        demo: "https://fortuna-xi-nine.vercel.app"
    },
    {
        repoName: "uniflow-x",
        category: "Full-Stack & Web",
        title: "UniFlow X",
        desc: "AI-powered Digital Operating System for Universities connecting Students, Faculty, Club Administrators, and University Administrators across a single ecosystem.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "Express", url: "https://expressjs.com/" },
            { name: "TailwindCSS", url: "https://tailwindcss.com/" }
        ],
        img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/uniflow-x",
        demo: "https://github.com/Piyushjain1857/uniflow-x"
    },
    {
        repoName: "PJ-Social--Social-Media-Verification-Portal",
        category: "Full-Stack & Web",
        title: "PJ Social Verification Portal",
        desc: "Enterprise-grade full-stack portal engineered to verify creator campaign deliverables and engagements across Instagram, LinkedIn, and Facebook.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "REST APIs", url: "https://restfulapi.net/" },
            { name: "Express", url: "https://expressjs.com/" }
        ],
        img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/PJ-Social--Social-Media-Verification-Portal",
        demo: "https://github.com/Piyushjain1857/PJ-Social--Social-Media-Verification-Portal"
    },
    {
        repoName: "TextToSqlByGenAI",
        category: "AI & GenAI",
        title: "Text to SQL with Gemini",
        desc: "Intelligent database querying application converting natural language questions into optimized SQL queries and executing them dynamically on SQLite via Streamlit.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "Google Gemini", url: "https://ai.google.dev/" },
            { name: "SQLite", url: "https://www.sqlite.org/" },
            { name: "Streamlit", url: "https://streamlit.io/" }
        ],
        img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/TextToSqlByGenAI",
        demo: "https://github.com/Piyushjain1857/TextToSqlByGenAI"
    },
    {
        repoName: "GenAI-Programme-to-make-pdf-analyser",
        category: "AI & GenAI",
        title: "PDF Intelligence & RAG Chatbot",
        desc: "Retrieval-Augmented Generation (RAG) system utilizing Gemini and Google Generative AI to chat with and analyze complex multi-page PDF documents.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "Google GenAI", url: "https://ai.google.dev/" }
        ],
        img: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/GenAI-Programme-to-make-pdf-analyser",
        demo: "https://github.com/Piyushjain1857/GenAI-Programme-to-make-pdf-analyser"
    },
    {
        repoName: "Youtube-Video-Transcribe-Summarizer_main",
        category: "AI & GenAI",
        title: "YouTube Transcriber & Summarizer",
        desc: "Automated video pipeline extracting speech transcripts via YouTube API and structuring them into timestamps, key insights, and bulleted executive summaries.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "Gemini AI", url: "https://ai.google.dev/" },
            { name: "YouTube API", url: "https://developers.google.com/youtube" },
            { name: "Streamlit", url: "https://streamlit.io/" }
        ],
        img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/Youtube-Video-Transcribe-Summarizer_main",
        demo: "https://github.com/Piyushjain1857/Youtube-Video-Transcribe-Summarizer_main"
    },
    {
        repoName: "Fresher-Party-Passes-generator",
        category: "React / Vite App",
        title: "Party Pass Generator 🎉",
        desc: "A modern React web app built with Vite for generating dynamic party passes. Users input their details and instantly download tickets with personalized QR codes.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "QR Engine", url: "https://developer.mozilla.org/en-US/docs/Web/API" }
        ],
        img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
        github: "https://github.com/Piyushjain1857/Fresher-Party-Passes-generator",
        demo: "https://fresherpartypassesgenerator.vercel.app"
    },

    // ─── 3. LATEST & FETCHED GITHUB REPOSITORY PROJECTS ───
    {
        repoName: "LogPilot-AI",
        category: "AI & GenAI · Systems",
        title: "LogPilot AI",
        desc: "Autonomous AIOps & SRE troubleshooting platform that detects log anomalies (Isolation Forest, Z-Score, EWMA), clusters templates via Drain3, diagnoses root causes with Gemini 2.5, and executes HITL remediation playbooks (226+ tests).",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "FastAPI", url: "https://fastapi.tiangolo.com/" },
            { name: "React 18", url: "https://react.dev/" },
            { name: "Google Gemini", url: "https://ai.google.dev/" },
            { name: "Docker", url: "https://www.docker.com/" }
        ],
        img: "/assets/logpilot_ai.png",
        github: "https://github.com/Piyushjain1857/LogPilot-AI",
        demo: "#"
    },
    {
        repoName: "InfraWatch",
        category: "AI & GenAI · Full-Stack",
        title: "InfraWatch AI",
        desc: "Enterprise Smart City Infrastructure Intelligence platform combining multimodal Gemini photo damage analysis, PostGIS spatial duplicate detection, 0–100 priority scoring, 12-stage lifecycle governance, field dispatch, and live Socket.IO dashboards.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "Express", url: "https://expressjs.com/" },
            { name: "PostgreSQL", url: "https://www.postgresql.org/" },
            { name: "Google Gemini", url: "https://ai.google.dev/" }
        ],
        img: "/assets/infrawatch_ai.png",
        github: "https://github.com/Piyushjain1857/InfraWatch",
        demo: "#"
    },
    {
        repoName: "CV-Analyser",
        category: "AI & GenAI · Full-Stack",
        title: "CV Insight AI (ATS SaaS)",
        desc: "Full-stack AI career intelligence platform engineered to simulate ATS engines (Workday, Greenhouse, Lever) with dual-score assessment, Google XYZ bullet rewrites, 30-60-90 day learning roadmaps, STAR interview prep, and vector PDF export.",
        tech: [
            { name: "React 18", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "PostgreSQL", url: "https://www.postgresql.org/" },
            { name: "Prisma ORM", url: "https://www.prisma.io/" },
            { name: "Google Gemini", url: "https://ai.google.dev/" }
        ],
        img: "/assets/cv_insight_ai.png",
        github: "https://github.com/Piyushjain1857/CV-Analyser",
        demo: "#"
    },
    {
        repoName: "PJ-Study",
        category: "Full-Stack & Web",
        title: "PJ Study Platform",
        desc: "Production-ready academic resource discovery & study PWA with offline caching, Google Drive OAuth 2.0 streaming proxy, Swagger API docs, Socket.IO updates, and 420+ automated tests across 29 suites.",
        tech: [
            { name: "React 18", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "Express", url: "https://expressjs.com/" },
            { name: "PostgreSQL", url: "https://www.postgresql.org/" },
            { name: "Prisma ORM", url: "https://www.prisma.io/" }
        ],
        img: "/assets/pj_study.png",
        github: "https://github.com/Piyushjain1857/PJ-Study",
        demo: "https://pj-study.onrender.com"
    },
    {
        repoName: "PJ-LoadLab",
        category: "Systems & DevTools",
        title: "PJ LoadLab",
        desc: "High-performance website load testing, stress testing, breakpoint detection, and timeout diagnostic dashboard built on Node.js + Express, Server-Sent Events (SSE), and Grafana k6.",
        tech: [
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "Express", url: "https://expressjs.com/" },
            { name: "Grafana k6", url: "https://k6.io/" }
        ],
        img: "/assets/pj_loadlab.png",
        github: "https://github.com/Piyushjain1857/PJ-LoadLab",
        demo: "#"
    },
    {
        repoName: "Smart-Infrastructure-Monitoring",
        category: "Full-Stack & Web",
        title: "Smart Infrastructure Monitoring",
        desc: "Civic infrastructure reporting and operations portal built with React 18, Vite, Express, JWT authentication, Multer image uploads, and lightweight JSON store persistence.",
        tech: [
            { name: "React 18", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "Express", url: "https://expressjs.com/" },
            { name: "JWT", url: "https://jwt.io/" }
        ],
        img: "/assets/smart_infrastructure.png",
        github: "https://github.com/Piyushjain1857/Smart-Infrastructure-Monitoring",
        demo: "#"
    },
    {
        repoName: "EMG-CONTROLLED-BIONIC-HAND",
        category: "Hardware & Systems",
        title: "EMG-Controlled Bionic Hand",
        desc: "Muscle-signal controlled five-finger robotic prosthetic hand built with Arduino Uno, MyoWare EMG sensing, EMA filtering, hysteresis thresholding, and 3x MG90S servo motors.",
        tech: [
            { name: "C++", url: "https://isocpp.org/" },
            { name: "Arduino Uno", url: "https://docs.arduino.cc/hardware/uno-rev3/" },
            { name: "MyoWare EMG", url: "https://github.com/Piyushjain1857/EMG-CONTROLLED-BIONIC-HAND" }
        ],
        img: "/assets/emg_bionic_hand.png",
        github: "https://github.com/Piyushjain1857/EMG-CONTROLLED-BIONIC-HAND",
        demo: "#"
    },
    {
        repoName: "GenAI-Basic",
        category: "AI & GenAI",
        title: "Gemini Studio 2.5 Flash",
        desc: "Glassmorphic Web AI Studio powered by Google Gemini 2.5 Flash and a Python Flask REST API with multimodal reasoning, markdown rendering, and code syntax highlighting.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "Flask", url: "https://flask.palletsprojects.com/" },
            { name: "Google Gemini", url: "https://ai.google.dev/" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
        ],
        img: "/assets/gemini_studio.png",
        github: "https://github.com/Piyushjain1857/GenAI-Basic",
        demo: "#"
    },
    {
        repoName: "To-Do-List-App",
        category: "Full-Stack & Web",
        title: "TaskFlow PRO",
        desc: "Full-viewport desktop task workspace featuring a Cmd+K command palette, SVG goal progress ring, Web Audio API chimes, canvas confetti physics, and Python REST + CLI synchronization.",
        tech: [
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { name: "Python", url: "https://www.python.org/" },
            { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
        ],
        img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/To-Do-List-App",
        demo: "#"
    },
    {
        repoName: "01_password_strength_checker",
        category: "Security & Web",
        title: "Password Strength Checker",
        desc: "Cyber security utility evaluating password entropy, length, character variety, and common patterns using a Python FastAPI backend paired with a React + Vite frontend.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "FastAPI", url: "https://fastapi.tiangolo.com/" },
            { name: "React", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" }
        ],
        img: "/assets/password_checker.png",
        github: "https://github.com/Piyushjain1857/01_password_strength_checker",
        demo: "#"
    },
    {
        repoName: "Student-Record-Management-System--C-",
        category: "Systems & Hardware",
        title: "Student Record Manager (C)",
        desc: "Menu-driven CLI student record management system written in C using structs, modular functions, and persistent binary file storage with automatic percentage and grade calculation.",
        tech: [
            { name: "C", url: "https://en.cppreference.com/w/c" },
            { name: "Binary I/O", url: "https://github.com/Piyushjain1857/Student-Record-Management-System--C-" }
        ],
        img: "/assets/student_record_c.png",
        github: "https://github.com/Piyushjain1857/Student-Record-Management-System--C-",
        demo: "#"
    },
    {
        repoName: "Book-Store_express",
        category: "Full-Stack & Web",
        title: "Express Book Store",
        desc: "Full-stack book inventory and catalog web application powered by a Node.js + Express REST API backend and a modular React frontend.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Node.js", url: "https://nodejs.org/" },
            { name: "Express", url: "https://expressjs.com/" }
        ],
        img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/Book-Store_express",
        demo: "#"
    },
    {
        repoName: "FastAPI---React",
        category: "Full-Stack & Web",
        title: "FastAPI + React Finance App",
        desc: "Full-stack user authentication and transaction management platform pairing a FastAPI + SQLAlchemy backend with a multi-route React Router client.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "FastAPI", url: "https://fastapi.tiangolo.com/" },
            { name: "SQLAlchemy", url: "https://www.sqlalchemy.org/" },
            { name: "React", url: "https://react.dev/" }
        ],
        img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/FastAPI---React",
        demo: "#"
    },
    {
        repoName: "Quiz-system",
        category: "Web App",
        title: "Cloud Quiz Portal",
        desc: "Multi-page quiz platform featuring quiz creation, real-time analytics dashboards, notifications, and account workflows built with pure HTML5, CSS3, and JavaScript.",
        tech: [
            { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/Quiz-system",
        demo: "#"
    },
    {
        repoName: "Party",
        category: "HTML / CSS / JS",
        title: "KRMU Freshers Party 2026",
        desc: "Interactive festival landing page for K.R. Mangalam University's Freshers Day Party featuring dark theme styling, schedule highlights, and dynamic event gallery.",
        tech: [
            { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/Party",
        demo: "https://party-beta-ebon.vercel.app"
    },
    {
        repoName: "new-react-blog",
        category: "React / Vite App",
        title: "React Lifestyle Blog",
        desc: "Multi-category React + Vite editorial blog covering Technology, Fitness, Food, Bollywood, and Hollywood with dynamic routing and dark/light theme context.",
        tech: [
            { name: "React", url: "https://react.dev/" },
            { name: "Vite", url: "https://vitejs.dev/" },
            { name: "React Router", url: "https://reactrouter.com/" }
        ],
        img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/new-react-blog",
        demo: "https://new-react-blog.vercel.app"
    },
    {
        repoName: "developer-portfolio",
        category: "HTML / CSS / JS",
        title: "Developer Portfolio & Index",
        desc: "Responsive static portfolio and central repository index built for CSE103 Lab 4 featuring a Track B AI/ML 6-semester learning roadmap and live platform trackers.",
        tech: [
            { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ],
        img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/developer-portfolio",
        demo: "#"
    },
    {
        repoName: "cse103-lab-LAB3",
        category: "Systems & DevTools",
        title: "CSE103 Python CLI & API Suite",
        desc: "Modular Python 3 CLI and REST API interaction suite with automated pytest test suites, Bash utilities, and Git workflow tooling.",
        tech: [
            { name: "Python", url: "https://www.python.org/" },
            { name: "pytest", url: "https://docs.pytest.org/" },
            { name: "Bash", url: "https://www.gnu.org/software/bash/" },
            { name: "REST APIs", url: "https://restfulapi.net/" }
        ],
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/cse103-lab-LAB3",
        demo: "#"
    },
    {
        repoName: "PJ-Travel-Web-dev-capestone-project",
        category: "HTML / CSS / JS",
        title: "PJ Travel Agency",
        desc: "Responsive travel agency showcase built with semantic HTML5 and CSS3 layouts featuring destination packages, pricing cards, and booking sections.",
        tech: [
            { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" }
        ],
        img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/PJ-Travel-Web-dev-capestone-project",
        demo: "#"
    },
    {
        repoName: "Web-Dev--Lab-4",
        category: "HTML / CSS / JS · Game",
        title: "Prompt Quizzer Game",
        desc: "Interactive JavaScript quiz game testing general knowledge and web development concepts across 10 questions with instant score feedback.",
        tech: [
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" }
        ],
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/Web-Dev--Lab-4",
        demo: "#"
    },
    {
        repoName: "Qr-Code-generator",
        category: "Systems & DevTools",
        title: "QR Code Generator CLI",
        desc: "Lightweight Python command-line utility converting URLs or arbitrary text inputs into custom downloadable PNG QR codes.",
        tech: [
            { name: "Python", url: "https://www.python.org/" }
        ],
        img: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=800&q=80",
        github: "https://github.com/Piyushjain1857/Qr-Code-generator",
        demo: "#"
    },
    {
        repoName: "radha-krishna",
        category: "Games & AR",
        title: "Radha Krishna Art Engine",
        desc: "Generative Python artwork engine using contour extraction, curve smoothing, and 60 FPS Turtle Graphics rendering across divine color palettes.",
        tech: [
            { name: "Python", url: "https://www.python.org/" }
        ],
        img: "/assets/radha_krishna_art.png",
        github: "https://github.com/Piyushjain1857/radha-krishna",
        demo: "#"
    }
];

// Companion backend/frontend repos or coursework/sandbox repos already covered or intentionally excluded from auto-adding into Featured Projects
const KNOWN_COMPANION_OR_UTILITY_REPOS = new Set([
    'agroai-backend',
    'cloud-based-online-quiz-system-frontend',
    'cloud-based-online-quiz-system-backend',
    'hostel_leave_management_system',
    'hostel-leave-management-system-frontend',
    'test___hostel_leave_management_system_frontend_render_customised',
    'youtube-video-transcribe-summarizer',
    'photo-analyser',
    'visionx',
    'smarteval-ai-project',
    'test',
    'test_main',
    'test-project-1',
    'piyushjain1857',
    'my-resume',
    'python-assignment-1-b.tech-sec-b',
    'python_assignment-1',
    'python_assignment-2',
    'python_assignment-3',
    'python_assignment-4',
    'python_capestone_assignment',
    'python_lab_experiments_b.tech_sem-1',
    'python-class-2026',
    'pythontutorial',
    'data-structure',
    'practicals-sem-2',
    'front-end-development-assignments',
    'web_development_assignment-3',
    'web-development-assignments-2026',
    'web-development-2026',
    'web-development-revision',
    'web_development',
    'react-assignment-3',
    'interactive-front-end-development',
    'portfolio',
    'piyush_portfolio',
    'piyush_jain_portfolio',
    'web-dev-lab3-portfolio',
    'python-projects',
    'genai'
]);

const REPO_DESCRIPTIONS = {
    'Smart-Infrastructure-Monitoring': 'Civic infrastructure issue reporting & monitoring portal built with React 18, Vite, Express, JWT auth, and JSON storage.',
    'developer-portfolio': 'Responsive static developer portfolio & central repository index built for CSE103 Lab 4 with Track B AI/ML roadmap.',
    'My-Resume': 'B.Tech AI & ML Student | Full-Stack Developer resume repository and career overview.',
    'Student-Record-Management-System--C-': 'Menu-driven C CLI student record manager using structs and persistent binary file storage.',
    'PJ-Study': 'Production-ready academic resource discovery & study PWA with Google Drive OAuth 2.0 proxy, Express ESM, PostgreSQL, and 420+ tests.',
    'CV-Analyser': 'CV Insight AI — Full-stack ATS resume intelligence & STAR interview SaaS powered by Gemini 2.5 Flash, React 18, Express, and Prisma.',
    'PJ-LoadLab': 'Website load testing, stress testing, breakpoint detection, and SSE telemetry dashboard powered by Node.js, Express, and Grafana k6.',
    'EMG-CONTROLLED-BIONIC-HAND': 'Arduino Uno + MyoWare surface EMG muscle-signal controlled robotic prosthetic hand with 3x MG90S servo actuation.',
    'LogPilot-AI': 'Autonomous AIOps & SRE troubleshooting platform combining Isolation Forest, Drain3 log clustering, FastAPI, React 18, and Gemini 2.5.',
    'Web-Dev--Lab-4': 'Prompt Quizzer — Interactive JavaScript console quiz game built for Web Development I.',
    'PJ-Travel-Web-dev-capestone-project': 'Responsive travel agency website crafted with semantic HTML5 and CSS3 layouts.',
    'Web-Dev-Lab3-Portfolio': 'Responsive personal portfolio crafted with pure HTML5 and CSS3 layouts and animations.',
    'InfraWatch': 'InfraWatch AI — Smart City Infrastructure Intelligence platform with multimodal Gemini photo analysis, PostGIS spatial checks, and Socket.IO.',
    'Piyushjain1857': 'GitHub profile README repository showcasing bio, featured projects, tech stack, and developer analytics.',
    'Piyush_jain_Portfolio': 'Personal full-stack developer portfolio built with React 19, Vite, interactive terminal, and Gemini AI chatbot.',
    'Book-Store_express': 'Full-stack Express REST API and React frontend for managing a book store catalog.',
    'Qr-Code-generator': 'Python CLI utility to generate custom downloadable PNG QR codes from URLs or text.',
    '01_password_strength_checker': 'Cyber security password strength & entropy analyzer built with Python FastAPI and React + Vite.',
    'GenAI-Basic': 'Gemini Studio 2.5 Flash — Glassmorphic Web AI Studio built with Python Flask REST API and Google Gemini 2.5 Flash.',
    'Photo-Analyser': 'Multimodal Gemini 2.5 Flash image and prompt studio built with Python Flask.',
    'Fresher-Party-Passes-generator': 'React + Vite app for generating personalized event passes with dynamic QR codes.',
    'Party': 'KRMU Unofficial Freshers Party 2026 event landing page with dark theme and schedule showcase.',
    'To-Do-List-App': 'TaskFlow PRO — 100vh desktop task workspace with Cmd+K palette, Web Audio chimes, confetti physics, and Python REST/CLI sync.',
    'radha-krishna': 'Python generative artwork engine rendering contour-smoothed artwork via Turtle Graphics.',
    'VisionX': 'Digital Doctor for Farmers — Hackathon build for AI-powered crop diagnostics and smart agriculture.',
    'SmartEval-Ai-Project': 'AI-assisted crop diagnostics and smart evaluation platform built by Team VisionX.',
    'Cloud-Based-Online-Quiz-System': 'Curio AI — Cloud-based adaptive online quiz system integrating AI-assisted learning pathways.',
    'Cloud-Based-Online-Quiz-System-Frontend': 'React + Vite frontend for Curio AI cloud-based online quiz system.',
    'Cloud-Based-Online-Quiz-System-Backend': 'Python Flask + SQLAlchemy REST API backend for Curio AI cloud quiz platform.',
    'new-react-blog': 'Multi-category React + Vite editorial blog with React Router and theme context.',
    'AgroAi-backend': 'Python FastAPI backend powering Agro AI crop yield forecasting and disease detection.',
    'AgroAi-frontend': 'React frontend for Agro AI agricultural diagnostics and farmer insights.',
    'FastAPI---React': 'Full-stack user & transaction management app built with Python FastAPI, SQLAlchemy, and React Router.',
    'Inner-Peace-Project': 'Mindfulness and mental wellness web experience featuring guided meditation and yoga resources.',
    'Tic_Tac_Toe-Game': 'Two-player neon Tic Tac Toe browser game with live score tracking and win detection.',
    'Health-Center': 'Medical services and doctor directory website with online appointment booking.',
    'Mines': 'Strategic grid-based Mines logic game built with vanilla HTML5, CSS3, and JavaScript.',
    'Healthcare-Appointment-system': 'MediCare+ healthcare appointment platform with doctor discovery and live slot booking.',
    'Limbo': 'Fast-paced neon reflex arcade game built with HTML5, CSS3, and JavaScript.',
    'Hostel_Leave_Management_system': 'Full-stack campus hostel leave and outpass management system.',
    'Hostel_Leave_Management_system_backend': 'Node.js + Express backend API for the Hostel Leave Management System.',
    'hostel-leave-management-system-frontend': 'State Tech Leaves — React frontend portal for student hostel leave and outpass approvals.',
    'Test___Hostel_Leave_Management_system_frontend_render_customised': 'Customized React frontend deployment for State Tech Leaves portal.',
    'Travel': 'React + Vite travel itinerary planner and expense visualizer with Framer Motion & Recharts.',
    'GenAI-Programme-to-make-pdf-analyser': 'PDF Intelligence & RAG chatbot using Python and Google Generative AI.',
    'Streamhub': 'Netflix-inspired streaming discovery platform built with React, Vite, and TMDB API.',
    'The_Bodyline_GYM': 'Dark-themed gym and fitness landing page with plans, classes, and trainer profiles.',
    'TextToSqlByGenAI': 'Natural language to SQL query generator and executor powered by Google Gemini, SQLite, and Streamlit.',
    'GenAI': 'Collection of Python Generative AI experiments using Gemini, ChromaDB, and Streamlit.',
    'Youtube-Video-Transcribe-Summarizer_main': 'Automated YouTube video transcript extractor and executive summarizer powered by Gemini AI.',
    'Youtube-Video-Transcribe-Summarizer': 'YouTube video transcription and summarization pipeline workspace.',
    'CLUBONIX': 'Luxury nightlife and creator community landing page with custom canvas particles and cursor.',
    'FORTUNA': 'Neo-Brutalist personal wealth manager and expense tracker built with TypeScript, React, and Vite.',
    'Chicken_Roads': 'Horizontal arcade crossing game with procedural Web Audio effects and dynamic multipliers.',
    'Restorent-Project': 'Restaurant website featuring menu categories, food showcase, and table reservation form.',
    'Maison-Doree': 'Luxury fine-dining and jewellery storefront experience built with React, Vite, and CSS3.',
    'Quiz-system': 'Multi-page Cloud Quiz web portal built with HTML5, CSS3, and JavaScript.',
    'uniflow-x': 'AI-powered Digital Operating System connecting students, faculty, and university administrators.',
    'PJ-Social--Social-Media-Verification-Portal': 'Full-stack creator campaign deliverable verification portal across Instagram, LinkedIn, and Facebook.',
    'superpower_ar_engine': '60 FPS superhero AR particle simulator built with Python and Pygame.',
    'AI-Virtual-Mouse': 'Contactless hand-tracking virtual mouse paired with a futuristic React + Vite HUD.',
    'Rock_Paper_Scisers': 'Cyberpunk-themed Rock Paper Scissors game with live scoreboard and animations.'
};

export function getRepoDescription(repo) {
    if (repo.description && repo.description.trim()) {
        return repo.description.trim();
    }
    if (REPO_DESCRIPTIONS[repo.name]) {
        return REPO_DESCRIPTIONS[repo.name];
    }
    const lower = repo.name.toLowerCase();
    if (lower.includes('assignment') || lower.includes('lab') || lower.includes('practical') || lower.includes('tutorial') || lower.includes('class')) {
        return `Academic coursework and programming exercises${repo.language ? ` in ${repo.language}` : ''}.`;
    }
    if (lower.includes('test')) {
        return `Experimental sandbox and prototyping repository${repo.language ? ` (${repo.language})` : ''}.`;
    }
    return `Public GitHub repository${repo.language ? ` built with ${repo.language}` : ''}.`;
}

function inferCategoryFromRepo(repo) {
    const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
    if (/(^|[-_ ])(ai|ml|llm|genai|rag|gemini|gpt|agent|vision)/.test(text)) {
        return 'AI & GenAI · GitHub';
    }
    if (/(game|arcade|quizzer|ar|pygame)/.test(text)) {
        return 'Games & AR · GitHub';
    }
    if (/(cli|c\+\+|arduino|bionic|hardware|load|monitor|system)/.test(text) || repo.language === 'C' || repo.language === 'C++') {
        return 'Systems & Hardware · GitHub';
    }
    if (repo.language === 'HTML' || repo.language === 'CSS') {
        return 'HTML / CSS / JS · GitHub';
    }
    return 'Full-Stack & Web · GitHub';
}

function formatRepoTitle(name) {
    return name
        .replace(/[_-]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

export function buildProjectFromRepo(repo) {
    const techNames = [];
    if (repo.language) techNames.push(repo.language);
    if (Array.isArray(repo.topics)) {
        for (const topic of repo.topics) {
            if (techNames.length >= 4) break;
            const formatted = topic.replace(/-/g, ' ');
            if (!techNames.some((t) => t.toLowerCase() === formatted.toLowerCase())) {
                techNames.push(formatted);
            }
        }
    }
    if (techNames.length === 0) {
        techNames.push('GitHub');
    }

    return {
        repoName: repo.name,
        category: inferCategoryFromRepo(repo),
        title: formatRepoTitle(repo.name),
        desc: getRepoDescription(repo),
        tech: techNames.map((name) => ({ name, url: getTechUrl(name) })),
        img: getRepoOpenGraphImage(repo.name),
        github: repo.html_url,
        demo: repo.homepage && repo.homepage.trim() ? repo.homepage.trim() : '#',
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        updatedAt: repo.updated_at,
        isLiveDiscovered: true
    };
}

export function mergeProjectsWithGitHub(repos) {
    const repoByLowerName = new Map();
    for (const r of repos) {
        repoByLowerName.set(r.name.toLowerCase(), r);
    }

    const curatedLowerNames = new Set();
    const enrichedCurated = CURATED_PROJECTS.map((project) => {
        if (project.repoName) {
            curatedLowerNames.add(project.repoName.toLowerCase());
            const liveRepo = repoByLowerName.get(project.repoName.toLowerCase());
            if (liveRepo) {
                return {
                    ...project,
                    stars: liveRepo.stargazers_count || 0,
                    forks: liveRepo.forks_count || 0,
                    updatedAt: liveRepo.updated_at,
                    demo:
                        project.demo && project.demo !== '#'
                            ? project.demo
                            : liveRepo.homepage && liveRepo.homepage.trim()
                            ? liveRepo.homepage.trim()
                            : '#'
                };
            }
        }
        return project;
    });

    const newlyDiscovered = repos
        .filter((repo) => {
            const lower = repo.name.toLowerCase();
            return (
                !repo.fork &&
                !curatedLowerNames.has(lower) &&
                !KNOWN_COMPANION_OR_UTILITY_REPOS.has(lower)
            );
        })
        .map(buildProjectFromRepo);

    return [...enrichedCurated, ...newlyDiscovered];
}

export function getInitialGitHubRepos() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.repos) && parsed.repos.length > 0) {
                return {
                    repos: parsed.repos,
                    source: 'cache',
                    syncedAt: parsed.timestamp || null
                };
            }
        }
    } catch (e) {
        console.error('Error reading GitHub repos cache:', e);
    }
    return {
        repos: fallbackRepos,
        source: 'snapshot',
        syncedAt: null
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
                        source: 'cache',
                        syncedAt: parsed.timestamp
                    };
                }
            }
        } catch (e) {
            console.error('Error checking GitHub repos cache:', e);
        }
    }

    const allRepos = [];
    let page = 1;
    const maxPages = 10;

    while (page <= maxPages) {
        const res = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&page=${page}`,
            { headers: { Accept: 'application/vnd.github+json' } }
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
                topics: Array.isArray(r.topics) ? r.topics : []
            }))
        );

        if (batch.length < 100) break;
        page += 1;
    }

    const syncedAt = Date.now();
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: syncedAt, repos: allRepos }));
    } catch (e) {
        console.error('Error saving GitHub repos cache:', e);
    }

    return {
        repos: allRepos,
        source: 'live',
        syncedAt
    };
}
