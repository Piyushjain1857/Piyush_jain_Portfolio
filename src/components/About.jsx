import React from 'react';
import { Terminal, Cpu, Layout, Activity } from 'react-feather';

export default function About() {
    const pillars = [
        {
            icon: Layout,
            title: 'Frontend Engineering',
            detail: 'React, Vite, accessible component systems',
            href: '#projects',
        },
        {
            icon: Terminal,
            title: 'Backend & APIs',
            detail: 'FastAPI, Node.js, PostgreSQL & SQLite',
            href: '#projects',
        },
        {
            icon: Cpu,
            title: 'Applied AI / ML',
            detail: 'Google Gemini & local Ollama pipelines',
            href: '#skills',
        },
        {
            icon: Activity,
            title: 'Systems & Tooling',
            detail: 'Telemetry, benchmarking & Linux workflows',
            href: '#dashboard',
        },
    ];

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <div className="about-grid">
                    <div className="about-content reveal">
                        <div className="section-header-inline">
                            <span className="section-eyebrow">01 / Background</span>
                            <h2 className="section-title">About Me</h2>
                        </div>
                        <p className="about-text">
                            I&apos;m a B.Tech CSE (Data Science &amp; AI/ML) undergraduate at{' '}
                            <strong>K.R. Mangalam University</strong> focused on building practical full-stack
                            software and developer tooling. I enjoy taking ideas from schema design and FastAPI or
                            Node.js services through to clean, responsive React interfaces.
                        </p>
                        <p className="about-text">
                            Alongside coursework (Semester 1 SGPA 8.73, Dean&apos;s Honour Certificate), I serve as
                            Class Representative for Section B, helped organize <strong>AI Buildathon 2.0</strong>,
                            and actively maintain open-source experiments across monitoring, EdTech, and local LLM tooling.
                        </p>
                        <div className="about-highlights">
                            {pillars.map(({ icon: Icon, title, detail, href }) => (
                                <a key={title} href={href} className="highlight-item">
                                    <span className="highlight-icon" aria-hidden="true">
                                        <Icon size={17} />
                                    </span>
                                    <span className="highlight-copy">
                                        <span className="highlight-title">{title}</span>
                                        <span className="highlight-sub">{detail}</span>
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <figure className="about-image-wrapper reveal">
                        <div className="about-image-frame">
                            <img
                                src="/assets/profile.jpg"
                                alt="Portrait of Piyush Jain"
                                className="about-image"
                                loading="lazy"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>
                        <figcaption className="about-image-caption">
                            <span>Piyush Jain</span>
                            <span className="caption-sep" aria-hidden="true">&middot;</span>
                            <span>B.Tech AI &amp; ML, Gurugram</span>
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
