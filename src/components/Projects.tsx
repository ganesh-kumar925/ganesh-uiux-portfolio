import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ExternalLink,
  MapPin,
  Sparkles,
  Layers,
  X,
  CheckCircle2,
  AlertTriangle,
  ShoppingBag,
  ShieldCheck,
  HeartPulse,
  Bot,
  ArrowUpRight,
  ArrowRight,
  GitBranch,
} from 'lucide-react';
import { projects, profile, type ProjectItem } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import { GithubIcon } from './SocialIcons';

const statusConfig: Record<ProjectItem['status'], { label: string; color: string; bg: string }> = {
  live: { label: 'Live', color: '#34d399', bg: 'rgba(52,211,153,0.12)' },
  local: { label: 'Local Only', color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
  wip: { label: 'Work in Progress', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
};

const projectIconMap: Record<string, string> = {
  pizzacraft: '🍕',
  lifedrop: '🩸',
  quizmaster: '🧠',
  habitflow: '✅',
  taskmanager: '📋',
  luxephotos: '📷',
  airesume: '🤖',
};

const filterOptions = [
  { id: 'all', label: 'All Projects' },
  { id: 'live', label: 'Live Demos' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'wip', label: 'In Progress' },
] as const;

type FilterId = (typeof filterOptions)[number]['id'];

/**
 * Renders a stylized interactive UI preview inside featured project frames
 * rather than a static placeholder box.
 */
const FeaturedVisualMockup = ({ project }: { project: ProjectItem }) => {
  const status = statusConfig[project.status];

  return (
    <div
      style={{
        aspectRatio: '16/10',
        borderRadius: '22px',
        background: `linear-gradient(145deg, ${project.color}18 0%, rgba(14,14,24,0.98) 70%)`,
        border: `1px solid ${project.color}30`,
        padding: '18px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: `0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}
    >
      {/* Subtle grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(${project.color}0d 1px, transparent 1px),
            linear-gradient(90deg, ${project.color}0d 1px, transparent 1px)
          `,
          backgroundSize: '26px 26px',
          pointerEvents: 'none',
        }}
      />

      {/* Browser Chrome */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          borderRadius: '14px',
          background: 'rgba(10, 10, 18, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            background: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fb7185' }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fbbf24' }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34d399' }} />
          </div>

          <div
            style={{
              padding: '3px 12px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.07)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: 'var(--color-text-muted)',
            }}
          >
            {project.id === 'pizzacraft' ? 'pizzacraft.onrender.com' : 'life-drop.local'}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '3px 9px',
              borderRadius: '999px',
              background: status.bg,
              border: `1px solid ${status.color}40`,
              fontSize: '0.66rem',
              fontWeight: 600,
              color: status.color,
            }}
          >
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: status.color }} />
            {status.label}
          </div>
        </div>

        {/* Specific App Preview */}
        {project.id === 'pizzacraft' ? (
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
            {/* Mini store header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.1rem' }}>🍕</span>
                <span style={{ fontWeight: 700, fontSize: '0.86rem', color: '#f4f3ff' }}>PizzaCraft</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.66rem',
                    fontFamily: 'var(--font-mono)',
                    color: '#34d399',
                    background: 'rgba(52,211,153,0.1)',
                    padding: '3px 8px',
                    borderRadius: '6px',
                  }}
                >
                  <ShieldCheck size={11} /> JWT Auth
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    color: '#fff',
                    background: 'rgba(251,113,133,0.22)',
                    border: '1px solid rgba(251,113,133,0.4)',
                    padding: '3px 9px',
                    borderRadius: '6px',
                  }}
                >
                  <ShoppingBag size={11} /> Cart (2)
                </span>
              </div>
            </div>

            {/* Category Pills */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {['All Menu', 'Classic', 'Wood-Fired', 'Combos'].map((cat, idx) => (
                <span
                  key={cat}
                  style={{
                    fontSize: '0.66rem',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: idx === 0 ? 'rgba(251, 113, 133, 0.22)' : 'rgba(255,255,255,0.04)',
                    color: idx === 0 ? '#fda4af' : 'var(--color-text-muted)',
                    border: idx === 0 ? '1px solid rgba(251, 113, 133, 0.4)' : '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {cat}
                </span>
              ))}
            </div>

            {/* Mini Product Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', flex: 1 }}>
              {[
                { name: 'Margherita Craft', tag: 'Bestseller', price: '₹299' },
                { name: 'Smoky Pepperoni', tag: 'Chef Pick', price: '₹399' },
              ].map(item => (
                <div
                  key={item.name}
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '0.6rem',
                        fontFamily: 'var(--font-mono)',
                        color: '#fbbf24',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.tag}
                    </span>
                    <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f4f3ff', marginTop: '3px' }}>
                      {item.name}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#fda4af', fontWeight: 600 }}>
                      {item.price}
                    </span>
                    <span
                      style={{
                        fontSize: '0.65rem',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: 'rgba(251, 113, 133, 0.2)',
                        color: '#fff',
                      }}
                    >
                      + Add
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
            {/* Mini Blood Bank Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HeartPulse size={16} color="#fb7185" />
                <span style={{ fontWeight: 700, fontSize: '0.86rem', color: '#f4f3ff' }}>Life Drop Inventory</span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  color: '#a78bfa',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  background: 'rgba(124, 110, 245, 0.14)',
                }}
              >
                SQLite · Express
              </span>
            </div>

            {/* Blood Stock Bars */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                { type: 'O+', level: '88%', color: '#34d399' },
                { type: 'A+', level: '74%', color: '#38bdf8' },
                { type: 'B+', level: '62%', color: '#a78bfa' },
                { type: 'AB-', level: '38%', color: '#fb7185' },
              ].map(unit => (
                <div
                  key={unit.type}
                  style={{
                    padding: '9px 10px',
                    borderRadius: '9px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: '5px' }}>
                    <span style={{ fontWeight: 700, color: '#f4f3ff', fontFamily: 'var(--font-mono)' }}>{unit.type}</span>
                    <span style={{ color: unit.color, fontFamily: 'var(--font-mono)' }}>{unit.level}</span>
                  </div>
                  <div style={{ height: '4px', borderRadius: '999px', background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                    <div style={{ width: unit.level, height: '100%', background: unit.color, borderRadius: '999px' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* AI Chatbot bar */}
            <div
              style={{
                marginTop: 'auto',
                padding: '9px 12px',
                borderRadius: '10px',
                background: 'rgba(124, 110, 245, 0.1)',
                border: '1px solid rgba(124, 110, 245, 0.25)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Bot size={15} color="#a78bfa" />
              <span style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)' }}>
                AI Assistant: Check donor eligibility &amp; blood compatibility
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const CaseStudyModal = ({ project, onClose }: { project: ProjectItem | null; onClose: () => void }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 210,
            background: 'rgba(5, 5, 10, 0.78)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '720px',
              maxHeight: '86vh',
              overflowY: 'auto',
              background: 'var(--surface-modal)',
              border: `1px solid ${project.color}45`,
              borderRadius: '24px',
              padding: '32px',
              boxShadow: '0 32px 90px rgba(0, 0, 0, 0.55)',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '20px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '1.5rem' }}>{projectIconMap[project.id] || '💻'}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      padding: '3px 10px',
                      borderRadius: '999px',
                      background: statusConfig[project.status].bg,
                      color: statusConfig[project.status].color,
                      border: `1px solid ${statusConfig[project.status].color}40`,
                    }}
                  >
                    {statusConfig[project.status].label}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 400, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>
                  {project.title}
                </h3>
                <p style={{ color: project.color, fontSize: '0.9rem', fontWeight: 500, marginTop: '4px' }}>
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="hr-line" style={{ marginBottom: '22px' }} />

            {/* Overview */}
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.96rem', lineHeight: 1.78, marginBottom: '22px' }}>
              {project.longDesc || project.description}
            </p>

            {/* System Architecture Flow */}
            {project.architecture && project.architecture.length > 0 && (
              <div
                style={{
                  marginBottom: '22px',
                  padding: '16px 18px',
                  borderRadius: '14px',
                  background: 'var(--surface-subtle)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '12px' }}>
                  <GitBranch size={14} color={project.color} />
                  <h4 style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    System Architecture Flow
                  </h4>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                  {project.architecture.map((node, idx) => (
                    <div key={node.layer} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div
                        style={{
                          padding: '8px 12px',
                          borderRadius: '10px',
                          background: 'var(--color-bg-card)',
                          border: `1px solid ${project.color}38`,
                        }}
                      >
                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                          {node.layer}
                        </p>
                        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '2px' }}>
                          {node.tech}
                        </p>
                      </div>
                      {idx < project.architecture.length - 1 && (
                        <ArrowRight size={14} color={project.color} style={{ flexShrink: 0 }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features */}
            {project.features.length > 0 && (
              <div style={{ marginBottom: '22px' }}>
                <h4 style={{ fontSize: '0.86rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
                  Key Features
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                  {project.features.map(f => (
                    <div
                      key={f}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: 'rgba(124, 110, 245, 0.06)',
                        border: '1px solid rgba(124, 110, 245, 0.14)',
                        fontSize: '0.86rem',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      <CheckCircle2 size={15} color={project.color} style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interface & Technical Decisions */}
            {project.decisions && (
              <div
                style={{
                  padding: '16px 18px',
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  marginBottom: '18px',
                }}
              >
                <h4 style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--color-accent-2)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                  Design &amp; Engineering Decisions
                </h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.89rem', lineHeight: 1.7 }}>
                  {project.decisions}
                </p>
              </div>
            )}

            {/* Limitations */}
            {project.limitations && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: 'rgba(251, 191, 36, 0.07)',
                  border: '1px solid rgba(251, 191, 36, 0.22)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  marginBottom: '22px',
                }}
              >
                <AlertTriangle size={16} color="#fbbf24" style={{ marginTop: '2px', flexShrink: 0 }} />
                <p style={{ color: '#fbbf24', fontSize: '0.84rem', lineHeight: 1.6 }}>
                  {project.limitations}
                </p>
              </div>
            )}

            {/* Tech Stack */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {project.tech.map(t => (
                <span key={t} className="tag-badge">{t}</span>
              ))}
            </div>

            {/* Footer Links */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '10px 22px', fontSize: '0.86rem' }}
                >
                  <ExternalLink size={14} />
                  <span>Open Live Demo</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ padding: '9px 18px', fontSize: '0.86rem' }}
                >
                  <GithubIcon size={14} />
                  <span>View Source Code</span>
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                  <MapPin size={13} />
                  {project.status === 'wip' ? 'Currently under active development' : 'Runs locally — no public link'}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const FeaturedProject = ({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
        gap: '44px',
        alignItems: 'center',
        marginBottom: '88px',
      }}
    >
      {/* Visual Mockup */}
      <div style={{ order: isEven ? 0 : 1 }}>
        <FeaturedVisualMockup project={project} />
      </div>

      {/* Content */}
      <div style={{ order: isEven ? 1 : 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Sparkles size={13} color={project.color} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: project.color,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Featured Case Study
          </span>
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
            fontWeight: 400,
            color: 'var(--color-text-primary)',
            marginBottom: '6px',
            letterSpacing: '-0.02em',
          }}
        >
          {project.title}
        </h3>

        <p style={{ color: 'var(--color-accent-2)', fontSize: '0.88rem', fontWeight: 500, marginBottom: '16px' }}>
          {project.subtitle}
        </p>

        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75, fontSize: '0.96rem', marginBottom: '22px' }}>
          {project.description}
        </p>

        {/* Tech Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '26px' }}>
          {project.tech.map(t => (
            <span key={t} className="tag-badge">{t}</span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          {project.liveUrl && (
            <a
              id={`project-live-${project.id}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '10px 20px', fontSize: '0.85rem' }}
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              id={`project-github-${project.id}`}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '9px 18px', fontSize: '0.85rem' }}
            >
              <GithubIcon size={14} />
              <span>Source Code</span>
            </a>
          )}
          <button
            id={`project-expand-${project.id}`}
            type="button"
            onClick={() => onSelect(project)}
            className="btn-secondary"
            style={{ padding: '9px 18px', fontSize: '0.85rem' }}
          >
            <Layers size={14} />
            <span>Read Case Study</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectCard = ({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) => {
  const status = statusConfig[project.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      style={{ height: '100%' }}
    >
      <SpotlightCard style={{ padding: '26px', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Top: emoji + status */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: `${project.color}16`,
              border: `1px solid ${project.color}32`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
            }}
          >
            {projectIconMap[project.id] || '💻'}
          </div>

          {project.status === 'wip' ? (
            <span className="wip-badge">WIP</span>
          ) : (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '3px 9px',
                borderRadius: '999px',
                background: status.bg,
                border: `1px solid ${status.color}35`,
                fontSize: '0.7rem',
                color: status.color,
                fontWeight: 600,
              }}
            >
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: status.color }} />
              {status.label}
            </div>
          )}
        </div>

        <h3 style={{ fontWeight: 700, fontSize: '1.08rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>
          {project.title}
        </h3>
        <p style={{ fontSize: '0.78rem', color: project.color, fontWeight: 500, marginBottom: '10px' }}>
          {project.subtitle}
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', lineHeight: 1.68, marginBottom: '18px', flex: 1 }}>
          {project.description}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
          {project.tech.slice(0, 4).map(t => (
            <span key={t} className="tag-badge" style={{ fontSize: '0.68rem' }}>{t}</span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', alignItems: 'center' }}>
          {project.liveUrl && (
            <a
              id={`card-live-${project.id}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '8px 14px', fontSize: '0.78rem', flex: 1 }}
            >
              <ExternalLink size={12} />
              <span>Demo</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              id={`card-github-${project.id}`}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '7px 12px', fontSize: '0.78rem' }}
              aria-label={`${project.title} GitHub`}
            >
              <GithubIcon size={13} />
            </a>
          )}
          <button
            type="button"
            onClick={() => onSelect(project)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
              padding: '8px 12px',
              borderRadius: '10px',
              background: 'var(--surface-subtle)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--color-text-secondary)',
              fontSize: '0.78rem',
              fontWeight: 500,
              cursor: 'pointer',
              flex: !project.liveUrl && !project.githubUrl ? 1 : undefined,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--color-border-hover)';
              e.currentTarget.style.color = 'var(--color-text-primary)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.color = 'var(--color-text-secondary)';
            }}
          >
            <span>Details</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
      </SpotlightCard>
    </motion.div>
  );
};

const Projects = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featured = useMemo(() => projects.filter(p => p.featured), []);

  const filteredGridProjects = useMemo(() => {
    if (activeFilter === 'all') return projects.filter(p => !p.featured);
    if (activeFilter === 'live') return projects.filter(p => p.status === 'live');
    if (activeFilter === 'fullstack') return projects.filter(p => p.category === 'fullstack');
    if (activeFilter === 'frontend') return projects.filter(p => p.category === 'frontend');
    return projects.filter(p => p.status === 'wip');
  }, [activeFilter]);

  return (
    <section
      id="projects"
      style={{ padding: 'clamp(80px, 10vw, 130px) 24px', maxWidth: '1200px', margin: '0 auto' }}
    >
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '72px' }}
      >
        <span className="section-label" style={{ marginBottom: '18px' }}>
          Projects
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.02em',
            marginBottom: '14px',
          }}
        >
          Things I&apos;ve built
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7, fontSize: '1rem' }}>
          A mix of full-stack platforms, interactive apps, and design explorations — click any project to inspect its case study.
        </p>
      </motion.div>

      {/* Featured Case Studies (shown when All is active) */}
      {activeFilter === 'all' && (
        <div>
          {featured.map((project, i) => (
            <FeaturedProject key={project.id} project={project} index={i} onSelect={setSelectedProject} />
          ))}
          <div className="hr-line" style={{ margin: '12px 0 56px' }} />
        </div>
      )}

      {/* Filter Bar */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '36px',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.55rem',
            color: 'var(--color-text-primary)',
            fontWeight: 400,
          }}
        >
          {activeFilter === 'all' ? 'More Projects' : filterOptions.find(f => f.id === activeFilter)?.label}
        </h3>

        <div
          role="tablist"
          aria-label="Filter projects"
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '6px',
            padding: '6px',
            borderRadius: '14px',
            background: 'var(--surface-pill)',
            border: '1px solid var(--color-border)',
          }}
        >
          {filterOptions.map(tab => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  position: 'relative',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'transparent',
                  color: isSelected ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, rgba(124, 110, 245, 0.45), rgba(167, 139, 250, 0.28))',
                      border: '1px solid rgba(167, 139, 250, 0.45)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: '22px',
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredGridProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onSelect={setSelectedProject} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* GitHub Engineering Proof Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ marginTop: '44px' }}
      >
        <SpotlightCard
          style={{
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'rgba(var(--accent-rgb), 0.14)',
                border: '1px solid rgba(var(--accent-rgb), 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-primary)',
                flexShrink: 0,
              }}
            >
              <GithubIcon size={20} />
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.98rem', color: 'var(--color-text-primary)' }}>
                Explore More Code &amp; Repositories
              </p>
              <p style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                Check out my ongoing experiments, commits, and source code on GitHub.
              </p>
            </div>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ padding: '10px 18px', fontSize: '0.84rem' }}
          >
            <GithubIcon size={15} />
            <span>Visit @ganesh-kumar925</span>
            <ArrowUpRight size={14} />
          </a>
        </SpotlightCard>
      </motion.div>

      {/* Case Study Modal */}
      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
