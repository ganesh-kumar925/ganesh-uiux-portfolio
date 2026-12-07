import { useEffect, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, Sparkles, Copy, Check, MapPin, FileText } from 'lucide-react';
import { profile, techTicker } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface HeroProps {
  onNotify: (message: string) => void;
  onOpenResume: () => void;
}

const roles = ['Full Stack Web Developer', 'React & Node.js Developer', 'Cloud Computing Student'];

const Hero = ({ onNotify, onOpenResume }: HeroProps) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const current = roles[roleIndex];
    let i = 0;
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      const type = () => {
        if (i <= current.length) {
          setDisplayed(current.slice(0, i));
          i++;
          timeout = setTimeout(type, 65);
        } else {
          timeout = setTimeout(() => setTyping(false), 2000);
        }
      };
      type();
    } else {
      const erase = () => {
        if (i >= 0) {
          setDisplayed(current.slice(0, i));
          i--;
          timeout = setTimeout(erase, 35);
        } else {
          setRoleIndex(r => (r + 1) % roles.length);
          setTyping(true);
        }
      };
      i = current.length;
      erase();
    }

    return () => clearTimeout(timeout);
  }, [roleIndex, typing]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    onNotify('Email copied to clipboard');
    setTimeout(() => setCopied(false), 2200);
  };

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 12, y: px * 12 });
  };

  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        padding: '112px 24px 64px',
        overflow: 'hidden',
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(124,110,245,0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,110,245,0.045) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 45%, black, transparent)',
        }}
      />

      {/* Hero ambient glow */}
      <div
        style={{
          position: 'absolute',
          width: '820px',
          height: '820px',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle, rgba(124,110,245,0.14) 0%, rgba(56,189,248,0.05) 35%, transparent 68%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1150px', width: '100%' }}>
        <div className="hero-grid">
          {/* Left Column: Text & CTAs */}
          <div className="hero-content">
            {/* Availability Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 14px',
                  background: 'rgba(52, 211, 153, 0.08)',
                  border: '1px solid rgba(52, 211, 153, 0.28)',
                  borderRadius: '100px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: '#34d399',
                  letterSpacing: '0.04em',
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: '#34d399',
                    boxShadow: '0 0 10px #34d399',
                  }}
                />
                Open to Opportunities
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  background: 'rgba(124, 110, 245, 0.08)',
                  border: '1px solid rgba(124, 110, 245, 0.22)',
                  borderRadius: '100px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <MapPin size={12} color="var(--color-accent-2)" />
                {profile.location}
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.6rem, 5.4vw, 4.5rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                color: 'var(--color-text-primary)',
                marginBottom: '16px',
                letterSpacing: '-0.025em',
              }}
            >
              {profile.shortName}
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              style={{
                fontSize: 'clamp(1.15rem, 2.5vw, 1.75rem)',
                fontWeight: 600,
                marginBottom: '20px',
                minHeight: '2.4rem',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span className="gradient-text">{displayed}</span>
              <span className="typewriter-cursor" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                fontSize: 'clamp(0.98rem, 1.5vw, 1.12rem)',
                color: 'var(--color-text-secondary)',
                maxWidth: '540px',
                marginBottom: '34px',
                lineHeight: 1.75,
              }}
            >
              {profile.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '34px' }}
            >
              <button
                id="hero-view-work"
                className="btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>View My Work</span>
                <ArrowRight size={16} />
              </button>

              <button
                id="hero-resume-btn"
                type="button"
                className="btn-secondary"
                onClick={onOpenResume}
              >
                <FileText size={15} />
                <span>Resume</span>
              </button>

              <button
                id="hero-contact-btn"
                type="button"
                className="btn-secondary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get in Touch
              </button>

              <button
                id="hero-copy-email"
                type="button"
                onClick={handleCopyEmail}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: copied ? 'rgba(52, 211, 153, 0.12)' : 'var(--surface-subtle)',
                  border: copied ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid var(--border-subtle)',
                  color: copied ? '#10b981' : 'var(--color-text-secondary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </motion.div>

            {/* Social Links & Shortcut Hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}
            >
              {[
                { icon: <GithubIcon />, href: profile.github, label: 'GitHub', id: 'hero-github' },
                { icon: <LinkedinIcon />, href: profile.linkedin, label: 'LinkedIn', id: 'hero-linkedin' },
                { icon: <Mail size={18} />, href: `mailto:${profile.email}`, label: 'Email', id: 'hero-email' },
              ].map(item => (
                <a
                  key={item.id}
                  id={item.id}
                  href={item.href}
                  target={item.href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(124, 110, 245, 0.08)',
                    border: '1px solid rgba(124, 110, 245, 0.2)',
                    color: 'var(--color-text-secondary)',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget;
                    el.style.background = 'rgba(124, 110, 245, 0.2)';
                    el.style.borderColor = 'rgba(167, 139, 250, 0.5)';
                    el.style.color = 'var(--color-text-primary)';
                    el.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget;
                    el.style.background = 'rgba(124, 110, 245, 0.08)';
                    el.style.borderColor = 'rgba(124, 110, 245, 0.2)';
                    el.style.color = 'var(--color-text-secondary)';
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  {item.icon}
                </a>
              ))}

              <span
                className="hide-mobile"
                style={{
                  marginLeft: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--color-text-muted)',
                }}
              >
                Press{' '}
                <kbd
                  style={{
                    padding: '2px 6px',
                    borderRadius: '6px',
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  Ctrl+K
                </kbd>{' '}
                to jump anywhere
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Tilt Profile Card */}
          <motion.div
            className="hero-portrait-col"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{ perspective: '1000px' }}
          >
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              style={{
                position: 'relative',
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.18s ease-out',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Subtle orbital ring behind portrait */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-26px',
                  borderRadius: '38px',
                  border: '1px dashed rgba(124, 110, 245, 0.22)',
                  pointerEvents: 'none',
                }}
              />

              <div className="hero-portrait-card animate-float">
                {/* Top floating pill */}
                <div
                  className="hero-badge-top tag-badge"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    background: 'rgba(13, 13, 24, 0.92)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.45)',
                  }}
                >
                  <Sparkles size={11} color="#38bdf8" /> Full Stack
                </div>

                {/* Photo Container */}
                <div className="hero-portrait-inner">
                  {!imgError ? (
                    <>
                      <img
                        src={profile.photo}
                        alt={profile.shortName}
                        onError={() => setImgError(true)}
                        className="hero-portrait-img"
                      />
                      {/* Bottom subtle vignette for legibility */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to top, rgba(10,10,18,0.65) 0%, transparent 40%)',
                          pointerEvents: 'none',
                        }}
                      />
                    </>
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'radial-gradient(circle at 50% 30%, rgba(124, 110, 245, 0.25), rgba(15, 15, 26, 0.95))',
                        padding: '24px',
                        textAlign: 'center',
                      }}
                    >
                      <div
                        style={{
                          width: '90px',
                          height: '90px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, rgba(124, 110, 245, 0.6), rgba(251, 113, 133, 0.4))',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.8rem',
                          fontWeight: 700,
                          color: '#ffffff',
                          boxShadow: '0 8px 24px rgba(124, 110, 245, 0.4)',
                          marginBottom: '16px',
                          fontFamily: 'var(--font-sans)',
                        }}
                      >
                        GKR
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                        {profile.shortName}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--color-accent-2)', fontFamily: 'var(--font-mono)' }}>
                        Full Stack Developer
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom floating pill */}
                <div className="hero-badge-bottom">
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '6px 15px',
                      borderRadius: '100px',
                      background: 'rgba(13, 13, 24, 0.94)',
                      border: '1px solid rgba(124, 110, 245, 0.38)',
                      boxShadow: '0 10px 24px rgba(0, 0, 0, 0.5)',
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                    Parul University · &apos;27
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tech Stack Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          style={{
            marginTop: '64px',
            overflow: 'hidden',
            maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
            borderTop: '1px solid rgba(124, 110, 245, 0.12)',
            borderBottom: '1px solid rgba(124, 110, 245, 0.12)',
            padding: '14px 0',
          }}
        >
          <div
            className="animate-marquee"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '28px',
              width: 'max-content',
            }}
          >
            {[...techTicker, ...techTicker].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--color-text-muted)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--color-accent)' }} />
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        onClick={scrollDown}
        id="hero-scroll-down"
        aria-label="Scroll down"
        style={{
          marginTop: '28px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--color-text-muted)',
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
