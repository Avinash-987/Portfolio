import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiMapPin, FiSend, FiLinkedin, FiGithub } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';

const Contact = ({ data }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [sending, setSending] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const result = await res.json();

            if (res.ok) {
                toast.success(result.message || 'Message sent successfully!', {
                    style: {
                        background: '#1a1a3e',
                        color: '#f1f5f9',
                        border: '1px solid rgba(99, 102, 241, 0.3)',
                    },
                    iconTheme: { primary: '#10b981', secondary: '#fff' },
                });
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                toast.error(result.error || 'Failed to send message', {
                    style: {
                        background: '#1a1a3e',
                        color: '#f1f5f9',
                        border: '1px solid rgba(244, 63, 94, 0.3)',
                    },
                });
            }
        } catch (err) {
            toast.error('Network error. Please try again later.', {
                style: {
                    background: '#1a1a3e',
                    color: '#f1f5f9',
                    border: '1px solid rgba(244, 63, 94, 0.3)',
                },
            });
        } finally {
            setSending(false);
        }
    };

    return (
        <section className="section" id="contact" ref={ref}>
            <Toaster position="top-right" />
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">
                        <span>✉️</span> Contact
                    </div>
                    <h2 className="section-title">
                        Get In <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="section-subtitle">
                        Have a project in mind or want to collaborate? Let's talk!
                    </p>
                </motion.div>

                <div className="contact-content">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p className="contact-info-text">
                            I'm always open to discussing new projects, creative ideas, or
                            opportunities to be part of something amazing. Let's connect and
                            build something great together!
                        </p>

                        <div className="contact-methods">
                            <a href={`mailto:${data.email}`} className="contact-method" id="contact-email">
                                <span className="contact-method-icon"><FiMail /></span>
                                <span className="contact-method-info">
                                    <span className="contact-method-label">Email</span>
                                    <span className="contact-method-value">{data.email}</span>
                                </span>
                            </a>

                            <a href={`tel:${data.phone}`} className="contact-method" id="contact-phone">
                                <span className="contact-method-icon"><FiPhone /></span>
                                <span className="contact-method-info">
                                    <span className="contact-method-label">Phone</span>
                                    <span className="contact-method-value">{data.phone}</span>
                                </span>
                            </a>

                            <div className="contact-method">
                                <span className="contact-method-icon"><FiMapPin /></span>
                                <span className="contact-method-info">
                                    <span className="contact-method-label">Location</span>
                                    <span className="contact-method-value">{data.location}</span>
                                </span>
                            </div>

                            <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className="contact-method" id="contact-linkedin">
                                <span className="contact-method-icon"><FiLinkedin /></span>
                                <span className="contact-method-info">
                                    <span className="contact-method-label">LinkedIn</span>
                                    <span className="contact-method-value">Connect with me</span>
                                </span>
                            </a>

                            <a href={data.github} target="_blank" rel="noopener noreferrer" className="contact-method" id="contact-github">
                                <span className="contact-method-icon"><FiGithub /></span>
                                <span className="contact-method-info">
                                    <span className="contact-method-label">GitHub</span>
                                    <span className="contact-method-value">View my repos</span>
                                </span>
                            </a>
                        </div>
                    </motion.div>

                    <motion.form
                        className="contact-form"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-input"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                className="form-input"
                                placeholder="Project Collaboration"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-textarea"
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary form-submit"
                            disabled={sending}
                            id="contact-submit"
                        >
                            {sending ? (
                                'Sending...'
                            ) : (
                                <>
                                    Send Message <FiSend />
                                </>
                            )}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
