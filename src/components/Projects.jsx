import React, { useState, useMemo, useEffect, useRef } from 'react';
import { GitHub, ExternalLink, Play, Star, ChevronDown, Check } from 'react-feather';
import {
    GITHUB_REPOS_URL,
    PROJECT_SECTIONS,
    buildFallbackImageSvg,
    getProjectSection,
    mergeProjectsWithGitHub,
    getInitialGitHubRepos,
    fetchAllGitHubRepos
} from '../data/githubProjects';

function ProjectCard({ project }) {
    const hasHostLink = Boolean(!project.hideLive && project.demo && project.demo !== '#');
    const isGame = project.section === 'games' || project.category.includes('Game');

    return (
        <article className="project-card">
            <div className="project-img-wrapper">
                <div className="project-overlay"></div>
                <img
                    src={project.img}
                    alt={project.title}
                    className="project-img"
                    loading="lazy"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = buildFallbackImageSvg(project.title);
                    }}
                />
            </div>
            <div className="project-info">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title.replace(/_/g, '_\u200B')}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tech">
                    {project.tech.map((t, idx) => (
                        <a key={idx} href={t.url} target="_blank" rel="noopener noreferrer">{t.name}</a>
                    ))}
                </div>
                <div className="project-links">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-pill"
                        aria-label={`View ${project.title} repository on GitHub`}
                        title="GitHub Repository"
                    >
                        <GitHub size={14} aria-hidden="true" />
                        <span>Repo</span>
                    </a>
                    {hasHostLink && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-action-pill project-action-pill--live"
                            aria-label={`Open live hosted site for ${project.title}`}
                            title="Live Hosted Site"
                        >
                            {isGame ? <Play size={13} aria-hidden="true" /> : <ExternalLink size={13} aria-hidden="true" />}
                            <span>Live</span>
                        </a>
                    )}
                    {typeof project.stars === 'number' && project.stars > 0 && (
                        <span className="project-repo-stat" title="GitHub Stars">
                            <Star size={13} aria-hidden="true" /> {project.stars}
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('top');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [repoState, setRepoState] = useState(() => getInitialGitHubRepos());
    const mobileMenuRef = useRef(null);

    useEffect(() => {
        const handleOutside = (e) => {
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
                setMobileMenuOpen(false);
            }
        };
        const handleKey = (e) => {
            if (e.key === 'Escape') setMobileMenuOpen(false);
        };
        document.addEventListener('mousedown', handleOutside);
        document.addEventListener('keydown', handleKey);
        return () => {
            document.removeEventListener('mousedown', handleOutside);
            document.removeEventListener('keydown', handleKey);
        };
    }, []);

    useEffect(() => {
        let isMounted = true;
        fetchAllGitHubRepos()
            .then((result) => {
                if (isMounted && result?.repos?.length) {
                    setRepoState(result);
                }
            })
            .catch(() => {
                // Retain snapshot star counts if offline
            });
        return () => {
            isMounted = false;
        };
    }, []);

    const allProjects = useMemo(() => mergeProjectsWithGitHub(repoState.repos), [repoState.repos]);

    const sectionBuckets = useMemo(() => {
        const buckets = new Map(PROJECT_SECTIONS.map((sec) => [sec.id, []]));
        const assignedKeys = new Set();

        for (const project of allProjects) {
            const uniqueKey = (project.repoName || project.title || '').toLowerCase().trim();
            if (!uniqueKey || assignedKeys.has(uniqueKey)) continue;
            assignedKeys.add(uniqueKey);

            const secId = getProjectSection(project);
            if (buckets.has(secId)) {
                buckets.get(secId).push(project);
            }
        }
        return buckets;
    }, [allProjects]);

    const groupedSections = useMemo(() => {
        return PROJECT_SECTIONS
            .map((sec) => ({
                ...sec,
                projects: sectionBuckets.get(sec.id) || []
            }))
            .filter((sec) => sec.projects.length > 0);
    }, [sectionBuckets]);

    const filterTabs = [
        ...PROJECT_SECTIONS.map((sec) => ({
            id: sec.id,
            icon: sec.icon,
            text: sec.label,
            label: `${sec.icon} ${sec.label}`,
        })),
        { id: 'all', icon: '🗂️', text: 'All Categories', label: 'All Categories' },
    ];

    const activeTabMeta = filterTabs.find((t) => t.id === activeFilter) || filterTabs[0];

    const handleSelectCategory = (id) => {
        setActiveFilter(id);
        setMobileMenuOpen(false);
    };

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'all') return [];
        return sectionBuckets.get(activeFilter) || [];
    }, [sectionBuckets, activeFilter]);

    const activeSectionMeta = useMemo(
        () => PROJECT_SECTIONS.find((sec) => sec.id === activeFilter) || null,
        [activeFilter]
    );

    const getCount = (id) => {
        if (id === 'all') {
            let total = 0;
            for (const list of sectionBuckets.values()) total += list.length;
            return total;
        }
        return (sectionBuckets.get(id) || []).length;
    };

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <div className="section-header-block reveal">
                    <span className="section-eyebrow">03 / Selected Work</span>
                    <h2 className="section-title">Projects</h2>
                </div>

                {/* Desktop / Tablet Category Tabs */}
                <div className="projects-filter" role="tablist" aria-label="Project categories">
                    {filterTabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={activeFilter === tab.id}
                            className={`project-filter-btn ${activeFilter === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveFilter(tab.id)}
                        >
                            <span>{tab.label}</span>
                            <span className="project-filter-badge">{getCount(tab.id)}</span>
                        </button>
                    ))}
                </div>

                {/* Mobile Compact Category Selector Menu */}
                <div className={`projects-mobile-menu ${mobileMenuOpen ? 'open' : ''}`} ref={mobileMenuRef}>
                    <button
                        type="button"
                        className="projects-mobile-trigger"
                        aria-expanded={mobileMenuOpen}
                        aria-haspopup="listbox"
                        aria-label="Filter projects by category"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                    >
                        <span className="projects-mobile-current">
                            <span className="projects-mobile-icon" aria-hidden="true">{activeTabMeta.icon}</span>
                            <span className="projects-mobile-label">{activeTabMeta.text}</span>
                            <span className="project-filter-badge projects-mobile-count">{getCount(activeTabMeta.id)}</span>
                        </span>
                        <span className="projects-mobile-action">
                            <span className="projects-mobile-hint">{mobileMenuOpen ? 'Close' : 'Switch'}</span>
                            <ChevronDown size={16} className={`projects-mobile-chevron ${mobileMenuOpen ? 'rotated' : ''}`} aria-hidden="true" />
                        </span>
                    </button>

                    {mobileMenuOpen && (
                        <div className="projects-mobile-dropdown" role="listbox" aria-label="Project categories">
                            {filterTabs.map((tab) => {
                                const isActive = activeFilter === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        role="option"
                                        aria-selected={isActive}
                                        className={`projects-mobile-option ${isActive ? 'active' : ''}`}
                                        onClick={() => handleSelectCategory(tab.id)}
                                    >
                                        <span className="projects-mobile-option-left">
                                            <span className="projects-mobile-icon" aria-hidden="true">{tab.icon}</span>
                                            <span className="projects-mobile-option-label">{tab.text}</span>
                                        </span>
                                        <span className="projects-mobile-option-right">
                                            <span className="project-filter-badge">{getCount(tab.id)}</span>
                                            {isActive && <Check size={15} className="projects-mobile-check" aria-hidden="true" />}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {activeFilter === 'all' ? (
                    <div className="projects-sections-stack">
                        {groupedSections.map((section) => (
                            <div key={section.id} id={`projects-${section.id}`} className="project-group">
                                <div className="project-group-header">
                                    <div className="project-group-title-wrap">
                                        <span className="project-group-icon" aria-hidden="true">{section.icon}</span>
                                        <div>
                                            <div className="project-group-title-row">
                                                <h3 className="project-group-title">{section.label}</h3>
                                                <span className="project-group-count">{section.projects.length}</span>
                                            </div>
                                            <p className="project-group-subtitle">{section.subtitle}</p>
                                        </div>
                                    </div>
                                    <div className="project-group-divider" aria-hidden="true"></div>
                                    <button
                                        type="button"
                                        className="project-group-action"
                                        onClick={() => setActiveFilter(section.id)}
                                    >
                                        {`Focus ${section.label} →`}
                                    </button>
                                </div>
                                <div className="projects-grid">
                                    {section.projects.map((project, index) => (
                                        <ProjectCard key={(project.repoName || project.title) + index} project={project} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="project-group">
                        {activeSectionMeta && (
                            <div className="project-group-header">
                                <div className="project-group-title-wrap">
                                    <span className="project-group-icon" aria-hidden="true">{activeSectionMeta.icon}</span>
                                    <div>
                                        <div className="project-group-title-row">
                                            <h3 className="project-group-title">{activeSectionMeta.label}</h3>
                                            <span className="project-group-count">{filteredProjects.length}</span>
                                        </div>
                                        <p className="project-group-subtitle">{activeSectionMeta.subtitle}</p>
                                    </div>
                                </div>
                                <div className="project-group-divider" aria-hidden="true"></div>
                                <button
                                    type="button"
                                    className="project-group-action"
                                    onClick={() => setActiveFilter('all')}
                                >
                                    &larr; All Categories
                                </button>
                            </div>
                        )}
                        <div className="projects-grid">
                            {filteredProjects.map((project, index) => (
                                <ProjectCard key={(project.repoName || project.title) + index} project={project} />
                            ))}
                        </div>
                    </div>
                )}

                <div className="text-center" style={{ marginTop: '3.25rem' }}>
                    <a href={GITHUB_REPOS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                        Explore More Repositories on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
