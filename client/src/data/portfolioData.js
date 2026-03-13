export const portfolioData = {
    personal: {
        name: 'Avinash Kumar',
        firstName: 'Avinash',
        lastName: 'Kumar',
        title: 'Full Stack Developer',
        tagline: 'Building Scalable Applications & Crafting Digital Experiences',
        email: 'avinashom777jaadu@gmail.com',
        phone: '+91-7903236736',
        location: 'India',
        linkedin: 'https://linkedin.com/in/avinash-kumar-a93b13328',
        github: 'https://github.com/Avinash-987',
        about: `I'm a passionate Computer Science student at Vignan's Foundation for Science, Technology and Research, with a strong foundation in full-stack development, data structures & algorithms, and building scalable applications. I thrive on turning complex problems into elegant, user-friendly solutions. Currently pursuing my B.Tech with an expected graduation in May 2026, I'm actively building projects and sharpening my skills for a career in software development.`,
        aboutHighlights: [
            { icon: '🎓', label: 'Degree', value: 'B.Tech CSE' },
            { icon: '💡', label: 'Focus', value: 'Full Stack Dev' },
            { icon: '📍', label: 'Location', value: 'India' },
            { icon: '🚀', label: 'Status', value: 'Open to Work' },
        ],
    },

    stats: [
        { label: 'Projects Built', value: '5+', icon: '🚀' },
        { label: 'Certifications', value: '9+', icon: '📜' },
        { label: 'Technologies', value: '15+', icon: '💡' },
        { label: 'DSA Problems', value: '300+', icon: '🧩' },
    ],

    education: [
        {
            id: 1,
            degree: 'B.Tech in Computer Science and Engineering',
            institution: "Vignan's Foundation for Science, Technology and Research, Guntur",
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
                { name: 'Networks', level: 76 },
            ],
        },
    ],

    projects: [
        {
            id: 1,
            title: 'EduVerse - AI-Powered Learning Management System',
            description:
                'A full-stack, production-ready Learning Management System tailored for the Indian education ecosystem. Features real-time live classes, AI tutors, comprehensive course management, and seamless Razorpay payment integration.',
            techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'WebRTC', 'Razorpay'],
            highlights: [
                'Developed a full-stack platform for managing courses and student learning',
                'Integrated WebRTC for interactive, real-time live classes',
                'Implemented secure payment gateways using Razorpay',
                'Built an AI tutoring system to assist students with their queries',
                'Designed a responsive and modern user interface for a seamless experience',
            ],
            github: 'https://github.com/Avinash-987/EduVerse',
            category: 'Full Stack Development',
        },
        {
            id: 2,
            title: 'Movie Recommender System',
            description:
                'A content-based movie recommendation system using cosine similarity on movie metadata. Features an interactive web interface for real-time recommendations with dynamic poster fetching.',
            techStack: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy', 'TMDB API'],
            highlights: [
                'Developed content-based recommendation using cosine similarity',
                'Processed and analyzed large movie datasets for feature extraction',
                'Integrated TMDB API for dynamic movie posters and metadata',
                'Built interactive Streamlit web interface for real-time results',
                'Optimized similarity search for faster recommendations',
            ],
            github: 'https://github.com/Avinash-987',
            category: 'Machine Learning',
        },
        {
            id: 3,
            title: 'Responsive Job Search Platform',
            description:
                'A fully responsive job listing platform with dynamic filtering based on keywords and categories, optimized for seamless performance across all devices.',
            techStack: ['HTML', 'CSS', 'JavaScript'],
            highlights: [
                'Built responsive job listing platform with dynamic filtering',
                'Implemented modular UI components with optimized DOM operations',
                'Designed mobile-first interface for cross-device usability',
                'Implemented efficient client-side filtering and search',
                'Dynamic content rendering with reduced rendering overhead',
            ],
            github: 'https://github.com/Avinash-987',
            category: 'Web Development',
        },
    ],

    certifications: [
        { id: 1, title: 'Introduction to Networks', issuer: 'Cisco Networking Academy', icon: '🌐', category: 'Networking' },
        { id: 2, title: 'Switching, Routing & Wireless Essentials', issuer: 'Cisco Networking Academy', icon: '🔄', category: 'Networking' },
        { id: 3, title: 'Enterprise Networking, Security & Automation', issuer: 'Cisco Networking Academy', icon: '🔒', category: 'Networking' },
        { id: 4, title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', icon: '🛡️', category: 'Security' },
        { id: 5, title: 'Python Essentials 1 & 2', issuer: 'Cisco Networking Academy', icon: '🐍', category: 'Programming' },
        { id: 6, title: 'Essential Mathematics for ML', issuer: 'Professional Certification', icon: '📐', category: 'AI/ML' },
        { id: 7, title: 'AI for Investment', issuer: 'Professional Certification', icon: '📈', category: 'AI/ML' },
        { id: 8, title: 'Django Web Development', issuer: 'Professional Certification', icon: '🌐', category: 'Web Dev' },
        { id: 9, title: 'Public Speaking', issuer: 'Professional Certification', icon: '🎤', category: 'Soft Skills' },
    ],

    experience: [
        {
            id: 1,
            title: 'Organizer — Dussehra Cricket Tournament',
            organization: 'College Event',
            period: 'Oct 2024',
            description: 'Managed event logistics, scheduling, and team coordination for 50+ participants across multiple teams.',
            icon: '🏏',
        },
        {
            id: 2,
            title: 'Volunteer — Cultural Mohotsav Event',
            organization: 'College Event',
            period: 'Feb 2025',
            description: 'Assisted in event organization, technical setup, and audience management for the annual cultural fest.',
            icon: '🎭',
        },
    ],
};
