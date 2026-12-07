import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Mail,
  Send,
  ArrowUpRight,
  Copy,
  Check,
  ArrowUp,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface ContactProps {
  onNotify: (message: string) => void;
}

const topics = ['Internship', 'Full-Stack Role', 'Collaboration', 'General Inquiry'] as const;

const Contact = ({ onNotify }: ContactProps) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const [topic, setTopic] = useState<(typeof topics)[number]>('Internship');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    onNotify('Email copied to clipboard');
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const getMailtoUrl = () => {
    const subject = `[Portfolio · ${topic}]${senderName.trim() ? ` from ${senderName.trim()}` : ''}`;
    const body = message.trim()
      ? `${message.trim()}\n\n— ${senderName.trim() || 'Portfolio Visitor'}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`
      : `Hi Ganesh,\n\nI came across your portfolio and would love to connect regarding ${topic.toLowerCase()}.`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          topic,
          message: message.trim(),
          _subject: `[Portfolio · ${topic}] Message from ${senderName.trim()}`,
          _template: 'table',
        }),
      });

      const data = await response.json();
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('sent');
        setSenderName('');
        setSenderEmail('');
        setMessage('');
        onNotify('Message sent successfully!');
      } else {
        throw new Error('Submission could not be completed');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Direct delivery could not complete right now. You can send via your email app below.');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '12px',
    background: 'var(--surface-input)',
    border: '1px solid var(--color-border)',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: 'clamp(80px, 10vw, 130px) 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '680px',
          height: '420px',
          background: 'radial-gradient(ellipse, rgba(var(--accent-rgb), 0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '960px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <span className="section-label" style={{ marginBottom: '18px' }}>Get In Touch</span>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 400,
              color: 'var(--color-text-primary)',
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              marginBottom: '18px',
            }}
          >
            Let&apos;s work <span className="gradient-text">together</span>
          </h2>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              fontSize: '1rem',
              lineHeight: 1.7,
              maxWidth: '560px',
              margin: '0 auto',
            }}
          >
            Open to internships, placement opportunities, and collaborative full-stack projects. Send a message directly or connect on LinkedIn and GitHub.
          </p>
        </motion.div>

        {/* Interactive Message Composer + Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '22px',
            marginBottom: '56px',
          }}
        >
          {/* Left: In-Page Contact Form */}
          <SpotlightCard style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <h3 style={{ fontSize: '1.08rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                Send a Message
              </h3>
              <span className="tag-badge" style={{ fontSize: '0.66rem' }}>Direct Inbox</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '18px' }}>
              Delivered straight to my inbox — no mail client setup required.
            </p>

            {status === 'sent' ? (
              <div
                style={{
                  padding: '28px 20px',
                  borderRadius: '16px',
                  background: 'rgba(52, 211, 153, 0.08)',
                  border: '1px solid rgba(52, 211, 153, 0.3)',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={36} color="#34d399" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '6px' }}>
                  Message Received!
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '18px' }}>
                  Thanks for reaching out. I&apos;ll get back to you at your email address soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn-secondary"
                  style={{ padding: '8px 18px', fontSize: '0.82rem' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Topic Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                  {topics.map(t => {
                    const active = topic === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '999px',
                          fontSize: '0.76rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                          border: active ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                          background: active ? 'rgba(var(--accent-rgb), 0.22)' : 'var(--surface-subtle)',
                          color: active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <input
                    type="text"
                    value={senderName}
                    onChange={e => setSenderName(e.target.value)}
                    placeholder="Your name *"
                    aria-label="Your name"
                    style={inputStyle}
                  />
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={e => setSenderEmail(e.target.value)}
                    placeholder="Your email *"
                    aria-label="Your email"
                    style={inputStyle}
                  />
                </div>

                <textarea
                  rows={4}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Write a brief message about the opportunity or project... *"
                  aria-label="Your message"
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '104px' }}
                />

                {errorMsg && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      background: 'rgba(251, 113, 133, 0.1)',
                      border: '1px solid rgba(251, 113, 133, 0.3)',
                      color: '#fb7185',
                      fontSize: '0.8rem',
                    }}
                  >
                    <AlertCircle size={15} style={{ flexShrink: 0 }} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    id="contact-email-cta"
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary"
                    style={{ flex: 1, padding: '12px 20px', fontSize: '0.88rem', opacity: status === 'sending' ? 0.75 : 1 }}
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={15} style={{ animation: 'spinSlow 1s linear infinite' }} />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={getMailtoUrl()}
                    className="btn-secondary"
                    style={{ padding: '11px 16px', fontSize: '0.84rem' }}
                    title="Open in your default email app"
                  >
                    <Mail size={14} />
                    <span>Email App</span>
                  </a>
                </div>
              </form>
            )}
          </SpotlightCard>

          {/* Right: Direct Channels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Direct Email Copy Card */}
            <SpotlightCard style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '11px',
                      background: 'rgba(var(--accent-rgb), 0.15)',
                      border: '1px solid rgba(var(--accent-rgb), 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-accent)',
                    }}
                  >
                    <Mail size={18} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--color-text-primary)' }}>Direct Email</p>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                      {profile.email}
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  id="contact-copy-email"
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-secondary"
                  style={{ flex: 1, padding: '9px 14px', fontSize: '0.82rem' }}
                >
                  {copiedEmail ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy Address'}</span>
                </button>
                <a
                  id="contact-email"
                  href={`mailto:${profile.email}`}
                  className="btn-primary"
                  style={{ padding: '9px 16px', fontSize: '0.82rem' }}
                >
                  <span>Mailto</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </SpotlightCard>

            {/* GitHub & LinkedIn Cards */}
            {[
              {
                id: 'contact-github',
                icon: <GithubIcon size={20} />,
                label: 'GitHub',
                sub: '@ganesh-kumar925',
                href: profile.github,
                color: 'var(--color-text-primary)',
              },
              {
                id: 'contact-linkedin',
                icon: <LinkedinIcon size={20} />,
                label: 'LinkedIn',
                sub: 'Ganesh Kumar Reddy',
                href: profile.linkedin,
                color: '#0ea5e9',
              },
            ].map(item => (
              <a
                key={item.id}
                id={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <SpotlightCard
                  style={{
                    padding: '20px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                  }}
                >
                  <div style={{ color: item.color, flexShrink: 0 }}>{item.icon}</div>
                  <div style={{ textAlign: 'left' }}>
                    <p style={{ fontWeight: 600, fontSize: '0.94rem', color: 'var(--color-text-primary)' }}>{item.label}</p>
                    <p style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                      {item.sub}
                    </p>
                  </div>
                  <ArrowUpRight size={16} color="var(--color-text-muted)" style={{ marginLeft: 'auto' }} />
                </SpotlightCard>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Footer bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          style={{
            paddingTop: '28px',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
              Designed &amp; built by{' '}
              <span style={{ color: 'var(--color-accent)' }}>{profile.name}</span>
              {' '}· {new Date().getFullYear()}
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.74rem', marginTop: '4px', opacity: 0.75 }}>
              Built with React, Vite &amp; Tailwind CSS
            </p>
          </div>

          <button
            type="button"
            onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '10px',
              background: 'rgba(var(--accent-rgb), 0.08)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              cursor: 'pointer',
            }}
          >
            <ArrowUp size={13} />
            <span>Back to top</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
