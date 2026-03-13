import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = ({ data }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section className="section" id="skills" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">
                        <span>{'{'}</span> Skills <span>{'}'}</span>
                    </div>
                    <h2 className="section-title">
                        My <span className="gradient-text">Tech Stack</span>
                    </h2>
                    <p className="section-subtitle">
                        Technologies and tools I work with to bring ideas to life
                    </p>
                </motion.div>

                <div className="skills-grid">
                    {data.map((category, catIndex) => (
                        <motion.div
                            key={category.category}
                            className="glass-card skill-card"
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                        >
                            <div className="skill-card-header">
                                <span className="skill-card-icon">{category.icon}</span>
                                <h3 className="skill-card-title">{category.category}</h3>
                            </div>

                            {category.items.map((skill, skillIndex) => (
                                <div key={skill.name} className="skill-item">
                                    <div className="skill-info">
                                        <span className="skill-name">{skill.name}</span>
                                        <span className="skill-percentage">{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar">
                                        <motion.div
                                            className="skill-bar-fill"
                                            initial={{ width: 0 }}
                                            animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                                            transition={{
                                                duration: 1.2,
                                                delay: catIndex * 0.1 + skillIndex * 0.08,
                                                ease: 'easeOut',
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
