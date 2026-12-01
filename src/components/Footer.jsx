import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { Mail, ArrowRight, Code, Globe } from 'react-feather';

const Footer = () => {
    return (
        <footer className="premium-footer">
            <div className="premium-footer-container">

                <div className="footer-top-section">
                    <div className="footer-cta">
                        <h3>HAVE AN ENGINEERING PROBLEM TO SOLVE?</h3>
                        <a href="#contact" className="footer-cta-link">
                            LET&apos;S WORK TOGETHER <ArrowRight size={24} className="cta-arrow" aria-hidden="true" />
                        </a>
                    </div>
                    <div className="footer-email-box">
                        <a href="https://linkedin.com/in/piyushjain1857" target="_blank" rel="noopener noreferrer" className="contact-link">
                            <FaLinkedinIn size={16} className="contact-icon" aria-hidden="true" />
                            <span>linkedin.com/in/piyushjain1857</span>
                        </a>
                        <a href="mailto:Piyushjain1857@gmail.com" className="contact-link">
                            <Mail size={16} className="contact-icon" aria-hidden="true" />
                            <span>Piyushjain1857@gmail.com</span>
                        </a>
                    </div>
                </div>

                <div className="footer-divider" aria-hidden="true"></div>

                <div className="footer-middle-section">
                    <div className="footer-col">
                        <h4>NAVIGATION</h4>
                        <div className="footer-links-row">
                            <a href="#home">Home</a>
                            <a href="#about">About</a>
                            <a href="#skills">Skills</a>
                            <a href="#projects">Projects</a>
                            <a href="#dashboard">Dashboard</a>
                            <a href="#terminal">Terminal</a>
                            <a href="#contact">Contact</a>
                        </div>
                    </div>
                    <div className="footer-col">
                        <h4>PROFILES</h4>
                        <div className="footer-links-row">
                            <a href="https://github.com/Piyushjain1857" target="_blank" rel="noopener noreferrer">GitHub</a>
                            <a href="https://linkedin.com/in/piyushjain1857" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            <a href="https://leetcode.com/u/piyushjain1857/" target="_blank" rel="noopener noreferrer">LeetCode</a>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
                        </div>
                    </div>
                </div>

                <div className="footer-divider" aria-hidden="true"></div>

                <div className="footer-grid-section">
                    <div className="footer-grid-col">
                        <h4>FOCUS AREAS</h4>
                        <ul>
                            <li><a href="#skills">Frontend Engineering</a></li>
                            <li><a href="#skills">Backend &amp; REST APIs</a></li>
                            <li><a href="#skills">Full-Stack Web Apps</a></li>
                            <li><a href="#skills">AI Integrations</a></li>
                            <li><a href="#skills">System Telemetry</a></li>
                        </ul>
                    </div>
                    <div className="footer-grid-col">
                        <h4>CORE STACK</h4>
                        <ul>
                            <li><a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React</a></li>
                            <li><a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer">Node.js</a></li>
                            <li><a href="https://www.python.org/" target="_blank" rel="noopener noreferrer">Python</a></li>
                            <li><a href="https://fastapi.tiangolo.com/" target="_blank" rel="noopener noreferrer">FastAPI</a></li>
                            <li><a href="https://www.postgresql.org/" target="_blank" rel="noopener noreferrer">PostgreSQL</a></li>
                        </ul>
                    </div>
                    <div className="footer-grid-col">
                        <h4>LINKS</h4>
                        <ul className="footer-social-list">
                            <li>
                                <a href="https://github.com/Piyushjain1857" target="_blank" rel="noopener noreferrer">
                                    <FaGithub className="social-icon github" aria-hidden="true" /> GitHub
                                </a>
                            </li>
                            <li>
                                <a href="https://linkedin.com/in/piyushjain1857" target="_blank" rel="noopener noreferrer">
                                    <FaLinkedinIn className="social-icon linkedin" aria-hidden="true" /> LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href="https://leetcode.com/u/piyushjain1857/" target="_blank" rel="noopener noreferrer">
                                    <Code size={15} className="social-icon leetcode" aria-hidden="true" /> LeetCode
                                </a>
                            </li>
                            <li>
                                <a href="https://vercel.com/piyushjain1857-8221s-projects" target="_blank" rel="noopener noreferrer">
                                    <Globe size={15} className="social-icon vercel" aria-hidden="true" /> Vercel
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>

            <div className="footer-bottom-bar">
                <div className="footer-bottom-container">
                    <div className="copyright">
                        &copy; {new Date().getFullYear()} PIYUSH JAIN. BUILT WITH REACT &amp; VITE.
                    </div>
                    <div className="status-badges">
                        <div className="status-pill green">
                            <span className="pulse-dot" aria-hidden="true"></span> AVAILABLE FOR OPPORTUNITIES
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
