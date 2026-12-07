import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Education from './components/Education';
import Contact from './components/Contact';
import CommandPalette from './components/CommandPalette';
import ResumeModal from './components/ResumeModal';
import SectionRail from './components/SectionRail';

export interface AccentTheme {
  id: 'violet' | 'cyan' | 'emerald' | 'rose';
  label: string;
  accent: string;
  accent2: string;
  accent3: string;
  rgb: string;
  rgb2: string;
}

export const ACCENT_THEMES: AccentTheme[] = [
  {
    id: 'violet',
    label: 'Royal Violet',
    accent: '#7c6ef5',
    accent2: '#a78bfa',
    accent3: '#c4b5fd',
    rgb: '124, 110, 245',
    rgb2: '167, 139, 250',
  },
  {
    id: 'cyan',
    label: 'Cyber Cyan',
    accent: '#0ea5e9',
    accent2: '#38bdf8',
    accent3: '#7dd3fc',
    rgb: '14, 165, 233',
    rgb2: '56, 189, 248',
  },
  {
    id: 'emerald',
    label: 'Emerald Pulse',
    accent: '#10b981',
    accent2: '#34d399',
    accent3: '#6ee7b7',
    rgb: '16, 185, 129',
    rgb2: '52, 211, 153',
  },
  {
    id: 'rose',
    label: 'Crimson Rose',
    accent: '#f43f5e',
    accent2: '#fb7185',
    accent3: '#fda4af',
    rgb: '244, 63, 94',
    rgb2: '251, 113, 133',
  },
];

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [mode, setMode] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-mode');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem('portfolio-accent-id');
    const idx = ACCENT_THEMES.findIndex(t => t.id === saved);
    return idx >= 0 ? idx : 0;
  });

  const auraRef = useRef<HTMLDivElement>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  const currentTheme = ACCENT_THEMES[themeIndex];

  const cycleTheme = useCallback(() => {
    setThemeIndex(prev => {
      const next = (prev + 1) % ACCENT_THEMES.length;
      const t = ACCENT_THEMES[next];
      localStorage.setItem('portfolio-accent-id', t.id);
      notify(`Accent: ${t.label}`);
      return next;
    });
  }, [notify]);

  const toggleMode = useCallback(() => {
    setMode(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolio-mode', next);
      notify(next === 'light' ? 'Switched to Light Mode' : 'Switched to Dark Mode');
      return next;
    });
  }, [notify]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--color-accent', currentTheme.accent);
    root.setProperty('--color-accent-2', currentTheme.accent2);
    root.setProperty('--color-accent-3', currentTheme.accent3);
    root.setProperty('--accent-rgb', currentTheme.rgb);
    root.setProperty('--accent-2-rgb', currentTheme.rgb2);
  }, [currentTheme]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(v => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!auraRef.current) return;
      const opacity = mode === 'dark' ? 0.065 : 0.045;
      auraRef.current.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(${currentTheme.rgb}, ${opacity}), transparent 60%)`;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [currentTheme.rgb, mode]);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Global ambient cursor aura */}
      <div
        ref={auraRef}
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'background 0.12s ease-out',
        }}
      />

      {/* Global ambient background blobs */}
      <div className="blob-1" />
      <div className="blob-2" />
      <div className="blob-3" />

      {/* Navigation & Right-Edge Section Rail */}
      <Navbar
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onCycleTheme={cycleTheme}
        onToggleMode={toggleMode}
        mode={mode}
        accentColor={currentTheme.accent}
      />
      <SectionRail />

      {/* Main content */}
      <main>
        <Hero onNotify={notify} onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certificates />
        <Education />
        <Contact onNotify={notify} />
      </main>

      {/* Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNotify={notify}
        onOpenResume={() => setResumeOpen(true)}
        onCycleTheme={cycleTheme}
        onToggleMode={toggleMode}
        mode={mode}
      />

      {/* Interactive Print-Ready Resume Modal */}
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onNotify={notify}
      />

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            role="status"
            aria-live="polite"
            className="no-print"
            style={{
              position: 'fixed',
              bottom: '24px',
              right: '24px',
              zIndex: 250,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '9px',
              padding: '11px 16px',
              borderRadius: '12px',
              background: 'var(--surface-modal)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              boxShadow: '0 14px 40px rgba(0, 0, 0, 0.35)',
              color: 'var(--color-text-primary)',
              fontSize: '0.84rem',
              fontFamily: 'var(--font-sans)',
            }}
          >
            <CheckCircle2 size={16} color="#34d399" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
