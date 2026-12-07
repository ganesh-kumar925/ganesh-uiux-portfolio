import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Command, FileText, Palette, Sun, Moon } from 'lucide-react';
import { navLinks } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  onCycleTheme: () => void;
  onToggleMode: () => void;
  mode: 'dark' | 'light';
  accentColor: string;
}

const Navbar = ({ onOpenCommandPalette, onOpenResume, onCycleTheme, onToggleMode, mode, accentColor }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map(l => document.getElementById(l.href));
      let current = '';
      sections.forEach(sec => {
        if (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 140) current = sec.id;
        }
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2.5px',
          background: 'linear-gradient(90deg, #7c6ef5, #a78bfa, #38bdf8)',
          zIndex: 120,
          pointerEvents: 'none',
        }}
      />

      <motion.nav
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: scrolled ? '12px' : '0px',
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? '0 16px' : '16px 24px',
          transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          style={{
            maxWidth: scrolled ? '1140px' : '1200px',
            margin: '0 auto',
            padding: scrolled ? '10px 18px' : '8px 0',
            borderRadius: scrolled ? '18px' : '0px',
            background: scrolled ? 'var(--surface-nav)' : 'transparent',
            backdropFilter: scrolled ? 'blur(22px)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(22px)' : 'none',
            border: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
            boxShadow: scrolled ? 'var(--shadow-card)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => scrollTo('hero')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 6px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
            aria-label="Go to top"
          >
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(124, 110, 245, 0.28), rgba(56, 189, 248, 0.14))',
                border: '1px solid rgba(167, 139, 250, 0.35)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                color: 'var(--color-text-primary)',
              }}
            >
              G<span style={{ color: 'var(--color-accent-2)' }}>.</span>
            </span>
            <span
              className="hide-mobile"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                color: 'var(--color-text-muted)',
                letterSpacing: '0.04em',
              }}
            >
              ganesh.dev
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {navLinks.map(link => {
              const isActive = activeSection === link.href;
              return (
                <button
                  key={link.href}
                  id={`nav-${link.href}`}
                  onClick={() => scrollTo(link.href)}
                  className="nav-link"
                  style={{
                    background: 'none',
                    border: 'none',
                    fontFamily: 'var(--font-sans)',
                    color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    position: 'relative',
                    padding: '7px 13px',
                    borderRadius: '10px',
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(124, 110, 245, 0.16)',
                        border: '1px solid rgba(124, 110, 245, 0.3)',
                        borderRadius: '10px',
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              id="nav-mode-toggle"
              type="button"
              onClick={onToggleMode}
              title={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'var(--surface-subtle)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {mode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              id="nav-theme-cycle"
              type="button"
              onClick={onCycleTheme}
              title="Switch accent theme"
              aria-label="Switch accent theme"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'var(--surface-subtle)',
                border: '1px solid var(--color-border)',
                color: accentColor,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <Palette size={15} />
            </button>

            <button
              id="nav-command-palette"
              type="button"
              onClick={onOpenCommandPalette}
              title="Open quick command palette (Ctrl+K)"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 11px',
                borderRadius: '10px',
                background: 'var(--surface-subtle)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.73rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <button
              id="nav-resume-btn"
              type="button"
              onClick={onOpenResume}
              className="btn-secondary"
              style={{ padding: '7px 14px', fontSize: '0.82rem', borderRadius: '10px' }}
            >
              <FileText size={14} />
              <span>Resume</span>
            </button>

            <button
              id="nav-contact-cta"
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.82rem', borderRadius: '10px' }}
            >
              <span>Hire Me</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="show-mobile" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={onToggleMode}
              aria-label={mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                background: 'var(--surface-subtle)',
                border: '1px solid var(--color-border)',
                borderRadius: '10px',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
              }}
            >
              {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              style={{
                background: 'rgba(var(--accent-rgb), 0.1)',
                border: '1px solid var(--color-border)',
                borderRadius: '10px',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-accent)',
                cursor: 'pointer',
              }}
            >
              <Command size={16} />
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(v => !v)}
              style={{
                background: 'var(--surface-subtle)',
                border: '1px solid var(--color-border)',
                borderRadius: '10px',
                width: '36px',
                height: '36px',
                cursor: 'pointer',
                color: 'var(--color-text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            style={{
              position: 'fixed',
              top: '72px',
              left: '16px',
              right: '16px',
              zIndex: 99,
              background: 'var(--surface-modal)',
              backdropFilter: 'blur(24px)',
              borderRadius: '18px',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-card)',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {navLinks.map(link => (
              <button
                key={link.href}
                id={`mobile-nav-${link.href}`}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: activeSection === link.href ? 'rgba(124, 110, 245, 0.14)' : 'none',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '13px 16px',
                  textAlign: 'left',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.96rem',
                  fontWeight: 500,
                  color: activeSection === link.href ? 'var(--color-accent-3)' : 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                {link.label}
              </button>
            ))}
            <div style={{ paddingTop: '10px', borderTop: '1px solid rgba(124, 110, 245, 0.14)', marginTop: '6px', display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="btn-secondary"
                style={{ flex: 1, justifyContent: 'center', padding: '11px 14px' }}
              >
                <FileText size={14} />
                <span>Resume</span>
              </button>
              <button
                id="mobile-hire-me"
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center', padding: '11px 14px' }}
              >
                <span>Hire Me</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
