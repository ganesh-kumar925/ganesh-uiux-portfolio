import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X, Mail, MapPin, ExternalLink, Copy } from 'lucide-react';
import { profile, projects, skillGroups, certificates, experiences } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

const ResumeModal = ({ open, onClose, onNotify }: ResumeModalProps) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const summary = [
      profile.name,
      `${profile.role} | ${profile.location}`,
      `Email: ${profile.email}`,
      `GitHub: ${profile.github}`,
      `LinkedIn: ${profile.linkedin}`,
      '',
      'EDUCATION',
      `${profile.education.degree} — ${profile.education.university} (Expected ${profile.education.graduation}, CGPA: ${profile.education.cgpa})`,
      '',
      'KEY PROJECTS',
      ...projects
        .filter(p => p.featured || p.liveUrl)
        .map(p => `- ${p.title} (${p.subtitle}): ${p.description} [${p.tech.join(', ')}]`),
      '',
      'SKILLS',
      ...skillGroups.map(g => `${g.label}: ${g.items.join(', ')}`),
    ].join('\n');

    navigator.clipboard?.writeText(summary);
    onNotify('Resume text copied to clipboard');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="resume-print-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Resume"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 220,
            background: 'rgba(5, 5, 10, 0.82)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '860px',
              maxHeight: '88vh',
              display: 'flex',
              flexDirection: 'column',
              background: '#0f0f1a',
              border: '1px solid rgba(var(--accent-rgb), 0.32)',
              borderRadius: '22px',
              overflow: 'hidden',
              boxShadow: '0 32px 96px rgba(0, 0, 0, 0.78)',
            }}
          >
            {/* Toolbar */}
            <div
              className="no-print"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                padding: '16px 22px',
                background: 'rgba(13, 13, 24, 0.95)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                  Interactive Resume Preview
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                  ATS-friendly format · Ready to print or save as PDF
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                >
                  <Copy size={13} />
                  <span>Copy Text</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                >
                  <Printer size={14} />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    width: '34px',
                    height: '34px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Paper Sheet */}
            <div style={{ overflowY: 'auto', padding: '24px', background: '#090910' }}>
              <div
                className="resume-paper"
                style={{
                  background: '#ffffff',
                  color: '#111827',
                  borderRadius: '12px',
                  padding: 'clamp(24px, 4vw, 42px)',
                  fontFamily: 'var(--font-sans)',
                  boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                }}
              >
                {/* Header */}
                <div style={{ borderBottom: '2px solid #e5e7eb', paddingBottom: '16px', marginBottom: '20px' }}>
                  <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
                    {profile.name}
                  </h1>
                  <p style={{ fontSize: '1rem', fontWeight: 600, color: '#4f46e5', marginTop: '4px' }}>
                    {profile.role} · Cloud Computing Student
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '14px',
                      marginTop: '10px',
                      fontSize: '0.8rem',
                      color: '#4b5563',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <MapPin size={13} /> {profile.location}
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#374151', textDecoration: 'underline' }}
                    >
                      <Mail size={13} /> {profile.email}
                    </a>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#374151', textDecoration: 'underline' }}
                    >
                      GitHub <ExternalLink size={11} />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#374151', textDecoration: 'underline' }}
                    >
                      LinkedIn <ExternalLink size={11} />
                    </a>
                  </div>
                </div>

                {/* Summary */}
                <div style={{ marginBottom: '20px' }}>
                  <h2 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4f46e5', marginBottom: '6px' }}>
                    Profile
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: '#374151', lineHeight: 1.6 }}>
                    {profile.tagline} Focused on clean architecture, responsive UI, and modern web technologies across React, Node.js, Express, MongoDB, and SQLite.
                  </p>
                </div>

                {/* Education */}
                <div style={{ marginBottom: '20px' }}>
                  <h2 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4f46e5', marginBottom: '8px' }}>
                    Education
                  </h2>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111827' }}>{profile.education.degree}</p>
                      <p style={{ fontSize: '0.84rem', color: '#4b5563' }}>
                        {profile.education.university}, {profile.education.location}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.82rem', color: '#374151' }}>
                      <p style={{ fontWeight: 600 }}>Expected {profile.education.graduation}</p>
                      <p>CGPA: {profile.education.cgpa}</p>
                    </div>
                  </div>
                </div>

                {/* Experience */}
                <div style={{ marginBottom: '20px' }}>
                  <h2 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4f46e5', marginBottom: '10px' }}>
                    Experience
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {experiences
                      .filter(exp => exp.type !== 'Academic')
                      .map(exp => (
                        <div key={exp.id}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                            <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#111827' }}>
                              {exp.role}{' '}
                              <span style={{ fontWeight: 500, color: '#6b7280', fontSize: '0.82rem' }}>— {exp.organization}</span>
                            </p>
                            <span style={{ fontSize: '0.76rem', color: '#4b5563' }}>{exp.period}</span>
                          </div>
                          <p style={{ fontSize: '0.83rem', color: '#374151', lineHeight: 1.5, marginTop: '3px' }}>
                            {exp.summary}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Projects */}
                <div style={{ marginBottom: '20px' }}>
                  <h2 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4f46e5', marginBottom: '10px' }}>
                    Selected Projects
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {projects.slice(0, 5).map(p => (
                      <div key={p.id}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                          <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#111827' }}>
                            {p.title}{' '}
                            <span style={{ fontWeight: 500, color: '#6b7280', fontSize: '0.82rem' }}>— {p.subtitle}</span>
                          </p>
                          <span style={{ fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: '#4f46e5' }}>
                            {p.tech.join(' · ')}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.84rem', color: '#374151', lineHeight: 1.55, marginTop: '3px' }}>
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div style={{ marginBottom: '20px' }}>
                  <h2 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4f46e5', marginBottom: '8px' }}>
                    Technical Skills
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {skillGroups.map(g => (
                      <p key={g.label} style={{ fontSize: '0.84rem', color: '#374151', lineHeight: 1.5 }}>
                        <strong style={{ color: '#111827' }}>{g.label}:</strong> {g.items.join(', ')}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h2 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4f46e5', marginBottom: '8px' }}>
                    Certifications
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {certificates.map(c => (
                      <p key={c.id} style={{ fontSize: '0.84rem', color: '#374151' }}>
                        <strong style={{ color: '#111827' }}>{c.title}</strong> — {c.issuer} ({c.issuedDate}
                        {c.credentialId ? ` · ${c.credentialId}` : ''})
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
