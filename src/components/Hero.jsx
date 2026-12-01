import React from 'react';
import { GitHub, Linkedin, Code, Mail, ArrowUpRight, Layers, Terminal as TerminalIcon, Award, BookOpen } from 'react-feather';

export default function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-background" aria-hidden="true">
                <div className="hero-grid-pattern"></div>
                <div className="hero-ambient-glow"></div>
            </div>

            <div className="container hero-shell">
                <div className="hero-copy">
                    <div className="hero-eyebrow-row">
                        <div className="availability-badge">
                            <span className="pulse-dot" aria-hidden="true"></span>
                            <span>Open to SWE &amp; AI/ML Internships</span>
                        </div>
                        <span className="hero-location">Gurugram, India</span>
                    </div>

                    <h1 className="hero-title">
                        Piyush Jain
                    </h1>

                    <p className="hero-subtitle">
                        Building <span className="typing-text">reliable backend APIs, full-stack web apps</span> &amp; applied AI systems.
                    </p>

                    <p className="hero-description">
                        Full-Stack Engineer and B.Tech CSE (Data Science &amp; AI/ML) student at K.R. Mangalam University.
                        I design fast web applications, FastAPI &amp; Node.js services, and applied AI tools backed by clean data models.
                    </p>

                    <div className="hero-cta">
                        <a href="#projects" className="btn btn-primary">
                            Explore Projects
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            Get in Touch
                        </a>
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                        >
                            <span>Resume</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                    </div>

                    <div className="social-links hero-social">
                        <a href="https://github.com/Piyushjain1857" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                            <GitHub size={18} aria-hidden="true" />
                            <span>GitHub</span>
                        </a>
                        <a href="https://linkedin.com/in/piyushjain1857" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                            <Linkedin size={18} aria-hidden="true" />
                            <span>LinkedIn</span>
                        </a>
                        <a href="https://leetcode.com/u/piyushjain1857/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode profile">
                            <Code size={18} aria-hidden="true" />
                            <span>LeetCode</span>
                        </a>
                        <a href="mailto:Piyushjain1857@gmail.com" aria-label="Email Piyush Jain">
                            <Mail size={18} aria-hidden="true" />
                            <span>Email</span>
                        </a>
                    </div>
                </div>

                <aside className="hero-snapshot" aria-label="Developer snapshot">
                    <div className="snapshot-header">
                        <span className="snapshot-kicker">
                            <TerminalIcon size={14} aria-hidden="true" />
                            <span>Engineering Profile</span>
                        </span>
                        <span className="snapshot-year">2026 &ndash; 2030</span>
                    </div>

                    <div className="snapshot-metrics">
                        <div className="snapshot-metric">
                            <span className="metric-num">90+</span>
                            <span className="metric-desc">Public GitHub Repositories</span>
                        </div>
                        <div className="snapshot-metric">
                            <span className="metric-num">406+</span>
                            <span className="metric-desc">LeetCode Problems Solved</span>
                        </div>
                        <div className="snapshot-metric">
                            <span className="metric-num">8.73</span>
                            <span className="metric-desc">Sem 1 SGPA &middot; Dean&apos;s Honour</span>
                        </div>
                    </div>

                    <div className="snapshot-list">
                        <div className="snapshot-item">
                            <BookOpen size={15} className="snapshot-item-icon" aria-hidden="true" />
                            <div>
                                <div className="snapshot-item-title">K.R. Mangalam University</div>
                                <div className="snapshot-item-sub">B.Tech CSE (Data Science &amp; AI/ML)</div>
                            </div>
                        </div>
                        <div className="snapshot-item">
                            <Award size={15} className="snapshot-item-icon" aria-hidden="true" />
                            <div>
                                <div className="snapshot-item-title">Class Representative</div>
                                <div className="snapshot-item-sub">Sem-1</div>
                            </div>
                        </div>
                        <div className="snapshot-item">
                            <Layers size={15} className="snapshot-item-icon" aria-hidden="true" />
                            <div>
                                <div className="snapshot-item-title">Core Stack</div>
                                <div className="snapshot-item-sub">Python &middot; FastAPI &middot; React &middot; Node.js &middot; PostgreSQL</div>
                            </div>
                        </div>
                    </div>

                    <a href="#dashboard" className="snapshot-footer-link">
                        <span>View live GitHub &amp; LeetCode metrics</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                </aside>
            </div>
        </section>
    );
}
