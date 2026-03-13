import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

const Footer = ({ data }) => {
    const currentYear = new Date().getFullYear();

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const element = document.getElementById(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="footer-brand-name gradient-text">{data.name}</span>
                        <span className="footer-brand-tagline">Full Stack Developer</span>
                    </div>

                    <div className="footer-links">
                        {['home', 'about', 'skills', 'projects', 'contact'].map((link) => (
                            <a
                                key={link}
                                href={`#${link}`}
                                className="footer-link"
                                onClick={(e) => handleNavClick(e, link)}
                            >
                                {link.charAt(0).toUpperCase() + link.slice(1)}
                            </a>
                        ))}
                    </div>

                    <div className="footer-socials">
                        <a
                            href={data.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link"
                            aria-label="GitHub"
                        >
                            <FiGithub />
                        </a>
                        <a
                            href={data.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link"
                            aria-label="LinkedIn"
                        >
                            <FiLinkedin />
                        </a>
                        <a
                            href={`mailto:${data.email}`}
                            className="social-link"
                            aria-label="Email"
                        >
                            <FiMail />
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} {data.name}. Built with{' '}
                        <FiHeart style={{ display: 'inline', verticalAlign: 'middle', color: '#f43f5e' }} />{' '}
                        using React & Node.js
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
