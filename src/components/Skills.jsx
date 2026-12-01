import React from 'react';
import { Code, Server, Layout, Cpu } from 'react-feather';

function SkillCard({ icon: Icon, title, tags, stackTags = false }) {
    return (
        <article className="skill-category">
            <div className="skill-category-head">
                <span className="skill-category-icon" aria-hidden="true">
                    <Icon size={20} />
                </span>
                <h3>{title}</h3>
            </div>
            <div className={`skill-tags ${stackTags ? 'skill-tags--stack' : ''}`}>
                {tags.map((tag) => (
                    <a
                        key={tag.name}
                        href={tag.url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {tag.name}
                    </a>
                ))}
            </div>
        </article>
    );
}

export default function Skills() {
    const skillCategories = [
        {
            icon: Code,
            title: "Languages & Fundamentals",
            stackTags: true,
            tags: [
                { name: "Python", url: "https://www.python.org/" },
                { name: "JavaScript (ES6+)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
                { name: "SQL", url: "https://en.wikipedia.org/wiki/SQL" }
            ]
        },
        {
            icon: Layout,
            title: "Frontend & Creative Development",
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
            icon: Server,
            title: "Backend & Databases",
            tags: [
                { name: "Node.js", url: "https://nodejs.org/" },
                { name: "Express.js", url: "https://expressjs.com/" },
                { name: "FastAPI", url: "https://fastapi.tiangolo.com/" },
                { name: "REST APIs", url: "https://restfulapi.net/" },
                { name: "PostgreSQL", url: "https://www.postgresql.org/" },
                { name: "MySQL", url: "https://www.mysql.com/" },
                { name: "SQLite", url: "https://www.sqlite.org/" }
            ]
        },
        {
            icon: Cpu,
            title: "Generative AI & DevOps",
            tags: [
                { name: "Google Gemini", url: "https://ai.google.dev/" },
                { name: "Ollama", url: "https://ollama.com/" },
                { name: "Git & GitHub", url: "https://git-scm.com/" },
                { name: "Docker", url: "https://www.docker.com/" },
                { name: "Linux", url: "https://www.linux.org/" }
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
                            icon={category.icon}
                            title={category.title}
                            tags={category.tags}
                            stackTags={Boolean(category.stackTags)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
