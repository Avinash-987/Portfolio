import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Stats = ({ data }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

    return (
        <section className="stats-bar" ref={ref}>
            <div className="container">
                <div className="stats-grid">
                    {data.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            className="stat-item"
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="stat-icon">{stat.icon}</div>
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
