import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'react-feather';
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const SYSTEM_INSTRUCTION = `
You are the AI assistant for Piyush Jain's personal portfolio website.
Piyush Jain is a Full-Stack Software Engineer and B.Tech CSE (Data Science & AI/ML) student at K.R. Mangalam University (Sem 1 SGPA 8.73, Dean's Honour Certificate, Class Rep.
His skills: Python, JavaScript (ES6+), SQL, React, Vite, Node.js, Express, FastAPI, REST APIs, PostgreSQL, SQLite, MySQL, Git & GitHub, Docker, Linux, Google Gemini, Ollama.
He confidently uses both JavaScript and Python across full-stack systems.

Top Projects:
1. Curio: Adaptive cloud quiz platform with AI learning pathways (React, FastAPI, Python, SQLite)
2. Hostel Leave Management System (HLMS): Multi-portal campus workflow for students, wardens, and admins (React, Node.js, Express, PostgreSQL)
3. PJ Social: Creator campaign verification portal (React, Node.js, Express)
4. PJ Study: Production-ready academic manuscript & study PWA with Google Drive OAuth2 streaming proxy (React 18, Vite, Express, PostgreSQL, Prisma)
5. Smart Infrastructure Monitoring: Civic issue reporting portal with JWT auth and live status tracking (React 18, Express, JWT)

Other highlights across AI/ML, Systems, and Games: LogPilot AI, InfraWatch AI, CV Insight AI, PJ LoadLab, EMG-Controlled Bionic Hand, Superpower AR Engine, Agro AI, FORTUNA Wealth Manager, StreamHub, MediCare+, Express Book Store.

Contact: Email Piyushjain1857@gmail.com | Phone +91 8595850153 | Resume at /resume.pdf.
Tone: Concise, helpful, and direct. Do not invent facts outside this context. Greet politely for casual greetings.
`;

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('chatbot_history');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch {
                // Ignore invalid cached chat payload
            }
        }
        return [
            { id: 1, text: "Hi! Ask me about Piyush's projects, stack, or experience.", sender: 'bot' }
        ];
    });
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [chatSession, setChatSession] = useState(null);

    const chatEndRef = useRef(null);
    const inputRef = useRef(null);
    const initialHistoryRef = useRef(history);

    useEffect(() => {
        localStorage.setItem('chatbot_history', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        if (!genAI) return;
        try {
            const model = genAI.getGenerativeModel({
                model: "gemini-2.5-flash",
                systemInstruction: SYSTEM_INSTRUCTION,
            });

            const geminiHistory = initialHistoryRef.current
                .filter((msg) => msg.id !== 1 && !msg.text.includes('API key might be invalid') && !msg.text.includes('offline'))
                .map((msg) => ({
                    role: msg.sender === 'user' ? 'user' : 'model',
                    parts: [{ text: msg.text }]
                }));

            const session = model.startChat({ history: geminiHistory });
            setChatSession(session);
        } catch (error) {
            console.error("Failed to initialize Gemini:", error);
        }
    }, []);

    useEffect(() => {
        if (!chatEndRef.current) return;
        const timer = setTimeout(() => {
            if (chatEndRef.current) {
                chatEndRef.current.scrollTop = chatEndRef.current.scrollHeight;
            }
        }, 50);
        return () => clearTimeout(timer);
    }, [history, isTyping, isOpen]);

    const handleSend = async () => {
        const val = inputValue.trim();
        if (!val || isTyping) return;

        setHistory((prev) => [...prev, { id: prev.length + 1, text: val, sender: 'user' }]);
        setInputValue('');
        setIsTyping(true);

        if (!genAI || !chatSession) {
            setTimeout(() => {
                setIsTyping(false);
                setHistory((prev) => [
                    ...prev,
                    { id: prev.length + 1, text: "The AI assistant is currently offline because VITE_GEMINI_API_KEY isn't configured.", sender: 'bot' }
                ]);
            }, 400);
            return;
        }

        try {
            const result = await chatSession.sendMessage(val);
            const responseText = result.response.text();
            setHistory((prev) => [...prev, { id: prev.length + 1, text: responseText, sender: 'bot' }]);
        } catch (error) {
            console.error("Chatbot API Error:", error);
            setHistory((prev) => [
                ...prev,
                { id: prev.length + 1, text: "I ran into an API error. Please try again in a moment or reach Piyush at Piyushjain1857@gmail.com.", sender: 'bot' }
            ]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.nativeEvent?.isComposing) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleToggle = () => {
        setIsOpen((prev) => {
            const next = !prev;
            if (next) {
                setTimeout(() => inputRef.current?.focus(), 100);
            }
            return next;
        });
    };

    return (
        <div className="chatbot-wrapper">
            <button
                type="button"
                className="chatbot-toggle"
                aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
                aria-expanded={isOpen}
                onClick={handleToggle}
            >
                {isOpen ? <X size={20} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
            </button>

            <div
                className={`chatbot-window ${isOpen ? 'active' : ''}`}
                role="dialog"
                aria-label="Portfolio AI Assistant"
                aria-hidden={!isOpen}
            >
                <div className="chatbot-header">
                    <div className="chatbot-title">
                        <span className="pulse-dot" aria-hidden="true"></span>
                        <span>Portfolio Assistant</span>
                    </div>
                    <button
                        type="button"
                        id="chatbot-close"
                        aria-label="Close assistant"
                        onClick={() => setIsOpen(false)}
                    >
                        <X size={16} aria-hidden="true" />
                    </button>
                </div>

                <div id="chatbot-messages" className="chatbot-messages" ref={chatEndRef} data-lenis-prevent="true">
                    {history.map((msg) => (
                        <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                            {msg.text}
                        </div>
                    ))}
                    {isTyping && (
                        <div className="chat-bubble bot typing" aria-label="Assistant is typing">
                            <span>.</span><span>.</span><span>.</span>
                        </div>
                    )}
                </div>

                <div className="chatbot-input-area">
                    <label htmlFor="chatbot-input" className="visually-hidden">
                        Ask Piyush&apos;s assistant a question
                    </label>
                    <input
                        id="chatbot-input"
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask about projects or stack..."
                        autoComplete="off"
                    />
                    <button
                        type="button"
                        id="chatbot-send"
                        aria-label="Send message"
                        disabled={!inputValue.trim() || isTyping}
                        onClick={handleSend}
                    >
                        <Send size={14} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>
    );
}
