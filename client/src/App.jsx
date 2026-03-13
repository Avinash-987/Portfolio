import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LoadingScreen from './components/LoadingScreen';
import Particles from './components/Particles';
import ErrorPage from './pages/ErrorPage';
import { portfolioData } from './data/portfolioData';

function HomePage() {
    return (
        <>
            <Particles />
            <Navbar />
            <main>
                <Hero data={portfolioData.personal} />
                <Stats data={portfolioData.stats} />
                <About data={portfolioData.personal} />
                <Skills data={portfolioData.skills} />
                <Projects data={portfolioData.projects} />
                <Education data={portfolioData.education} />
                <Certifications data={portfolioData.certifications} />
                <Experience data={portfolioData.experience} />
                <Contact data={portfolioData.personal} />
            </main>
            <Footer data={portfolioData.personal} />
            <ScrollToTop />
        </>
    );
}

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <ThemeProvider>
            <Router>
                <AnimatePresence mode="wait">
                    {loading ? (
                        <LoadingScreen key="loading" />
                    ) : (
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="*" element={<ErrorPage />} />
                        </Routes>
                    )}
                </AnimatePresence>
            </Router>
        </ThemeProvider>
    );
}

export default App;
