import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Code2, GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';
import { experiences, type ExperienceItem } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const typeIconMap: Record<ExperienceItem['type'], typeof Briefcase> = {
  Internship: Briefcase,
  Projects: Code2,
  Academic: GraduationCap,
};

const Experience = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: 'clamp(80px, 10vw, 130px) 24px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '64px' }}
      >
        <span className="section-label" style={{ marginBottom: '18px' }}>
          Experience &amp; Milestones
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
          Where I&apos;ve built &amp; grown
        </h2>
        <p
          style={{
            color: 'var(--color-text-secondary)',
            maxWidth: '580px',
            margin: '0 auto',
            lineHeight: 1.7,
            fontSize: '1rem',
          }}
        >
          Hands-on internship experience, full-stack builds, and academic milestones shaping my engineering workflow.
        </p>
      </motion.div>

      {/* Vertical Timeline */}
      <div style={{ position: 'relative', maxWidth: '880px', margin: '0 auto' }}>
        {/* Connecting Vertical Line */}
        <div
          style={{
            position: 'absolute',
            left: '21px',
            top: '20px',
            bottom: '20px',
            width: '2px',
            background: 'linear-gradient(to bottom, var(--color-accent), rgba(var(--accent-rgb), 0.15))',
            borderRadius: '2px',
          }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {experiences.map((exp, idx) => {
            const Icon = typeIconMap[exp.type];
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                style={{
                  display: 'flex',
                  gap: '24px',
                  alignItems: 'flex-start',
                  position: 'relative',
                }}
              >
                {/* Timeline Node */}
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    background: 'var(--color-bg-card)',
                    border: `2px solid ${exp.color}`,
                    boxShadow: `0 0 20px ${exp.color}35`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: exp.color,
                    flexShrink: 0,
                    zIndex: 2,
                    marginTop: '14px',
                  }}
                >
                  <Icon size={18} />
                </div>

                {/* Card */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <SpotlightCard style={{ padding: '28px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '12px',
                        marginBottom: '12px',
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            color: exp.color,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                          }}
                        >
                          {exp.type} · {exp.period}
                        </span>
                        <h3
                          style={{
                            fontSize: '1.18rem',
                            fontWeight: 700,
                            color: 'var(--color-text-primary)',
                            marginTop: '4px',
                          }}
                        >
                          {exp.role}
                        </h3>
                        <p style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-accent-2)', marginTop: '2px' }}>
                          {exp.organization}
                        </p>
                      </div>

                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.73rem',
                          color: 'var(--color-text-muted)',
                          padding: '5px 10px',
                          borderRadius: '8px',
                          background: 'var(--surface-subtle)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>

                    <p
                      style={{
                        color: 'var(--color-text-secondary)',
                        fontSize: '0.92rem',
                        lineHeight: 1.7,
                        marginBottom: '16px',
                      }}
                    >
                      {exp.summary}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
                      {exp.highlights.map(item => (
                        <div
                          key={item}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '9px',
                            fontSize: '0.86rem',
                            color: 'var(--color-text-secondary)',
                            lineHeight: 1.6,
                          }}
                        >
                          <CheckCircle2 size={14} color={exp.color} style={{ marginTop: '4px', flexShrink: 0 }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                      {exp.tags.map(tag => (
                        <span key={tag} className="tag-badge" style={{ fontSize: '0.7rem' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
