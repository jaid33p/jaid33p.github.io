import { useState } from 'react';
import { socialLinks } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import type { SocialLink } from '../types';
import { C, shadow } from '../tokens';

const iconMap: Record<SocialLink['icon'], string> = {
  email: '✉️', linkedin: '💼', github: '🐙', phone: '📞',
};

// Formspree endpoint — create a form at https://formspree.io and drop its
// id here (e.g. 'https://formspree.io/f/abcdwxyz').
const FORM_ENDPOINT = 'https://formspree.io/f/mqpkwyqv';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const { ref, inView } = useInView('-40px');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.04)',
    border: `1px solid ${C.border2}`,
    borderRadius: 8, padding: '0.72rem 1rem',
    color: C.text, fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '0.9rem', outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s', width: '100%',
  };

  return (
    <section id="contact" style={{ maxWidth: 1080, margin: '0 auto', padding: '5rem 2rem 6rem' }}>
      <div ref={ref} style={{
        background: '#141b24',
        border: `1px solid ${C.border2}`,
        borderRadius: 20, padding: '3rem',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem',
        alignItems: 'start', boxShadow: shadow.lg,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
        position: 'relative', overflow: 'hidden',
      }} className="contact-grid">

        {/* Radial glow top-right */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 280, height: 280, background: 'radial-gradient(circle, rgba(74,158,186,0.08) 0%, transparent 65%)', pointerEvents: 'none' }} />

        {/* Left */}
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.5rem' }}>Let's connect</div>
          <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '2rem', color: '#eef0f4', marginBottom: '0.75rem', lineHeight: 1.2 }}>Open to new opportunities</h2>
          <p style={{ color: C.text2, fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.8 }}>
            Actively looking for full-stack, backend, and applied AI engineering roles across Canada. Whether you have a specific role in mind or just want to say hello — I'd love to hear from you.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {socialLinks.map((link) => (
              <a key={link.url} href={link.url}
                target={link.icon !== 'email' && link.icon !== 'phone' ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  color: C.text2, textDecoration: 'none', fontSize: '0.875rem',
                  padding: '0.6rem 0.85rem', background: 'rgba(255,255,255,0.03)',
                  borderRadius: 8, border: `1px solid ${C.border}`,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = C.text; e.currentTarget.style.borderColor = C.border2; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = C.text2; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
              >
                <div style={{ width: 30, height: 30, borderRadius: 6, background: C.accentLt, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}>
                  {iconMap[link.icon]}
                </div>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {(['name', 'email'] as const).map((field) => (
            <div key={field} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label htmlFor={`contact-${field}`} style={{ fontSize: '0.75rem', color: C.text3, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {field === 'name' ? 'Your name' : 'Email address'}
              </label>
              <input
                id={`contact-${field}`}
                name={field}
                type={field === 'email' ? 'email' : 'text'}
                placeholder={field === 'name' ? 'Alex Chen' : 'alex@company.com'}
                value={form[field]}
                onChange={(e) => setForm((p) => ({ ...p, [field]: e.target.value }))}
                required
                style={inputStyle}
                onFocus={(e) => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.boxShadow = `0 0 0 3px ${C.accentLt}`; }}
                onBlur={(e)  => { e.currentTarget.style.borderColor = C.border2; e.currentTarget.style.boxShadow = 'none'; }}
              />
            </div>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label htmlFor="contact-message" style={{ fontSize: '0.75rem', color: C.text3, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Message</label>
            <textarea id="contact-message" name="message" rows={5} placeholder="Tell me about the role or just say hello…"
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              required
              style={{ ...inputStyle, resize: 'none' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.boxShadow = `0 0 0 3px ${C.accentLt}`; }}
              onBlur={(e)  => { e.currentTarget.style.borderColor = C.border2; e.currentTarget.style.boxShadow = 'none'; }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button type="submit" disabled={status === 'sending'} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, alignSelf: 'flex-start',
              padding: '0.72rem 1.6rem', borderRadius: 8, fontSize: '0.9rem',
              fontWeight: 500, background: C.accent, color: '#fff',
              border: 'none', cursor: status === 'sending' ? 'default' : 'pointer',
              opacity: status === 'sending' ? 0.7 : 1,
              boxShadow: '0 2px 12px rgba(74,158,186,0.3)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = C.accent2; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(74,158,186,0.35)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(74,158,186,0.3)'; }}
            >
              {status === 'sending' ? 'Sending…' : '↗ Send message'}
            </button>
            {status === 'sent' && (
              <span style={{ fontSize: '0.85rem', color: C.teal }} role="status">Thanks — I'll get back to you soon.</span>
            )}
            {status === 'error' && (
              <span style={{ fontSize: '0.85rem', color: '#e08a8a' }} role="status">
                Something went wrong — email me directly at{' '}
                <a href="mailto:jaideep.lallar@gmail.com" style={{ color: '#e08a8a' }}>jaideep.lallar@gmail.com</a>.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
