import React, { useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Dashboard from './components/Dashboard';
import Terminal from './components/Terminal';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

export default function App() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('portfolio-theme') || 'dark';
    });
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
        typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = (e) => setPrefersReducedMotion(e.matches);
        mediaQuery.addEventListener('change', onChange);
        return () => mediaQuery.removeEventListener('change', onChange);
    }, []);

    // Set html element data-theme attribute when theme changes
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    // IntersectionObserver for reveal animation (supports anchor jumps and HMR)
    useEffect(() => {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01, rootMargin: "0px 0px -20px 0px" });

        const observeReveals = () => {
            const revealElements = document.querySelectorAll('.reveal:not(.active)');
            revealElements.forEach(el => {
                if (prefersReducedMotion) {
                    el.classList.add('active');
                    return;
                }
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    el.classList.add('active');
                } else {
                    revealObserver.observe(el);
                }
            });
        };

        const timer = setTimeout(observeReveals, 50);
        const mutationObserver = new MutationObserver(observeReveals);
        mutationObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            clearTimeout(timer);
            revealObserver.disconnect();
            mutationObserver.disconnect();
        };
    }, [prefersReducedMotion]);

    return (
        <ReactLenis root options={{ smoothWheel: !prefersReducedMotion }}>
            <a href="#main-content" className="skip-link">Skip to main content</a>
            <div className="noise-overlay" aria-hidden="true"></div>

            <Navbar theme={theme} setTheme={setTheme} />

            <main id="main-content" tabIndex={-1}>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Dashboard />
                <Terminal />
                <Contact />
            </main>

            <Chatbot />
            <Footer />
        </ReactLenis>
    );
}
