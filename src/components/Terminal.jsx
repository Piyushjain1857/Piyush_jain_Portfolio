import React, { useState, useRef, useEffect } from 'react';

const COMMANDS = {
    help: "Available commands: help, about, projects, skills, contact, resume, github, theme, clear",
    about: "Piyush Jain — Full-Stack Engineer & B.Tech CSE (AI & ML) student at K.R. Mangalam University (Sem 1 SGPA: 8.73).",
    projects: "Top Projects: Curio AI, Hostel Leave Management, PJ Social Verification Portal, PJ Study Platform, Smart Infrastructure Monitoring. Type 'github' to view 90+ repos.",
    skills: "Languages: Python, JavaScript, SQL | Backend: FastAPI, Node.js, Express | AI/ML: Google Gemini, Ollama | DB: PostgreSQL, SQLite, MySQL.",
    contact: "Email: Piyushjain1857@gmail.com | Phone: +91 8595850153 | LinkedIn: linkedin.com/in/piyushjain1857",
    resume: "Opening Piyush Jain's resume in a new tab...",
    github: "Opening github.com/Piyushjain1857...",
    "sudo hire piyush": "Access granted. Please send details to Piyushjain1857@gmail.com — happy to connect!",
    theme: "Use the theme menu in the top bar to switch between Dark, Light, Cyberpunk, and Forest themes.",
};

const QUICK_COMMANDS = ['help', 'about', 'projects', 'skills', 'contact', 'clear'];

export default function Terminal() {
    const [history, setHistory] = useState([
        {
            type: 'output',
            text: <>Piyush OS v1.1 &middot; Interactive portfolio CLI.<br />Type &apos;help&apos; or select a command below.</>
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const bodyRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
        }
    }, [history]);

    const runCommand = (rawCmd) => {
        const cmd = rawCmd.trim().toLowerCase();
        setInputValue('');

        if (cmd === 'clear') {
            setHistory([]);
            return;
        }

        if (cmd === '') {
            setHistory((prev) => [...prev, { type: 'input', text: '' }]);
            return;
        }

        let response;
        if (COMMANDS[cmd] !== undefined) {
            response = COMMANDS[cmd];
            if (cmd === 'github') {
                setTimeout(() => {
                    window.open('https://github.com/Piyushjain1857', '_blank', 'noopener,noreferrer');
                }, 600);
            }
            if (cmd === 'resume') {
                setTimeout(() => {
                    window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
                }, 500);
            }
        } else {
            response = `bash: ${cmd}: command not found. Type 'help' for available commands.`;
        }

        setHistory((prev) => [
            ...prev,
            { type: 'input', text: cmd },
            { type: 'output', text: response }
        ]);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.nativeEvent?.isComposing) {
            e.preventDefault();
            runCommand(inputValue);
        }
    };

    return (
        <section id="terminal" className="section terminal-section">
            <div className="container">
                <div className="section-header-block reveal">
                    <span className="section-eyebrow">05 / Explorer</span>
                    <h2 className="section-title">Interactive Terminal</h2>
                </div>

                <div
                    className="terminal-container reveal"
                    onClick={() => inputRef.current?.focus()}
                >
                    <div className="terminal-header">
                        <div className="terminal-buttons" aria-hidden="true">
                            <span className="t-btn close"></span>
                            <span className="t-btn minimize"></span>
                            <span className="t-btn maximize"></span>
                        </div>
                        <div className="terminal-title">piyush@portfolio: ~</div>
                        <div className="terminal-quick-actions" role="toolbar" aria-label="Quick terminal commands">
                            {QUICK_COMMANDS.map((cmd) => (
                                <button
                                    key={cmd}
                                    type="button"
                                    className="terminal-chip"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        runCommand(cmd);
                                        inputRef.current?.focus();
                                    }}
                                >
                                    {cmd}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="terminal-body" ref={bodyRef} aria-live="polite">
                        {history.map((line, idx) => (
                            <div key={idx} className={line.type === 'output' ? 'terminal-response' : 'terminal-command-line'}>
                                {line.type === 'input' ? (
                                    <>
                                        <span className="prompt">piyush@portfolio:~$</span> {line.text}
                                    </>
                                ) : (
                                    line.text
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="terminal-input-wrapper">
                        <label htmlFor="terminal-input" className="visually-hidden">
                            Enter a portfolio terminal command
                        </label>
                        <span className="prompt" aria-hidden="true">piyush@portfolio:~$</span>
                        <input
                            ref={inputRef}
                            id="terminal-input"
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type 'help' and press Enter..."
                            autoComplete="off"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
