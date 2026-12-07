import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Eye, Cpu, ShieldCheck, TrendingUp } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const approachPillars = [
  {
    icon: <Eye size={17} />,
    title: 'Clarity First',
    desc: 'Clear visual hierarchy guides the user without friction.',
    color: '#7c6ef5',
  },
  {
    icon: <Cpu size={17} />,
    title: 'Developer Aware',
    desc: 'I consider technical constraints when designing — no impossible layouts.',
    color: '#38bdf8',
  },
  {
    icon: <ShieldCheck size={17} />,
    title: 'Honest Craft',
    desc: "I build within my actual skill set and don't overclaim expertise.",
    color: '#34d399',
  },
  {
    icon: <TrendingUp size={17} />,
    title: 'Continuous Learning',
    desc: 'Actively expanding my Figma skills and design system knowledge.',
    color: '#fbbf24',
  },
];

const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const [selectedGroup, setSelectedGroup] = useState<string>('All');

  const visibleGroups =
    selectedGroup === 'All' ? skillGroups : skillGroups.filter(g => g.label === selectedGroup);

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: 'clamp(80px, 10vw, 130px) 24px',
        background: 'var(--surface-section)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: '-120px',
          width: '440px',
          height: '440px',
          background: 'radial-gradient(circle, rgba(124,110,245,0.08) 0%, transparent 70%)',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <span className="section-label" style={{ marginBottom: '18px' }}>
            Skills &amp; Approach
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
            What I bring to the table
          </h2>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.7,
              fontSize: '1rem',
            }}
          >
            I design with a developer&apos;s lens and build with a designer&apos;s eye. Here&apos;s an honest overview
            of my current stack — growing every day.
          </p>
        </motion.div>

        {/* Design Approach Banner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12 }}
          style={{ marginBottom: '44px' }}
        >
          <SpotlightCard
            style={{
              padding: '32px',
              background: 'linear-gradient(135deg, rgba(124,110,245,0.09) 0%, rgba(167,139,250,0.04) 100%)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '22px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-accent-3)' }}>
                My Design &amp; Engineering Approach
              </h3>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--color-text-muted)' }}>
                4 Core Principles
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
              {approachPillars.map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: '18px',
                    borderRadius: '14px',
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      background: `${item.color}18`,
                      border: `1px solid ${item.color}35`,
                      color: item.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px',
                    }}
                  >
                    {item.icon}
                  </div>
                  <p style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.92rem', marginBottom: '6px' }}>
                    {item.title}
                  </p>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <div
            role="tablist"
            aria-label="Filter skill categories"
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
            {['All', ...skillGroups.map(g => g.label)].map(tab => {
              const active = selectedGroup === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(tab)}
                  style={{
                    position: 'relative',
                    padding: '7px 14px',
                    borderRadius: '10px',
                    border: 'none',
                    background: 'transparent',
                    color: active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '10px',
                        background: 'rgba(124, 110, 245, 0.35)',
                        border: '1px solid rgba(167, 139, 250, 0.45)',
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Groups */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '22px',
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, gi) => (
              <motion.div
                layout
                key={group.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: gi * 0.05 }}
              >
                <SpotlightCard style={{ padding: '28px', height: '100%' }}>
                  {/* Group Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: group.color,
                          boxShadow: `0 0 12px ${group.color}`,
                        }}
                      />
                      <h3 style={{ fontWeight: 600, fontSize: '0.96rem', color: 'var(--color-text-primary)', letterSpacing: '0.01em' }}>
                        {group.label}
                      </h3>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                      {group.items.length} skills
                    </span>
                  </div>

                  {/* Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {group.items.map(skill => (
                      <span
                        key={skill}
                        className="skill-pill"
                        style={{
                          borderColor: `${group.color}32`,
                          color: group.color === '#7c6ef5' ? 'var(--color-accent-3)' : group.color,
                          background: `${group.color}12`,
                        }}
                      >
                        {skill}
                        {skill === 'Figma (Beginner)' && (
                          <span style={{ marginLeft: '5px', fontSize: '0.68rem', opacity: 0.75 }}>(learning)</span>
                        )}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Honest note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            textAlign: 'center',
            marginTop: '40px',
            color: 'var(--color-text-muted)',
            fontSize: '0.82rem',
            fontFamily: 'var(--font-mono)',
          }}
        >
          * Skill levels are self-assessed and honestly represented. I am actively growing in all these areas.
        </motion.p>
      </div>
    </section>
  );
};

export default Skills;
