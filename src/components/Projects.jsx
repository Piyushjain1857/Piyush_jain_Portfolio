import React, { useState, useMemo, useEffect } from 'react';
import { GitHub, ExternalLink, Play, Star, GitBranch, RefreshCw, Search } from 'react-feather';
import useTilt from '../hooks/useTilt';
import {
    GITHUB_REPOS_URL,
    getLangColor,
    getRepoDescription,
    buildFallbackImageSvg,
    mergeProjectsWithGitHub,
    getInitialGitHubRepos,
    fetchAllGitHubRepos
} from '../data/githubProjects';

function ProjectCard({ project }) {
    const tiltRef = useTilt();

    return (
        <div ref={tiltRef} className="project-card tilt-card">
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
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tech">
                    {project.tech.map((t, idx) => (
                        <a key={idx} href={t.url} target="_blank" rel="noopener noreferrer">{t.name}</a>
                    ))}
                </div>
                <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="View Source Code">
                        <GitHub size={18} />
                    </a>
                    {project.demo && project.demo !== '#' && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Live Demo" title="Open Live Project">
                            {project.category.includes('Game') || project.category.includes('AR') ? <Play size={18} /> : <ExternalLink size={18} />}
                        </a>
                    )}
                    {typeof project.stars === 'number' && project.stars > 0 && (
                        <span className="project-repo-stat" title="GitHub Stars">
                            <Star size={14} /> {project.stars}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}

function GitHubRepoCard({ repo }) {
    const updatedLabel = repo.updated_at
        ? new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        : '';

    return (
        <div className="gh-repo-card">
            <div className="gh-repo-header">
                <div className="gh-repo-title-wrap">
                    <GitHub size={16} className="gh-repo-icon" />
                    <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gh-repo-name"
                        title={repo.name}
                    >
                        {repo.name}
                    </a>
                </div>
                <span className={`gh-repo-badge ${repo.fork ? 'fork' : 'source'}`}>
                    {repo.fork ? 'Fork' : 'Source'}
                </span>
            </div>

            <p className="gh-repo-desc">{getRepoDescription(repo)}</p>

            {Array.isArray(repo.topics) && repo.topics.length > 0 && (
                <div className="gh-repo-topics">
                    {repo.topics.slice(0, 4).map((topic) => (
                        <span key={topic} className="gh-repo-topic">{topic}</span>
                    ))}
                </div>
            )}

            <div className="gh-repo-footer">
                <div className="gh-repo-meta">
                    {repo.language && (
                        <span className="gh-repo-lang">
                            <span
                                className="gh-repo-lang-dot"
                                style={{ backgroundColor: getLangColor(repo.language) }}
                            ></span>
                            {repo.language}
                        </span>
                    )}
                    <span className="gh-repo-metric" title="Stars">
                        <Star size={13} /> {repo.stargazers_count || 0}
                    </span>
                    <span className="gh-repo-metric" title="Forks">
                        <GitBranch size={13} /> {repo.forks_count || 0}
                    </span>
                    {updatedLabel && <span className="gh-repo-updated">{updatedLabel}</span>}
                </div>

                <div className="gh-repo-actions">
                    {repo.homepage && repo.homepage.trim() && (
                        <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gh-repo-action-link"
                            title="Open Live Demo"
                            aria-label={`Live demo for ${repo.name}`}
                        >
                            <ExternalLink size={15} />
                        </a>
                    )}
                    <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gh-repo-action-link"
                        title="View Repository"
                        aria-label={`GitHub repository ${repo.name}`}
                    >
                        <GitHub size={15} />
                    </a>
                </div>
            </div>
        </div>
    );
}

function matchesFilter(project, filterId) {
    const cat = project.category || '';
    if (filterId === 'all') return true;
    if (filterId === 'games') return cat.includes('Game') || cat.includes('AR');
    if (filterId === 'ai') return cat.includes('AI') || cat.includes('Machine Learning') || cat.includes('Security');
    if (filterId === 'web') {
        return (
            cat.includes('Full-Stack') ||
            cat.includes('Web') ||
            cat.includes('React / Vite') ||
            cat.includes('Healthcare') ||
            cat.includes('Entertainment')
        );
    }
    if (filterId === 'systems') {
        return cat.includes('Systems') || cat.includes('Hardware') || cat.includes('DevTools');
    }
    if (filterId === 'ui') {
        return (cat.includes('HTML') || cat.includes('UI')) && !cat.includes('Game');
    }
    return true;
}

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [repoState, setRepoState] = useState(() => getInitialGitHubRepos());
    const [isSyncing, setIsSyncing] = useState(false);
    const [syncError, setSyncError] = useState(null);
    const [repoSearch, setRepoSearch] = useState('');
    const [repoLangFilter, setRepoLangFilter] = useState('All');
    const [repoTypeFilter, setRepoTypeFilter] = useState('all');

    useEffect(() => {
        let mounted = true;
        const syncRepos = async () => {
            try {
                const fresh = await fetchAllGitHubRepos();
                if (mounted && fresh?.repos?.length > 0) {
                    setRepoState(fresh);
                    setSyncError(null);
                }
            } catch (err) {
                if (mounted) {
                    console.log('GitHub API rate-limited or offline; displaying verified snapshot:', err.message);
                }
            }
        };
        syncRepos();
        return () => {
            mounted = false;
        };
    }, []);

    const handleSyncNow = async () => {
        if (isSyncing) return;
        setIsSyncing(true);
        setSyncError(null);
        try {
            const fresh = await fetchAllGitHubRepos({ forceRefresh: true });
            if (fresh?.repos?.length > 0) {
                setRepoState(fresh);
            }
        } catch (err) {
            console.warn('GitHub sync failed:', err?.message || err);
            setSyncError('GitHub API rate-limit reached. Showing verified repository snapshot.');
        } finally {
            setIsSyncing(false);
        }
    };

    const allProjects = useMemo(() => mergeProjectsWithGitHub(repoState.repos), [repoState.repos]);

    const filterTabs = [
        { id: 'all', label: 'All Projects' },
        { id: 'games', label: '🎮 Games & AR' },
        { id: 'ai', label: '🤖 AI & GenAI' },
        { id: 'web', label: '🌐 Full-Stack & Web' },
        { id: 'systems', label: '⚙️ Systems & Hardware' },
        { id: 'ui', label: '✨ UI & Design' },
        { id: 'github', label: '🐙 All GitHub Repos' }
    ];

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'github') return [];
        return allProjects.filter((p) => matchesFilter(p, activeFilter));
    }, [allProjects, activeFilter]);

    const availableLanguages = useMemo(() => {
        const counts = new Map();
        for (const repo of repoState.repos) {
            if (repo.language) {
                counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
            }
        }
        return ['All', ...Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).map(([lang]) => lang)];
    }, [repoState.repos]);

    const filteredGitHubRepos = useMemo(() => {
        const q = repoSearch.trim().toLowerCase();
        return repoState.repos.filter((repo) => {
            if (repoTypeFilter === 'source' && repo.fork) return false;
            if (repoTypeFilter === 'fork' && !repo.fork) return false;
            if (repoLangFilter !== 'All' && repo.language !== repoLangFilter) return false;
            if (q) {
                const desc = getRepoDescription(repo).toLowerCase();
                const name = repo.name.toLowerCase();
                const lang = (repo.language || '').toLowerCase();
                const topics = (repo.topics || []).join(' ').toLowerCase();
                if (!name.includes(q) && !desc.includes(q) && !lang.includes(q) && !topics.includes(q)) {
                    return false;
                }
            }
            return true;
        });
    }, [repoState.repos, repoSearch, repoLangFilter, repoTypeFilter]);

    const getCount = (id) => {
        if (id === 'github') return repoState.repos.length;
        return allProjects.filter((p) => matchesFilter(p, id)).length;
    };

    const sourceRepoCount = useMemo(
        () => repoState.repos.filter((r) => !r.fork).length,
        [repoState.repos]
    );
    const forkRepoCount = repoState.repos.length - sourceRepoCount;

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <h2 className="section-title"><span>03.</span> Projects</h2>

                {/* Filter Navigation */}
                <div className="projects-filter">
                    {filterTabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`project-filter-btn ${activeFilter === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveFilter(tab.id)}
                        >
                            <span>{tab.label}</span>
                            <span className="project-filter-badge">{getCount(tab.id)}</span>
                        </button>
                    ))}
                </div>

                {activeFilter === 'github' ? (
                    <div className="gh-repos-explorer">
                        <div className="gh-repos-toolbar">
                            <div className="gh-repos-status-row">
                                <div className="gh-repos-status">
                                    <span className={`gh-sync-dot ${repoState.source === 'live' ? 'live' : ''}`}></span>
                                    <span>
                                        {repoState.source === 'live'
                                            ? 'Live synced from GitHub'
                                            : repoState.source === 'cache'
                                                ? 'Cached from GitHub API'
                                                : 'Verified GitHub snapshot'}
                                        {' · '}
                                        Showing <strong>{filteredGitHubRepos.length}</strong> of{' '}
                                        <strong>{repoState.repos.length}</strong> repositories
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    className="gh-sync-btn"
                                    onClick={handleSyncNow}
                                    disabled={isSyncing}
                                >
                                    <RefreshCw size={14} className={isSyncing ? 'spin-icon' : ''} />
                                    <span>{isSyncing ? 'Syncing...' : 'Sync GitHub'}</span>
                                </button>
                            </div>

                            {syncError && <div className="gh-sync-note">{syncError}</div>}

                            <div className="gh-repos-controls">
                                <div className="gh-search-wrap">
                                    <Search size={15} className="gh-search-icon" />
                                    <input
                                        type="text"
                                        className="gh-search-input"
                                        value={repoSearch}
                                        onChange={(e) => setRepoSearch(e.target.value)}
                                        placeholder="Search all GitHub repositories by name, stack, or description..."
                                        aria-label="Search GitHub repositories"
                                    />
                                </div>

                                <div className="gh-type-pills">
                                    <button
                                        type="button"
                                        className={`gh-mini-pill ${repoTypeFilter === 'all' ? 'active' : ''}`}
                                        onClick={() => setRepoTypeFilter('all')}
                                    >
                                        All ({repoState.repos.length})
                                    </button>
                                    <button
                                        type="button"
                                        className={`gh-mini-pill ${repoTypeFilter === 'source' ? 'active' : ''}`}
                                        onClick={() => setRepoTypeFilter('source')}
                                    >
                                        Source ({sourceRepoCount})
                                    </button>
                                    <button
                                        type="button"
                                        className={`gh-mini-pill ${repoTypeFilter === 'fork' ? 'active' : ''}`}
                                        onClick={() => setRepoTypeFilter('fork')}
                                    >
                                        Forks ({forkRepoCount})
                                    </button>
                                </div>
                            </div>

                            <div className="gh-lang-pills">
                                {availableLanguages.map((lang) => (
                                    <button
                                        key={lang}
                                        type="button"
                                        className={`gh-mini-pill ${repoLangFilter === lang ? 'active' : ''}`}
                                        onClick={() => setRepoLangFilter(lang)}
                                    >
                                        {lang !== 'All' && (
                                            <span
                                                className="gh-repo-lang-dot"
                                                style={{ backgroundColor: getLangColor(lang) }}
                                            ></span>
                                        )}
                                        <span>{lang}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filteredGitHubRepos.length > 0 ? (
                            <div className="gh-repos-grid">
                                {filteredGitHubRepos.map((repo) => (
                                    <GitHubRepoCard key={repo.id || repo.name} repo={repo} />
                                ))}
                            </div>
                        ) : (
                            <div className="gh-repos-empty">
                                <p>No repositories match your current search or filters.</p>
                                <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() => {
                                        setRepoSearch('');
                                        setRepoLangFilter('All');
                                        setRepoTypeFilter('all');
                                    }}
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="projects-grid">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={(project.repoName || project.title) + index} project={project} />
                        ))}
                    </div>
                )}

                <div className="text-center" style={{ marginTop: '4rem' }}>
                    <a href={GITHUB_REPOS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                        View All {repoState.repos.length} Repositories on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
