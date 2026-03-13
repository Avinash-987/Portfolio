import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = ({ data }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    const codeLines = [
        { num: 1, content: <><span className="code-keyword">const</span> <span className="code-property">developer</span> <span className="code-bracket">=</span> <span className="code-bracket">{'{'}</span></> },
        { num: 2, content: <>&nbsp;&nbsp;<span className="code-property">name</span>: <span className="code-string">"Avinash Kumar"</span>,</> },
        { num: 3, content: <>&nbsp;&nbsp;<span className="code-property">role</span>: <span className="code-string">"Full Stack Developer"</span>,</> },
        { num: 4, content: <>&nbsp;&nbsp;<span className="code-property">skills</span>: [<span className="code-string">"React"</span>, <span className="code-string">"Node"</span>, <span className="code-string">"MongoDB"</span>],</> },
        { num: 5, content: <>&nbsp;&nbsp;<span className="code-property">passion</span>: <span className="code-string">"Building scalable apps"</span>,</> },
        { num: 6, content: <>&nbsp;&nbsp;<span className="code-property">education</span>: <span className="code-string">"B.Tech CSE"</span>,</> },
        { num: 7, content: <>&nbsp;&nbsp;<span className="code-property">available</span>: <span className="code-keyword">true</span>,</> },
        { num: 8, content: <><span className="code-bracket">{'}'}</span>;</> },
        { num: 9, content: <><span className="code-comment">// Let's build something amazing!</span></> },
    ];

    return (
        <section className="section" id="about" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">
                        <span>{'<'}</span> About Me <span>{'/>'}</span>
                    </div>
                    <h2 className="section-title">
                        Get To Know <span className="gradient-text">Me</span>
                    </h2>
                    <p className="section-subtitle">
                        A passionate developer dedicated to building innovative solutions
                    </p>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>{data.about}</p>
                        <p>
                            I'm deeply interested in Software Development, Backend Systems, and building
                            Scalable Applications. I actively practice DSA and contribute to open-source
                            projects on GitHub.
                        </p>

                        <div className="about-highlights">
                            {data.aboutHighlights.map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    className="about-highlight-item"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                                >
                                    <span className="icon">{item.icon}</span>
                                    <span className="info">
                                        <span className="label">{item.label}</span>
                                        <span className="value">{item.value}</span>
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-image-wrapper"
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <div className="about-code-block">
                            <div className="code-header">
                                <span className="code-dot red"></span>
                                <span className="code-dot yellow"></span>
                                <span className="code-dot green"></span>
                                <span className="code-title">developer.js</span>
                            </div>
                            {codeLines.map((line, index) => (
                                <motion.div
                                    key={line.num}
                                    className="code-line"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={inView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.3, delay: 0.5 + index * 0.08 }}
                                >
                                    <span className="code-number">{line.num}</span>
                                    <span>{line.content}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
