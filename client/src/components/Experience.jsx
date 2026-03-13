import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Experience = ({ data }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section className="section" id="experience" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">
                        <span>💼</span> Experience
                    </div>
                    <h2 className="section-title">
                        Leadership & <span className="gradient-text">Roles</span>
                    </h2>
                    <p className="section-subtitle">
                        Positions of responsibility and community involvement
                    </p>
                </motion.div>

                <div className="experience-grid">
                    {data.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            className="glass-card experience-card"
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="experience-header">
                                <span className="experience-emoji">{exp.icon}</span>
                                <div className="experience-meta">
                                    <h3 className="experience-title">{exp.title}</h3>
                                    <p className="experience-org">{exp.organization}</p>
                                </div>
                            </div>
                            <span className="experience-period">{exp.period}</span>
                            <p className="experience-desc">{exp.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
