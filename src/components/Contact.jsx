import React, { useState } from 'react';
import { Mail, Phone, Send, Linkedin, CheckCircle } from 'react-feather';

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        window.location.href = `mailto:Piyushjain1857@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;

        setSubmitted(true);
        form.reset();
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <div className="section-header-block reveal">
                    <span className="section-eyebrow">06 / Connect</span>
                    <h2 className="section-title">Get In Touch</h2>
                </div>

                <div className="contact-grid reveal">
                    <div className="contact-info">
                        <h3>Let&apos;s build something meaningful.</h3>
                        <p>
                            I&apos;m open to software engineering internships, full-stack collaborations, and AI/ML projects.
                            Send a note directly or reach out through any channel below.
                        </p>

                        <div className="contact-methods">
                            <a
                                href="mailto:Piyushjain1857@gmail.com"
                                className="contact-method"
                            >
                                <span className="contact-method-icon" aria-hidden="true">
                                    <Mail size={18} />
                                </span>
                                <div>
                                    <h4>Email</h4>
                                    <span>Piyushjain1857@gmail.com</span>
                                </div>
                            </a>
                            <a
                                href="tel:+918595850153"
                                className="contact-method"
                            >
                                <span className="contact-method-icon" aria-hidden="true">
                                    <Phone size={18} />
                                </span>
                                <div>
                                    <h4>Phone</h4>
                                    <span>+91 8595850153</span>
                                </div>
                            </a>
                            <a
                                href="https://linkedin.com/in/piyushjain1857"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-method"
                            >
                                <span className="contact-method-icon" aria-hidden="true">
                                    <Linkedin size={18} />
                                </span>
                                <div>
                                    <h4>LinkedIn</h4>
                                    <span>linkedin.com/in/piyushjain1857</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                        onInput={() => {
                            if (submitted) setSubmitted(false);
                        }}
                    >
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                autoComplete="name"
                                required
                                placeholder="Your name"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                autoComplete="email"
                                inputMode="email"
                                required
                                placeholder="you@domain.com"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                required
                                placeholder="Tell me about the role, project, or timeline..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                        >
                            <span>Compose Email</span>
                            <Send size={15} aria-hidden="true" />
                        </button>

                        {submitted && (
                            <p className="form-status-note" role="status" aria-live="polite">
                                <CheckCircle size={15} aria-hidden="true" />
                                <span>Opening your email client with the drafted message.</span>
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
