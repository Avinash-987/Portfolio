import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Certifications = ({ data }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section className="section" id="certifications" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">
                        <span>🏅</span> Certifications
                    </div>
                    <h2 className="section-title">
                        Professional <span className="gradient-text">Certifications</span>
                    </h2>
                    <p className="section-subtitle">
                        Credentials and certifications that validate my expertise
                    </p>
                </motion.div>

                <div className="certs-grid">
                    {data.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            className="glass-card cert-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                            whileHover={{ scale: 1.03 }}
                        >
                            <span className="cert-icon">{cert.icon}</span>
                            <div className="cert-info">
                                <h3 className="cert-title">{cert.title}</h3>
                                <p className="cert-issuer">{cert.issuer}</p>
                                <span className="cert-category-tag">{cert.category}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
