import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, MapPin, Code2, Palette, Cpu } from 'lucide-react';
import { profile } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: 'clamp(80px, 10vw, 130px) 24px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      {/* Header */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{ marginBottom: '48px' }}
      >
        <span className="section-label" style={{ marginBottom: '18px' }}>About Me</span>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
            fontWeight: 400,
            lineHeight: 1.15,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.02em',
          }}
        >
          Designing with purpose,{' '}
          <span className="gradient-text">building with precision.</span>
        </h2>
      </motion.div>

      {/* Bento Grid */}
      <div className="bento-grid">
        {/* Card 1: Main Story */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="bento-span-7"
        >
          <SpotlightCard style={{ padding: '34px', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <span className="tag-badge">Overview</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                CSE (Cloud Computing)
              </span>
            </div>

            <p
              style={{
                color: 'var(--color-text-secondary)',
                fontSize: '1.02rem',
                lineHeight: 1.8,
                marginBottom: '18px',
              }}
            >
              I&apos;m <strong style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>Ganesh Kumar Reddy</strong> — a B.Tech student in Computer Science and Engineering (Cloud Computing) at Parul University, with a strong interest in how thoughtful UI design and clean code intersect to create meaningful digital experiences.
            </p>

            <p
              style={{
                color: 'var(--color-text-secondary)',
                fontSize: '0.98rem',
                lineHeight: 1.8,
                marginBottom: '26px',
              }}
            >
              I approach full-stack development with a focus on clean architecture, performance, and user-friendly interfaces — translating real-world ideas into working applications using React, Node.js, Express, MongoDB, and modern web tools.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                paddingTop: '18px',
                borderTop: '1px solid rgba(124, 110, 245, 0.14)',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', fontSize: '0.84rem' }}>
                <GraduationCap size={15} color="var(--color-accent-2)" />
                <span>{profile.education.university}</span>
              </div>
              <span style={{ color: 'var(--color-text-muted)' }}>·</span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', fontSize: '0.84rem' }}>
                <MapPin size={15} color="var(--color-accent-2)" />
                <span>{profile.location}</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Card 2: Snapshot & Metrics */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="bento-span-5"
        >
          <SpotlightCard style={{ padding: '32px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  At a Glance
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.74rem',
                    fontFamily: 'var(--font-mono)',
                    color: '#34d399',
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                  Active Builder
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {[
                  { value: '7+', label: 'Projects Built', accent: '#7c6ef5' },
                  { value: profile.education.cgpa, label: 'Current CGPA', accent: '#38bdf8' },
                  { value: profile.education.graduation, label: 'Graduating Year', accent: '#34d399' },
                  { value: '5+', label: 'Core Stacks', accent: '#fbbf24' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '18px 16px',
                      background: 'var(--surface-subtle)',
                      borderRadius: '14px',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '1.75rem',
                        fontWeight: 700,
                        color: stat.accent,
                        fontFamily: 'var(--font-mono)',
                        lineHeight: 1.15,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '6px' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: '20px',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(var(--accent-rgb), 0.09)',
                border: '1px solid var(--color-border)',
                fontSize: '0.82rem',
                color: 'var(--color-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>{profile.availability}</span>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Card 3: Full-Stack Engineering */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="bento-span-4"
        >
          <SpotlightCard style={{ padding: '26px', height: '100%' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(124, 110, 245, 0.14)',
                border: '1px solid rgba(124, 110, 245, 0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-accent-2)',
                marginBottom: '16px',
              }}
            >
              <Code2 size={20} />
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '8px' }}>
              Full-Stack Engineering
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
              End-to-end web apps with React, Node.js, Express, REST APIs, and MongoDB or SQLite databases.
            </p>
          </SpotlightCard>
        </motion.div>

        {/* Card 4: Frontend & UI Craft */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="bento-span-4"
        >
          <SpotlightCard style={{ padding: '26px', height: '100%' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(251, 113, 133, 0.12)',
                border: '1px solid rgba(251, 113, 133, 0.26)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fb7185',
                marginBottom: '16px',
              }}
            >
              <Palette size={20} />
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '8px' }}>
              Frontend &amp; Responsive UI
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
              Component-driven interfaces focused on visual hierarchy, accessibility basics, and responsive layouts.
            </p>
          </SpotlightCard>
        </motion.div>

        {/* Card 5: Current Focus */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="bento-span-4"
        >
          <SpotlightCard style={{ padding: '26px', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'rgba(56, 189, 248, 0.12)',
                  border: '1px solid rgba(56, 189, 248, 0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38bdf8',
                }}
              >
                <Cpu size={20} />
              </div>
              <span className="wip-badge">Focus</span>
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '8px' }}>
              Currently Exploring
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
              Building the <strong style={{ color: 'var(--color-text-primary)' }}>AI Resume Builder</strong> while deepening AWS Cloud Computing &amp; DSA skills.
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
