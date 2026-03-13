import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Update active section
            const sections = navItems.map(item => item.href.replace('#', ''));
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i]);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= 150) {
                        setActiveSection(sections[i]);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);

        if (location.pathname !== '/') {
            window.location.href = '/' + href;
            return;
        }

        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <>
            <motion.nav
                className={`navbar ${scrolled ? 'scrolled' : ''}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <div className="container">
                    <Link to="/" className="nav-logo" id="nav-logo">
                        <div className="logo-icon">A</div>
                        <span className="gradient-text">Avinash</span>
                    </Link>

                    <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className={`nav-link ${activeSection === item.href.replace('#', '') ? 'active' : ''}`}
                                onClick={(e) => handleNavClick(e, item.href)}
                                id={`nav-${item.label.toLowerCase()}`}
                            >
                                {item.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="btn btn-primary nav-cta"
                            onClick={(e) => handleNavClick(e, '#contact')}
                            id="nav-hire-me"
                        >
                            Hire Me
                        </a>
                    </div>

                    <div className="nav-actions">
                        <motion.button
                            className="theme-toggle"
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            id="theme-toggle"
                            whileTap={{ scale: 0.9, rotate: 180 }}
                            transition={{ duration: 0.3 }}
                        >
                            <motion.div
                                key={theme}
                                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                                transition={{ duration: 0.3 }}
                            >
                                {theme === 'dark' ? <FiSun /> : <FiMoon />}
                            </motion.div>
                        </motion.button>

                        <button
                            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                            id="menu-toggle"
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>
            </motion.nav>

            <div
                className={`nav-overlay ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(false)}
            />
        </>
    );
};

export default Navbar;
