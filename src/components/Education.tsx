import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, BookOpen, Award, Calendar, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const Education = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="education"
      ref={ref}
      style={{ padding: 'clamp(80px, 10vw, 130px) 24px', maxWidth: '1200px', margin: '0 auto' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <span className="section-label" style={{ marginBottom: '18px' }}>
          Education
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.02em',
          }}
        >
          Academic background
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        style={{ maxWidth: '880px', margin: '0 auto' }}
      >
        <SpotlightCard
          style={{
            padding: 'clamp(28px, 5vw, 48px)',
            borderRadius: '28px',
          }}
        >
          {/* Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              right: '-80px',
              width: '260px',
              height: '260px',
              background: 'radial-gradient(circle, rgba(124,110,245,0.14) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'flex',
              gap: '20px',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              marginBottom: '30px',
            }}
          >
            <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start', flex: 1, minWidth: '260px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, rgba(124,110,245,0.22), rgba(56,189,248,0.12))',
                  border: '1px solid rgba(124,110,245,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={28} color="var(--color-accent-2)" />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.35rem, 2.5vw, 1.7rem)',
                    fontWeight: 400,
                    color: 'var(--color-text-primary)',
                    marginBottom: '8px',
                    lineHeight: 1.28,
                  }}
                >
                  {profile.education.degree}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                  <p style={{ color: 'var(--color-accent-2)', fontWeight: 600, fontSize: '1rem' }}>
                    {profile.education.university}
                  </p>
                  <span style={{ color: 'var(--color-text-muted)' }}>·</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                    <MapPin size={13} />
                    {profile.education.location}
                  </span>
                </div>
              </div>
            </div>

            <span className="tag-badge tag-badge-emerald">
              Class of {profile.education.graduation}
            </span>
          </div>

          <div className="hr-line" style={{ marginBottom: '26px' }} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '16px', marginBottom: '28px' }}>
            {[
              { icon: <Calendar size={16} />, label: 'Expected Graduation', value: profile.education.graduation },
              { icon: <Award size={16} />, label: 'Current CGPA', value: profile.education.cgpa },
              { icon: <BookOpen size={16} />, label: 'Specialization', value: 'Cloud Computing' },
              { icon: <GraduationCap size={16} />, label: 'Degree', value: 'B.Tech CSE' },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  padding: '16px',
                  background: 'rgba(124,110,245,0.06)',
                  borderRadius: '14px',
                  border: '1px solid rgba(124,110,245,0.14)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--color-accent-2)' }}>
                  {item.icon}
                  <span style={{ fontSize: '0.74rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {item.label}
                  </span>
                </div>
                <p style={{ fontWeight: 700, fontSize: '1.12rem', color: 'var(--color-text-primary)', fontFamily: 'var(--font-mono)' }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Core Focus Areas */}
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>
              Core Academic &amp; Technical Focus
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {profile.education.focusAreas.map(area => (
                <span key={area} className="skill-pill">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
};

export default Education;
