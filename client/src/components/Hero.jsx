import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';

const Hero = ({ data }) => {
    return (
        <section className="hero" id="home">
            <div className="hero-grid" />
            <div className="container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <motion.div
                        className="hero-badge"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <span className="pulse" />
                        Available for opportunities
                    </motion.div>

                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        {'// Hello, World! I\'m'}
                    </motion.p>

                    <motion.h1
                        className="hero-name gradient-text"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                    >
                        {data.name}
                    </motion.h1>

                    <div className="hero-role">
                        <TypeAnimation
                            sequence={[
                                'Full Stack Developer',
                                2000,
                                'MERN Stack Developer',
                                2000,
                                'Problem Solver',
                                2000,
                                'Backend Enthusiast',
                                2000,
                                'Software Engineer',
                                2000,
                            ]}
                            wrapper="span"
                            speed={40}
                            repeat={Infinity}
                            cursor={true}
                        />
                    </div>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        {data.tagline}. Passionate about crafting high-performance web applications
                        with clean code and exceptional user experiences.
                    </motion.p>

                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                    >
                        <a href="#projects" className="btn btn-primary" id="hero-view-work"
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            View My Work <FiArrowRight />
                        </a>
                        <a href="#contact" className="btn btn-outline" id="hero-contact"
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Get In Touch
                        </a>
                    </motion.div>

                    <motion.div
                        className="hero-socials"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                    >
                        <a
                            href={data.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link"
                            aria-label="GitHub"
                            id="hero-github"
                        >
                            <FiGithub />
                        </a>
                        <a
                            href={data.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="social-link"
                            aria-label="LinkedIn"
                            id="hero-linkedin"
                        >
                            <FiLinkedin />
                        </a>
                        <a
                            href={`mailto:${data.email}`}
                            className="social-link"
                            aria-label="Email"
                            id="hero-email"
                        >
                            <FiMail />
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <div className="hero-avatar-wrapper">
                        <div className="hero-avatar-ring" />
                        <div className="hero-avatar">
                            <img
                                src="/avipic.png"
                                alt="Avinash Kumar"
                                className="hero-photo"
                            />
                        </div>

                        <motion.div
                            className="floating-badge"
                            animate={{ y: [-5, 5, -5] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <span className="badge-icon">🚀</span>
                            <span className="badge-text">
                                <span className="badge-label">Projects</span>
                                <span className="badge-value">5+ Built</span>
                            </span>
                        </motion.div>

                        <motion.div
                            className="floating-badge"
                            animate={{ y: [5, -5, 5] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                        >
                            <span className="badge-icon">⚡</span>
                            <span className="badge-text">
                                <span className="badge-label">DSA</span>
                                <span className="badge-value">300+ Solved</span>
                            </span>
                        </motion.div>

                        <motion.div
                            className="floating-badge"
                            animate={{ y: [-5, 5, -5] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                        >
                            <span className="badge-icon">📜</span>
                            <span className="badge-text">
                                <span className="badge-label">Certs</span>
                                <span className="badge-value">9+ Earned</span>
                            </span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
