import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'react-feather';
// Removed tilt/magnetic hooks based on user request
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const SYSTEM_INSTRUCTION = `
You are the AI assistant for Piyush Jain's personal portfolio website.
Piyush Jain is a Full-Stack Software Engineer who loves building robust backend systems and intelligent AI integrations.
His skills: HTML, CSS, JavaScript, React, Node.js, Python, FastAPI, Docker, PostgreSQL, Prisma ORM, AWS, Google Gemini, Open-Source LLM (Ollama), Prompt Engineering, RAG.
He confidently uses Python and JavaScript across his projects.

His projects: 
1. LogPilot AI: Autonomous AIOps & SRE troubleshooting platform with Isolation Forest anomaly detection, Drain3 log clustering, Gemini 2.5 root-cause diagnosis, and HITL remediation (Python, FastAPI, React 18, Docker)
2. InfraWatch AI: Enterprise Smart City Infrastructure Intelligence platform with multimodal Gemini photo damage analysis, PostGIS spatial detection, 0-100 priority scoring, and Socket.IO (React, Node.js, Express, PostgreSQL, Gemini)
3. CV Insight AI (CV-Analyser): Full-stack AI career intelligence & ATS simulator (Workday, Greenhouse, Lever) with Google XYZ bullet rewrites, 30-60-90 day roadmaps, and STAR interview prep (React 18, Node.js, PostgreSQL, Prisma, Gemini)
4. PJ Study: Production-ready academic manuscript discovery & study PWA with Google Drive OAuth2 streaming proxy and 420+ tests (React 18, Vite, Express, PostgreSQL, Prisma)
5. PJ LoadLab: Website stress testing, breakpoint detection, and SSE telemetry dashboard powered by Grafana k6 (Node.js, Express, Grafana k6)
6. Smart Infrastructure Monitoring: Civic issue reporting portal with JWT auth and Vite React frontend (React 18, Express, JWT)
7. EMG-Controlled Bionic Hand: Surface EMG muscle-signal controlled 5-finger robotic hand with Arduino Uno, MyoWare sensor, and MG90S servos (C++, Arduino)
8. Gemini Studio 2.5 Flash (GenAI-Basic): Glassmorphic Web AI Studio powered by Google Gemini 2.5 Flash & Python Flask REST API
9. TaskFlow PRO & Password Strength Checker: Desktop 100vh productivity workspace (JS/Python) and FastAPI + React password entropy analyzer
10. Student Record Management System (C), Express Book Store, FastAPI + React Finance App, KRMU Freshers Party, React Lifestyle Blog
11. Superpower AR Engine: Cinematic real-time superhero simulator (Python 3.12, Pygame)
12. Chicken Roads & Mines: Arcade crossing and strategic grid games with procedural Web Audio synthesis (JavaScript, Canvas, CSS3)
13. Limbo Reflex Game, Tic-Tac-Toe, Rock Paper Scissors: Neon interactive arcade games (JavaScript, HTML5, CSS3)
14. AI Virtual Mouse: Contactless computer control using hand landmark tracking and futuristic React HUD (Python, React)
15. Curio AI: Premium adaptive cloud quiz engine with personalized AI pathways (React, FastAPI, Python, SQLite)
16. Agro AI: Computer vision and conversational LLM assistant for crop diagnostics (Python, FastAPI, React)
17. Hostel Leave Management System (HLMS): Enterprise multi-portal campus leave system (React, Node.js, Express, PostgreSQL)
18. FORTUNA: Gojek-inspired wealth manager with Neo-Brutalist UI and offline-first persistence (TypeScript, React, Vite)
19. UniFlow X: AI-powered Digital Operating System for Universities (React, Node.js, TailwindCSS)
20. PJ Social: Creator campaign verification portal (React, Node.js, Express)
21. Text to SQL with Gemini, PDF Intelligence RAG, YouTube Transcriber & Summarizer: Gemini AI pipelines (Python, Google Gemini, Streamlit)
22. StreamHub & Travel App: High-performance streaming and trip planning web apps (React, Vite, Framer Motion)
23. Creative UI & Lifestyle: CLUBONIX, Maison Dorée, The Bodyline GYM, Inner Peace, Health Center.

Contact info: Email at Piyushjain1857@gmail.com or call +91 8595850153.
Resume: Visitors can view or download Piyush's resume directly at /resume.pdf or by clicking the Resume button in the navigation bar.
Education: He is constantly learning and building, turning caffeine into code.

Tone: Be confident, concise, and strictly to the point when answering questions about Piyush. Do not use extra conversational filler. 
NEVER express doubt about his skills. If asked about JavaScript, confidently state that he uses it along with JavaScript.
IMPORTANT: If the user asks basic questions like "hi", "hello", "how are you", "kaise ho", or other small talk, YOU MUST reply politely. You can say you are doing well, introduce yourself as Piyush's AI assistant, and ask how you can help them learn more about Piyush.
DO NOT hallucinate info about Piyush's skills or projects that is not provided here.
`;

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('chatbot_history');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error("Error parsing chatbot history:", e);
            }
        }
        return [
            { id: 1, text: "Hi! I'm Piyush's AI assistant. Ask me about his skills, projects, or experience!", sender: 'bot' }
        ];
    });
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [chatSession, setChatSession] = useState(null);

    const chatEndRef = useRef(null);
    const inputRef = useRef(null);

    // Save history to localStorage
    useEffect(() => {
        localStorage.setItem('chatbot_history', JSON.stringify(history));
    }, [history]);

    // Initialize chat session on mount
    useEffect(() => {
        if (genAI) {
            try {
                const model = genAI.getGenerativeModel({
                    model: "gemini-2.5-flash",
                    systemInstruction: SYSTEM_INSTRUCTION,
                });
                
                // Hydrate Gemini session with past history
                const geminiHistory = history
                    .filter(msg => msg.id !== 1 && !msg.text.includes('API key might be invalid') && !msg.text.includes('My AI brain is offline'))
                    .map(msg => ({
                        role: msg.sender === 'user' ? 'user' : 'model',
                        parts: [{ text: msg.text }]
                    }));

                const session = model.startChat({
                    history: geminiHistory,
                });
                setChatSession(session);
            } catch (error) {
                console.error("Failed to initialize Gemini:", error);
            }
        }
    }, []);

    // Auto-scroll chat to bottom
    useEffect(() => {
        if (chatEndRef.current) {
            setTimeout(() => {
                if (chatEndRef.current) {
                    chatEndRef.current.scrollTop = chatEndRef.current.scrollHeight;
                }
            }, 50);
        }
    }, [history, isTyping, isOpen]);

    const handleSend = async () => {
        const val = inputValue.trim();
        if (!val) return;

        // User message
        const nextId = history.length + 1;
        setHistory(prev => [...prev, { id: nextId, text: val, sender: 'user' }]);
        setInputValue('');
        setIsTyping(true);

        if (!genAI || !chatSession) {
            setTimeout(() => {
                setIsTyping(false);
                setHistory(prev => [...prev, { id: prev.length + 1, text: "My AI brain is offline! Please configure the VITE_GEMINI_API_KEY in the .env file.", sender: 'bot' }]);
            }, 1000);
            return;
        }

        try {
            const result = await chatSession.sendMessage(val);
            const responseText = result.response.text();
            setHistory(prev => [...prev, { id: prev.length + 1, text: responseText, sender: 'bot' }]);
        } catch (error) {
            console.error("Chatbot API Error:", error);
            setHistory(prev => [...prev, { id: prev.length + 1, text: "Oops, I encountered an error. The API key might be invalid or rate limited.", sender: 'bot' }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    const handleToggle = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            setTimeout(() => {
                if (inputRef.current) inputRef.current.focus();
            }, 100);
        }
    };

    return (
        <div className="chatbot-wrapper">
            <button 
                className="chatbot-toggle" 
                aria-label="Open AI Assistant"
                onClick={handleToggle}
            >
                <MessageCircle size={24} />
            </button>
            <div 
                className={`chatbot-window ${isOpen ? 'active' : ''}`}
            >
                <div className="chatbot-header">
                    <div className="chatbot-title">
                        <div className="pulse-dot"></div>
                        AI Assistant
                    </div>
                    <button id="chatbot-close" onClick={() => setIsOpen(false)}>
                        <X size={16} />
                    </button>
                </div>
                <div id="chatbot-messages" className="chatbot-messages" ref={chatEndRef} data-lenis-prevent="true">
                    {history.map((msg) => (
                        <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                            {msg.text}
                        </div>
                    ))}
                    {isTyping && (
                        <div className="chat-bubble bot typing">
                            <span>.</span><span>.</span><span>.</span>
                        </div>
                    )}
                </div>
                <div className="chatbot-input-area">
                    <input 
                        id="chatbot-input"
                        ref={inputRef}
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask something..." 
                    />
                    <button id="chatbot-send" onClick={handleSend}>
                        <Send size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}
