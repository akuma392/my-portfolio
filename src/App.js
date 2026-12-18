import { useState, useRef } from 'react';
import AuroraCanvas from './components/AuroraCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { useScrollReveal } from './utils/helpers';

export default function App() {
  const [toast, setToast] = useState({ message: '', visible: false });
  const timerRef = useRef(null);

  useScrollReveal();

  const showToast = (message) => {
    setToast({ message, visible: true });
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  };

  const handleDownloadCV = () => {
    showToast('CV download ready — link your PDF URL in handleDownloadCV().');
  };

  return (
    <div className="antialiased selection:bg-sky-500/30 selection:text-sky-900 dark:selection:text-sky-100">
      <AuroraCanvas />

      <div className="relative z-10 w-full">
        <Navbar onDownloadCV={handleDownloadCV} />
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact onToast={showToast} />
        <Footer />
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}