import React from 'react';
import { Code, Server, Layout, Cpu, ArrowUpRight } from 'react-feather';

function SkillCard({ code, icon: Icon, title, tags, footerLabel, tagLayout = 'wrap' }) {
    const isStack = tagLayout === 'stack';
    const layoutClass =
        tagLayout === 'stack'
            ? 'skill-tags--stack'
            : tagLayout === 'two-col'
                ? 'skill-tags--two-col'
                : tagLayout === 'balanced-7'
                    ? 'skill-tags--balanced-7'
                    : '';

    return (
        <article className="skill-category">
            <div className="skill-category-top">
                <div className="skill-category-meta">
                    <span className="skill-category-icon" aria-hidden="true">
                        <Icon size={16} />
                    </span>
                    <span className="skill-category-code">{code}</span>
                </div>
                <h3>{title}</h3>
            </div>

            <div className={`skill-tags ${layoutClass}`.trim()}>
                {tags.map((tag) => (
                    <a
                        key={tag.name}
                        href={tag.url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {isStack ? (
                            <>
                                <span className="skill-row-left">
                                    <span
                                        className="skill-row-dot"
                                        style={{ backgroundColor: tag.color }}
                                        aria-hidden="true"
                                    ></span>
                                    <span className="skill-row-name">{tag.name}</span>
                                </span>
                                <span className="skill-row-right">
                                    <span className="skill-row-role">{tag.role}</span>
                                    <ArrowUpRight size={13} className="skill-row-arrow" aria-hidden="true" />
                                </span>
                            </>
                        ) : (
                            tag.name
                        )}
                    </a>
                ))}
            </div>

            <div className="skill-category-foot">
                <span>{footerLabel}</span>
            </div>
        </article>
    );
}

export default function Skills() {
    const skillCategories = [
        {
            code: "01 / CORE",
            icon: Code,
            title: "Languages & Fundamentals",
            stackTags: true,
            footerLabel: "3 core languages",
            tags: [
                { name: "Python", role: "AI & APIs", color: "#3572A5", url: "https://www.python.org/" },
                { name: "JavaScript (ES6+)", role: "Full-Stack", color: "#f1e05a", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
                { name: "SQL", role: "Queries & Schema", color: "#38bdf8", url: "https://en.wikipedia.org/wiki/SQL" }
            ]
        },
        {
            code: "02 / CLIENT",
            icon: Layout,
            title: "Frontend & Creative Development",
            tagLayout: "balanced-7",
            footerLabel: "7 UI & canvas tools",
            tags: [
                { name: "React", url: "https://react.dev/" },
                { name: "Vite", url: "https://vitejs.dev/" },
                { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
                { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
                { name: "Tailwind CSS", url: "https://tailwindcss.com/" },
                { name: "HTML5 Canvas", url: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API" },
                { name: "Pygame", url: "https://www.pygame.org/" }
            ]
        },
        {
            code: "03 / SERVER",
            icon: Server,
            title: "Backend & Databases",
            tagLayout: "two-col",
            footerLabel: "6 API & data systems",
            tags: [
                { name: "Node.js", url: "https://nodejs.org/" },
                { name: "Express.js", url: "https://expressjs.com/" },
                { name: "FastAPI", url: "https://fastapi.tiangolo.com/" },
                { name: "REST APIs", url: "https://restfulapi.net/" },
                { name: "PostgreSQL", url: "https://www.postgresql.org/" },
                { name: "MySQL", url: "https://www.mysql.com/" },
            ]
        },
        {
            code: "04 / AI & OPS",
            icon: Cpu,
            title: "Generative AI & DevOps",
            tagLayout: "two-col",
            footerLabel: "6 AI & infra tools",
            tags: [
                { name: "Google Gemini", url: "https://ai.google.dev/" },
                { name: "Ollama", url: "https://ollama.com/" },
                { name: "Git & GitHub", url: "https://git-scm.com/" },
                { name: "Docker", url: "https://www.docker.com/" },
                { name: "Linux", url: "https://www.linux.org/" },
                { name: "WordPress", url: "https://wordpress.com/" },
            ]
        }
    ];

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <div className="section-header-block reveal">
                    <span className="section-eyebrow">02 / Capabilities</span>
                    <h2 className="section-title">Skills &amp; Tech Stack</h2>
                </div>
                <div className="skills-grid reveal">
                    {skillCategories.map((category) => (
                        <SkillCard
                            key={category.title}
                            code={category.code}
                            icon={category.icon}
                            title={category.title}
                            tags={category.tags}
                            footerLabel={category.footerLabel}
                            tagLayout={category.tagLayout || (category.stackTags ? 'stack' : 'wrap')}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
