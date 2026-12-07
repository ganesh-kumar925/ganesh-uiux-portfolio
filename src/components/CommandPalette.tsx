import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  FolderGit2,
  Copy,
  ExternalLink,
  Mail,
  ArrowUp,
  CornerDownLeft,
  X,
  FileText,
  Palette,
  Sun,
  Moon,
} from 'lucide-react';
import { navLinks, projects, profile } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
  onOpenResume: () => void;
  onCycleTheme: () => void;
  onToggleMode: () => void;
  mode: 'dark' | 'light';
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ReactNode;
  action: () => void;
}

const CommandPalette = ({ open, onClose, onNotify, onOpenResume, onCycleTheme, onToggleMode, mode }: CommandPaletteProps) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = navLinks.map(link => ({
      id: `nav-${link.href}`,
      group: 'Navigation',
      label: `Jump to ${link.label}`,
      hint: `#${link.href}`,
      icon: <Compass size={15} />,
      action: () => scrollTo(link.href),
    }));

    const projectItems: CommandItem[] = projects.map(p => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.liveUrl ? 'Open live demo' : p.subtitle,
      icon: p.liveUrl ? <ExternalLink size={15} /> : <FolderGit2 size={15} />,
      action: () => {
        if (p.liveUrl) {
          window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
          onClose();
        } else {
          scrollTo('projects');
        }
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'open-resume',
        group: 'Quick Actions',
        label: 'View Interactive Resume / CV',
        hint: 'Print / PDF',
        icon: <FileText size={15} />,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'toggle-mode',
        group: 'Quick Actions',
        label: mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Appearance',
        icon: mode === 'dark' ? <Sun size={15} /> : <Moon size={15} />,
        action: () => {
          onToggleMode();
          onClose();
        },
      },
      {
        id: 'cycle-theme',
        group: 'Quick Actions',
        label: 'Switch Accent Color Theme',
        hint: 'Violet / Cyan / Emerald / Rose',
        icon: <Palette size={15} />,
        action: () => {
          onCycleTheme();
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        icon: <Copy size={15} />,
        action: () => {
          navigator.clipboard?.writeText(profile.email);
          onNotify('Email copied to clipboard');
          onClose();
        },
      },
      {
        id: 'send-email',
        group: 'Quick Actions',
        label: 'Compose Email',
        hint: 'mailto',
        icon: <Mail size={15} />,
        action: () => {
          window.location.href = `mailto:${profile.email}`;
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'ganesh-kumar925',
        icon: <ExternalLink size={15} />,
        action: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'LinkedIn',
        icon: <ExternalLink size={15} />,
        action: () => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'back-to-top',
        group: 'Quick Actions',
        label: 'Scroll to Top',
        hint: '#hero',
        icon: <ArrowUp size={15} />,
        action: () => scrollTo('hero'),
      },
    ];

    return [...actionItems, ...navItems, ...projectItems];
  }, [onClose, onNotify, onOpenResume, onCycleTheme, onToggleMode, mode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      item =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(i => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(i => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(5, 5, 10, 0.72)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '12vh 16px 24px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '560px',
              background: 'var(--surface-modal)',
              border: '1px solid var(--color-border-hover)',
              borderRadius: '20px',
              boxShadow: '0 30px 90px rgba(0, 0, 0, 0.45)',
              overflow: 'hidden',
            }}
          >
            {/* Search input */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 18px',
                borderBottom: '1px solid rgba(124, 110, 245, 0.16)',
              }}
            >
              <Search size={18} color="var(--color-accent-2)" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search sections, projects, or quick actions..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: 'var(--color-text-muted)',
                  width: '28px',
                  height: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Results list */}
            <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '10px' }}>
              {filtered.length === 0 ? (
                <p
                  style={{
                    textAlign: 'center',
                    padding: '36px 16px',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.88rem',
                  }}
                >
                  No matching commands for "{query}"
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        padding: '11px 14px',
                        borderRadius: '12px',
                        border: 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        background: isActive ? 'rgba(124, 110, 245, 0.16)' : 'transparent',
                        color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                        transition: 'background 0.15s ease, color 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                        <span style={{ color: isActive ? 'var(--color-accent-2)' : 'var(--color-text-muted)', flexShrink: 0 }}>
                          {item.icon}
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <p style={{ fontSize: '0.9rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.label}
                          </p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                        {item.hint && (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.7rem',
                              color: 'var(--color-text-muted)',
                              padding: '2px 8px',
                              borderRadius: '6px',
                              background: 'rgba(255,255,255,0.04)',
                            }}
                          >
                            {item.hint}
                          </span>
                        )}
                        {isActive && <CornerDownLeft size={13} color="var(--color-accent-2)" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 16px',
                borderTop: '1px solid var(--color-border)',
                background: 'var(--surface-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-text-muted)',
              }}
            >
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
