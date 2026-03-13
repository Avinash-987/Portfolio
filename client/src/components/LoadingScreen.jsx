import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <motion.div
            className="loading-screen"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
            <motion.div
                className="loading-logo"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
            >
                A
            </motion.div>
            <motion.p
                style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.2rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '24px',
                    fontWeight: 500,
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                Avinash Kumar
            </motion.p>
            <div className="loading-bar">
                <div className="loading-bar-fill" />
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
