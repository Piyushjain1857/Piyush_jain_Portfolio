import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { Mail, ArrowRight, ArrowUp, Code, Globe, MapPin, FileText } from 'react-feather';

const EXPLORE_LINKS = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#dashboard', label: 'Dashboard' },
    { href: '#terminal', label: 'Terminal' },
    { href: '#contact', label: 'Contact' },
];

const FOCUS_AREAS = [
    { href: '#skills', label: 'Frontend Systems' },
    { href: '#skills', label: 'Backend & REST APIs' },
    { href: '#projects', label: 'Full-Stack Web Apps' },
    { href: '#projects', label: 'Applied GenAI & RAG' },
];

export default function Footer() {
    return (
        <footer className="site-footer" aria-label="Footer">
            <div className="container">
                <div className="footer-surface">
                    {/* Top Callout Banner */}
                    <div className="footer-banner">
                        <div className="footer-banner-copy">
                            <span className="footer-availability">
                                <span className="pulse-dot" aria-hidden="true"></span>
                                Available for SWE &amp; AI/ML Roles
                            </span>
                            <h2 className="footer-headline">
                                Let&apos;s build something reliable together.
                            </h2>
                            <p className="footer-subline">
                                Open to software engineering internships, full-stack systems, and applied AI collaborations.
                            </p>
                        </div>

                        <div className="footer-banner-actions">
                            <a href="mailto:Piyushjain1857@gmail.com" className="btn btn-primary">
                                <Mail size={16} aria-hidden="true" />
                                <span>Email Me</span>
                                <ArrowRight size={16} aria-hidden="true" />
                            </a>
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                            >
                                <FileText size={16} aria-hidden="true" />
                                <span>Resume ↗</span>
                            </a>
                        </div>
                    </div>

                    <div className="footer-divider" aria-hidden="true"></div>

                    {/* Structured Multi-Column Navigation */}
                    <div className="footer-main-grid">
                        <div className="footer-brand-col">
                            <a href="#home" className="footer-logo">
                                Piyush<span>.</span>
                            </a>
                            <p className="footer-bio">
                                Full-Stack Engineer &amp; B.Tech CSE (AI &amp; ML) undergraduate crafting fast web interfaces, Python/Node.js APIs, and intelligent developer tooling.
                            </p>
                            <div className="footer-meta-list">
                                <a href="mailto:Piyushjain1857@gmail.com" className="footer-meta-item">
                                    <Mail size={14} aria-hidden="true" />
                                    <span>Piyushjain1857@gmail.com</span>
                                </a>
                                <span className="footer-meta-item footer-meta-muted">
                                    <MapPin size={14} aria-hidden="true" />
                                    <span>Gurugram, India</span>
                                </span>
                            </div>
                        </div>

                        <div className="footer-nav-col">
                            <h3 className="footer-col-title">Navigation</h3>
                            <ul className="footer-link-list footer-link-list--two-col">
                                {EXPLORE_LINKS.map((item) => (
                                    <li key={item.href}>
                                        <a href={item.href}>{item.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-focus-col">
                            <h3 className="footer-col-title">Focus Areas</h3>
                            <ul className="footer-link-list">
                                {FOCUS_AREAS.map((item) => (
                                    <li key={item.label}>
                                        <a href={item.href}>{item.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-connect-col">
                            <h3 className="footer-col-title">Connect</h3>
                            <ul className="footer-social-grid">
                                <li>
                                    <a
                                        href="https://github.com/Piyushjain1857"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-social-pill"
                                    >
                                        <FaGithub className="social-icon github" aria-hidden="true" />
                                        <span>GitHub</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://linkedin.com/in/piyushjain1857"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-social-pill"
                                    >
                                        <FaLinkedinIn className="social-icon linkedin" aria-hidden="true" />
                                        <span>LinkedIn</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://leetcode.com/u/piyushjain1857/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-social-pill"
                                    >
                                        <Code size={15} className="social-icon leetcode" aria-hidden="true" />
                                        <span>LeetCode</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="https://vercel.com/piyushjain1857-8221s-projects"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-social-pill"
                                    >
                                        <Globe size={15} className="social-icon vercel" aria-hidden="true" />
                                        <span>Vercel</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Legal & Utility Row */}
                    <div className="footer-bottom-bar">
                        <p className="footer-copyright">
                            &copy; {new Date().getFullYear()} Designed &amp; Developed by Piyush Jain.
                        </p>
                        <div className="footer-bottom-actions">
                            <a href="#home" className="footer-top-btn">
                                <span>Back to top</span>
                                <ArrowUp size={14} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
