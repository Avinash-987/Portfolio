const express = require('express');
const router = express.Router();

// Portfolio data endpoint — serves all portfolio content
router.get('/', (req, res) => {
    const portfolioData = {
        personal: {
            name: 'Avinash Kumar',
            title: 'Full Stack Developer',
            tagline: 'Building Scalable Applications & Crafting Digital Experiences',
            email: 'avinashom777jaadu@gmail.com',
            phone: '+91-7903236736',
            location: 'India',
            linkedin: 'https://linkedin.com/in/avinash-kumar-a93b13328',
            github: 'https://github.com/Avinash-987',
            resumeUrl: '/resume.pdf',
            about: `I'm a passionate Computer Science student at Vignan's Foundation for Science, Technology and Research, with a strong foundation in full-stack development, data structures & algorithms, and building scalable applications. I thrive on turning complex problems into elegant, user-friendly solutions. Currently pursuing my B.Tech with an expected graduation in May 2026, I'm actively building projects and sharpening my skills for a career in software development.`,
        },
        education: [
            {
                id: 1,
                degree: 'B.Tech in Computer Science and Engineering',
                institution: "Vignan's Foundation for Science, Technology and Research",
                location: 'Guntur, India',
                period: '2022 — 2026 (Expected)',
                grade: 'CGPA: 7.51 / 10',
                icon: '🎓',
            },
            {
                id: 2,
                degree: 'Senior Secondary (Class XII)',
                institution: 'Dr. G.L. Dutta D.A.V. Public School',
                period: '2020 — 2022',
                grade: '85%',
                icon: '📚',
            },
            {
                id: 3,
                degree: 'Secondary (Class X)',
                institution: 'Dr. G.L. Dutta D.A.V. Public School',
                period: '2018 — 2020',
                grade: '89%',
                icon: '🏫',
            },
        ],
        skills: [
            {
                category: 'Programming Languages',
                icon: '💻',
                items: [
                    { name: 'C', level: 80 },
                    { name: 'C++', level: 85 },
                    { name: 'Python', level: 88 },
                    { name: 'Java', level: 75 },
                    { name: 'JavaScript', level: 90 },
                ],
            },
            {
                category: 'Web Development',
                icon: '🌐',
                items: [
                    { name: 'HTML5', level: 95 },
                    { name: 'CSS3', level: 90 },
                    { name: 'React.js', level: 85 },
                    { name: 'Node.js', level: 80 },
                    { name: 'REST APIs', level: 82 },
                ],
            },
            {
                category: 'Databases',
                icon: '🗄️',
                items: [
                    { name: 'MySQL', level: 78 },
                    { name: 'MongoDB', level: 80 },
                ],
            },
            {
                category: 'Developer Tools',
                icon: '🛠️',
                items: [
                    { name: 'Git', level: 85 },
                    { name: 'GitHub', level: 88 },
                    { name: 'VS Code', level: 92 },
                    { name: 'Postman', level: 80 },
                    { name: 'Jupyter Notebook', level: 75 },
                ],
            },
            {
                category: 'Core CS',
                icon: '🧠',
                items: [
                    { name: 'DSA', level: 82 },
                    { name: 'OOP', level: 85 },
                    { name: 'OS', level: 78 },
                    { name: 'DBMS', level: 80 },
                    { name: 'Computer Networks', level: 76 },
                ],
            },
        ],
        projects: [
            {
                id: 1,
                title: 'Movie Recommender System',
                description: 'A content-based movie recommendation system using cosine similarity on movie metadata. Features an interactive web interface for real-time recommendations.',
                techStack: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy', 'TMDB API'],
                highlights: [
                    'Developed content-based recommendation using cosine similarity',
                    'Processed and analyzed large movie datasets for feature extraction',
                    'Integrated TMDB API for dynamic movie posters and metadata',
                    'Built interactive Streamlit web interface',
                    'Optimized similarity search for faster results',
                ],
                github: 'https://github.com/Avinash-987',
                category: 'Machine Learning',
                image: null,
            },
            {
                id: 2,
                title: 'Responsive Job Search Platform',
                description: 'A fully responsive job listing platform with dynamic filtering based on keywords and categories, optimized for all devices.',
                techStack: ['HTML', 'CSS', 'JavaScript'],
                highlights: [
                    'Built responsive job listing platform with dynamic filtering',
                    'Implemented modular UI components with optimized DOM operations',
                    'Designed mobile-first interface for cross-device usability',
                    'Implemented efficient client-side filtering',
                    'Dynamic content rendering with reduced overhead',
                ],
                github: 'https://github.com/Avinash-987',
                category: 'Web Development',
                image: null,
            },
        ],
        certifications: [
            {
                id: 1,
                title: 'Introduction to Networks',
                issuer: 'Cisco Networking Academy',
                icon: '🌐',
                category: 'Networking',
            },
            {
                id: 2,
                title: 'Switching, Routing & Wireless Essentials',
                issuer: 'Cisco Networking Academy',
                icon: '🔄',
                category: 'Networking',
            },
            {
                id: 3,
                title: 'Enterprise Networking, Security & Automation',
                issuer: 'Cisco Networking Academy',
                icon: '🔒',
                category: 'Networking',
            },
            {
                id: 4,
                title: 'Introduction to Cybersecurity',
                issuer: 'Cisco Networking Academy',
                icon: '🛡️',
                category: 'Security',
            },
            {
                id: 5,
                title: 'Python Essentials 1 & 2',
                issuer: 'Cisco Networking Academy',
                icon: '🐍',
                category: 'Programming',
            },
            {
                id: 6,
                title: 'Essential Mathematics for Machine Learning',
                issuer: 'Professional Certification',
                icon: '📐',
                category: 'AI/ML',
            },
            {
                id: 7,
                title: 'AI for Investment',
                issuer: 'Professional Certification',
                icon: '📈',
                category: 'AI/ML',
            },
            {
                id: 8,
                title: 'Django Web Development',
                issuer: 'Professional Certification',
                icon: '🌐',
                category: 'Web Development',
            },
            {
                id: 9,
                title: 'Public Speaking',
                issuer: 'Professional Certification',
                icon: '🎤',
                category: 'Soft Skills',
            },
        ],
        experience: [
            {
                id: 1,
                title: 'Organizer — Dussehra Cricket Tournament',
                organization: 'College Event',
                period: 'Oct 2024',
                description: 'Managed event logistics, scheduling, and team coordination for 50+ participants.',
                icon: '🏏',
            },
            {
                id: 2,
                title: 'Volunteer — Cultural Mohotsav Event',
                organization: 'College Event',
                period: 'Feb 2025',
                description: 'Assisted in event organization, technical setup, and audience management.',
                icon: '🎭',
            },
        ],
        stats: [
            { label: 'Projects Built', value: '5+', icon: '🚀' },
            { label: 'Certifications', value: '9+', icon: '📜' },
            { label: 'Technologies', value: '15+', icon: '💡' },
            { label: 'DSA Problems', value: '300+', icon: '🧩' },
        ],
    };

    res.json(portfolioData);
});

module.exports = router;
