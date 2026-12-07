import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ExternalLink,
  Download,
  CheckCircle2,
  Eye,
  X,
  Calendar,
  ShieldCheck,
  Clock,
  FileText,
} from 'lucide-react';
import { certificates, type CertificateItem } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const CertificatePreviewModal = ({
  cert,
  onClose,
}: {
  cert: CertificateItem | null;
  onClose: () => void;
}) => {
  useEffect(() => {
    if (!cert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cert, onClose]);

  const isImage = cert ? /\.(png|jpe?g|webp)$/i.test(cert.fileUrl) : false;

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} preview`}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 210,
            background: 'rgba(5, 5, 10, 0.8)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '820px',
              background: 'var(--surface-modal)',
              border: `1px solid ${cert.color}40`,
              borderRadius: '22px',
              padding: '24px',
              boxShadow: '0 30px 90px rgba(0, 0, 0, 0.75)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: '0.8rem', color: cert.color, fontFamily: 'var(--font-mono)' }}>
                  {cert.issuer} · Issued {cert.issuedDate}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: '7px 14px', fontSize: '0.78rem' }}
                  >
                    <ShieldCheck size={13} />
                    <span>Verify Online</span>
                  </a>
                )}
                <a
                  href={cert.fileUrl}
                  download={cert.fileName}
                  className="btn-primary"
                  style={{ padding: '7px 14px', fontSize: '0.78rem' }}
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  style={{
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border-subtle)',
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

            <div
              style={{
                width: '100%',
                height: '62vh',
                borderRadius: '14px',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                background: '#090910',
              }}
            >
              {isImage ? (
                <img
                  src={cert.fileUrl}
                  alt={cert.title}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              ) : (
                <iframe
                  src={cert.fileUrl}
                  title={cert.title}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Certificates = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  const [availableCerts, setAvailableCerts] = useState<Record<string, boolean>>({});
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    certificates.forEach(cert => {
      if (cert.fileUrl) {
        fetch(cert.fileUrl, { method: 'HEAD' })
          .then(res => {
            const contentType = res.headers.get('content-type') || '';
            if (res.ok && !contentType.includes('text/html')) {
              setAvailableCerts(prev => ({ ...prev, [cert.id]: true }));
            }
          })
          .catch(() => {});
      }
    });
  }, []);

  return (
    <section
      id="certificates"
      ref={ref}
      style={{
        padding: 'clamp(80px, 10vw, 130px) 24px',
        background: 'var(--surface-section)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span className="section-label" style={{ marginBottom: '18px' }}>
            Certificates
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
            Certifications &amp; Learning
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
            Earned credentials across cloud computing, generative AI, and project management — with direct credential verification.
          </p>
        </motion.div>

        {/* Certificate Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {certificates.map((cert, i) => {
            const isPdfReady = cert.isAvailable || !!availableCerts[cert.id];

            return (
              <motion.div
                key={cert.id || cert.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                style={{ height: '100%' }}
              >
                <SpotlightCard
                  style={{
                    padding: '30px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    borderTop: `2px solid ${cert.color}65`,
                  }}
                >
                  <div>
                    {/* Top row: Icon & Issuer */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        marginBottom: '20px',
                      }}
                    >
                      <div
                        style={{
                          width: '52px',
                          height: '52px',
                          borderRadius: '16px',
                          background: `${cert.color}16`,
                          border: `1px solid ${cert.color}32`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem',
                          flexShrink: 0,
                        }}
                      >
                        {cert.icon}
                      </div>

                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: cert.color,
                          letterSpacing: '0.07em',
                          textTransform: 'uppercase',
                          padding: '5px 10px',
                          borderRadius: '8px',
                          background: `${cert.color}12`,
                          border: `1px solid ${cert.color}28`,
                        }}
                      >
                        {cert.issuer}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontWeight: 700,
                        fontSize: '1.14rem',
                        color: 'var(--color-text-primary)',
                        marginBottom: '10px',
                        lineHeight: 1.35,
                      }}
                    >
                      {cert.title}
                    </h3>

                    {/* Metadata Row: Date, Duration, Credential Code */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '12px',
                        marginBottom: '14px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.73rem',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Calendar size={12} color={cert.color} />
                        {cert.issuedDate}
                      </span>
                      {cert.duration && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          <Clock size={12} color={cert.color} />
                          {cert.duration}
                        </span>
                      )}
                    </div>

                    <p
                      style={{
                        color: 'var(--color-text-secondary)',
                        fontSize: '0.88rem',
                        lineHeight: 1.68,
                        marginBottom: '14px',
                      }}
                    >
                      {cert.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                      {cert.skills.map(sk => (
                        <span key={sk} className="tag-badge" style={{ fontSize: '0.67rem' }}>
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Credential Verification & PDF Actions */}
                  <div className="cert-actions-wrapper">
                    <div className="cert-status-notice ready">
                      <CheckCircle2 size={14} />
                      <span>
                        {cert.credentialId ? `Credential · ${cert.credentialId}` : 'Verified Certificate'}
                      </span>
                    </div>

                    <div className="cert-btn-group">
                      {cert.verifyUrl && (
                        <a
                          id={`verify-cert-${cert.id}`}
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-btn cert-btn-view"
                          title={`Verify ${cert.title}`}
                        >
                          <ShieldCheck size={14} />
                          <span>Verify Credential</span>
                          <ExternalLink size={12} />
                        </a>
                      )}

                      {isPdfReady && (
                        <>
                          <button
                            id={`view-cert-${cert.id}`}
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="cert-btn cert-btn-view"
                            title={`Preview ${cert.title}`}
                          >
                            <Eye size={14} />
                            <span>View PDF</span>
                          </button>
                          <a
                            id={`download-cert-${cert.id}`}
                            href={cert.fileUrl}
                            download={cert.fileName}
                            className="cert-btn cert-btn-download"
                            title={`Download ${cert.fileName}`}
                          >
                            <Download size={14} />
                            <span>PDF</span>
                          </a>
                        </>
                      )}

                      {!cert.verifyUrl && !isPdfReady && (
                        <div
                          style={{
                            flex: 1,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '7px',
                            padding: '9px 14px',
                            borderRadius: '10px',
                            background: 'var(--surface-subtle)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--color-text-secondary)',
                            fontSize: '0.8rem',
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          <FileText size={13} color={cert.color} />
                          <span>{cert.credentialId}</span>
                        </div>
                      )}
                    </div>

                    {!isPdfReady && (
                      <span
                        style={{
                          fontSize: '0.68rem',
                          color: 'var(--color-text-muted)',
                          fontFamily: 'var(--font-mono)',
                          textAlign: 'center',
                          marginTop: '2px',
                        }}
                      >
                        Optional PDF: public/certificates/{cert.fileName}
                      </span>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <CertificatePreviewModal cert={previewCert} onClose={() => setPreviewCert(null)} />
    </section>
  );
};

export default Certificates;
