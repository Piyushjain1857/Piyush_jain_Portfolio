import React, { useState, useEffect } from 'react';
import { Sun, Moon, Zap, Feather as FeatherIcon, Menu, X } from 'react-feather';

export default function Navbar({ theme, setTheme }) {
    const [themeMenuOpen, setThemeMenuOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrollWidth, setScrollWidth] = useState(0);
    const [activeLink, setActiveLink] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
            setScrollWidth(scrolled);

            const sections = document.querySelectorAll('main section[id]');
            let current = 'home';
            sections.forEach((section) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop - sectionHeight / 3) {
                    current = section.getAttribute('id');
                }
            });
            setActiveLink(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleThemeMenu = (e) => {
        e.stopPropagation();
        setThemeMenuOpen((prev) => !prev);
    };

    useEffect(() => {
        const closeThemeMenu = () => setThemeMenuOpen(false);
        document.addEventListener('click', closeThemeMenu);
        return () => document.removeEventListener('click', closeThemeMenu);
    }, []);

    const handleThemeChange = (newTheme) => {
        setTheme(newTheme);
        setThemeMenuOpen(false);
    };

    const getThemeIcon = (themeName) => {
        switch (themeName) {
            case 'light': return <Sun size={16} aria-hidden="true" />;
            case 'cyberpunk': return <Zap size={16} aria-hidden="true" />;
            case 'forest': return <FeatherIcon size={16} aria-hidden="true" />;
            default: return <Moon size={16} aria-hidden="true" />;
        }
    };

    const navItems = [
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' },
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'terminal', label: 'Terminal' },
        { id: 'contact', label: 'Contact' }
    ];

    return (
        <header className="glass-nav" id="navbar">
            <nav className="nav-container" aria-label="Primary navigation">
                <a href="#home" className="nav-logo" onClick={() => setMobileMenuOpen(false)}>
                    Piyush<span>.</span>
                </a>

                <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    {navItems.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`nav-link ${activeLink === item.id ? 'active' : ''}`}
                            aria-current={activeLink === item.id ? 'page' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-link mobile-resume-link"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Resume &nearr;
                    </a>
                </div>

                <div className="nav-actions">
                    <div className={`theme-switcher ${themeMenuOpen ? 'active' : ''}`}>
                        <button
                            type="button"
                            id="theme-toggle"
                            className="btn btn-outline btn-sm theme-toggle-btn"
                            aria-label="Switch color theme"
                            aria-expanded={themeMenuOpen}
                            aria-haspopup="menu"
                            onClick={toggleThemeMenu}
                        >
                            {getThemeIcon(theme)}
                        </button>
                        <div className="theme-menu" id="theme-menu" role="menu">
                            <button
                                type="button"
                                role="menuitemradio"
                                aria-checked={theme === 'dark'}
                                className={`theme-option ${theme === 'dark' ? 'active' : ''}`}
                                onClick={() => handleThemeChange('dark')}
                            >
                                <Moon size={14} aria-hidden="true" /> Dark
                            </button>
                            <button
                                type="button"
                                role="menuitemradio"
                                aria-checked={theme === 'light'}
                                className={`theme-option ${theme === 'light' ? 'active' : ''}`}
                                onClick={() => handleThemeChange('light')}
                            >
                                <Sun size={14} aria-hidden="true" /> Light
                            </button>
                            <button
                                type="button"
                                role="menuitemradio"
                                aria-checked={theme === 'cyberpunk'}
                                className={`theme-option ${theme === 'cyberpunk' ? 'active' : ''}`}
                                onClick={() => handleThemeChange('cyberpunk')}
                            >
                                <Zap size={14} aria-hidden="true" /> Cyberpunk
                            </button>
                            <button
                                type="button"
                                role="menuitemradio"
                                aria-checked={theme === 'forest'}
                                className={`theme-option ${theme === 'forest' ? 'active' : ''}`}
                                onClick={() => handleThemeChange('forest')}
                            >
                                <FeatherIcon size={14} aria-hidden="true" /> Forest
                            </button>
                        </div>
                    </div>

                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm nav-resume-desktop">
                        Resume
                    </a>

                    <button
                        type="button"
                        id="mobile-menu-btn"
                        className="mobile-menu-btn"
                        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileMenuOpen}
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                    >
                        {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                    </button>
                </div>
            </nav>
            <div className="scroll-progress-bar" id="scroll-progress" style={{ width: `${scrollWidth}%` }} aria-hidden="true"></div>
        </header>
    );
}
