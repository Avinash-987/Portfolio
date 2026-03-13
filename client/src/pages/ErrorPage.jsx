import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiArrowLeft, FiRefreshCw } from 'react-icons/fi';

const ErrorPage = () => {
    const navigate = useNavigate();
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const glitchLetters = '404'.split('');

    return (
        <div className="error-page">
            {/* Animated background shapes */}
            <div className="error-decoration">
                <motion.div
                    className="shape"
                    animate={{
                        x: mousePos.x * 2,
                        y: mousePos.y * 2,
                        rotate: 360,
                    }}
                    transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' } }}
                    style={{ top: '10%', left: '5%', width: 200, height: 200 }}
                />
                <motion.div
                    className="shape"
                    animate={{
                        x: mousePos.x * -1.5,
                        y: mousePos.y * -1.5,
                        rotate: -360,
                    }}
                    transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' } }}
                    style={{ top: '60%', right: '10%', width: 150, height: 150 }}
                />
                <motion.div
                    className="shape"
                    animate={{
                        x: mousePos.x * 1,
                        y: mousePos.y * 1,
                    }}
                    style={{ bottom: '15%', left: '20%', width: 100, height: 100 }}
                />
            </div>

            {/* Grid background */}
            <div className="hero-grid" />

            <motion.div
                className="error-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                {/* Animated 404 */}
                <motion.div
                    className="error-code"
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '4px',
                    }}
                >
                    {glitchLetters.map((letter, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, y: -100, rotateX: -90 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: i * 0.15,
                                type: 'spring',
                                bounce: 0.4,
                            }}
                            whileHover={{
                                scale: 1.2,
                                color: '#06b6d4',
                                transition: { duration: 0.2 },
                            }}
                            style={{ display: 'inline-block', cursor: 'default' }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </motion.div>

                <motion.h1
                    className="error-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    Oops! Page Not Found
                </motion.h1>

                <motion.p
                    className="error-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    The page you're looking for seems to have wandered off into the digital void.
                    Don't worry — let's get you back on track!
                </motion.p>

                <motion.div
                    className="error-buttons"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                >
                    <Link to="/" className="btn btn-primary" id="error-go-home">
                        <FiHome /> Go Home
                    </Link>
                    <button
                        className="btn btn-outline"
                        onClick={() => navigate(-1)}
                        id="error-go-back"
                    >
                        <FiArrowLeft /> Go Back
                    </button>
                    <button
                        className="btn btn-outline"
                        onClick={() => window.location.reload()}
                        id="error-refresh"
                    >
                        <FiRefreshCw /> Refresh
                    </button>
                </motion.div>

                {/* Fun ASCII art */}
                <motion.div
                    style={{
                        marginTop: '48px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--text-tertiary)',
                        lineHeight: 1.4,
                        whiteSpace: 'pre',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                >
                    {`    ╔══════════════════════════╗
    ║   ERROR 404             ║
    ║   Page not in database  ║
    ║   Status: Lost in space ║
    ╚══════════════════════════╝`}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default ErrorPage;
