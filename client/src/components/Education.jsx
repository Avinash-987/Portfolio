import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Education = ({ data }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section className="section" id="education" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">
                        <span>📚</span> Education
                    </div>
                    <h2 className="section-title">
                        Academic <span className="gradient-text">Journey</span>
                    </h2>
                    <p className="section-subtitle">
                        My educational background and academic achievements
                    </p>
                </motion.div>

                <div className="education-timeline">
                    {data.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className="education-item"
                            initial={{ opacity: 0, x: -40 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="education-icon">{item.icon}</div>
                            <div className="glass-card education-card">
                                <span className="education-period">{item.period}</span>
                                <h3 className="education-degree">{item.degree}</h3>
                                <p className="education-institution">{item.institution}</p>
                                <span className="education-grade">🏆 {item.grade}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
