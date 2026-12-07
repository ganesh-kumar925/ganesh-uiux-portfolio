import { useEffect, useState } from 'react';
import { navLinks } from '../data/portfolioData';

const railItems = [{ label: 'Top', href: 'hero' }, ...navLinks];

/**
 * Floating right-edge section indicator rail for quick desktop orientation.
 */
const SectionRail = () => {
  const [activeId, setActiveId] = useState('hero');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      let current = 'hero';
      railItems.forEach(item => {
        const el = document.getElementById(item.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = item.href;
          }
        }
      });
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Section navigation rail"
      className="section-rail no-print"
      style={{
        position: 'fixed',
        right: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 85,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '12px',
      }}
    >
      {railItems.map(item => {
        const isActive = activeId === item.href;
        const isHovered = hoveredId === item.href;
        return (
          <button
            key={item.href}
            type="button"
            onClick={() => document.getElementById(item.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            onMouseEnter={() => setHoveredId(item.href)}
            onMouseLeave={() => setHoveredId(null)}
            aria-label={`Jump to ${item.label}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '2px 4px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                padding: '3px 8px',
                borderRadius: '6px',
                background: 'var(--surface-nav)',
                border: '1px solid var(--color-border)',
                color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                opacity: isHovered || isActive ? 1 : 0,
                transform: isHovered || isActive ? 'translateX(0)' : 'translateX(6px)',
                transition: 'all 0.2s ease',
                pointerEvents: 'none',
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                width: isActive ? '10px' : '7px',
                height: isActive ? '10px' : '7px',
                borderRadius: '50%',
                background: isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
                opacity: isActive ? 1 : 0.45,
                boxShadow: isActive ? '0 0 12px var(--color-accent)' : 'none',
                transition: 'all 0.22s ease',
              }}
            />
          </button>
        );
      })}
    </aside>
  );
};

export default SectionRail;
