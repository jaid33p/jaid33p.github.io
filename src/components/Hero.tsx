import { useEffect, useState } from 'react';
import { C } from '../tokens';

const tags = ['React', 'TypeScript', 'Java', 'Spring Boot', 'Python', 'AWS', 'Docker', 'Node.js'];

// Three alternating tag palettes
const tagPalette = [
  { bg: C.accentLt,  color: C.accent,  border: C.accentMd },
  { bg: C.goldLt,    color: '#c49a45', border: 'rgba(196,154,69,0.2)' },
  { bg: C.tealLt,    color: C.teal,    border: 'rgba(58,179,154,0.2)' },
];

export default function Hero() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 120),
      setTimeout(() => setPhase(2), 380),
      setTimeout(() => setPhase(3), 620),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const fade = (p: number, delay = 0): React.CSSProperties => ({
    opacity: phase >= p ? 1 : 0,
    transform: phase >= p ? 'translateY(0)' : 'translateY(18px)',
    transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
  });

  return (
    <section id="hero" style={{
      minHeight: 'calc(100vh - 60px)',
      display: 'flex', alignItems: 'center',
      maxWidth: 1080, margin: '0 auto',
      padding: '6rem 2rem 4rem',
    }}>
      <div className="hero-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) 310px',
        gap: '5rem', alignItems: 'center', width: '100%',
      }}>

        {/* ── Left ── */}
        <div>
          {/* Availability pill */}
          <div style={{
            ...fade(1),
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: C.teal,
            background: C.tealLt, border: '1px solid rgba(58,179,154,0.22)',
            padding: '0.35rem 0.9rem', borderRadius: 20, marginBottom: '1.75rem',
          }}>
            <span style={{
              width: 6, height: 6, background: C.teal, borderRadius: '50%',
              display: 'inline-block', animation: 'pulse 2s ease-in-out infinite',
            }} />
            Available for new opportunities
          </div>

          <h1 style={{
            ...fade(1, 60),
            fontFamily: 'DM Serif Display, Georgia, serif',
            fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
            lineHeight: 1.05, color: '#eef0f4',
            marginBottom: '0.35rem', letterSpacing: '-0.02em',
          }}>
            Jaideep Singh
          </h1>

          <p style={{
            ...fade(2),
            fontFamily: 'DM Serif Display, Georgia, serif',
            fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
            fontStyle: 'italic', color: C.accent,
            marginBottom: '1.6rem', lineHeight: 1.25,
          }}>
            Software Engineer
          </p>

          <p style={{
            ...fade(2, 80),
            color: C.text2, fontSize: '1.05rem',
            maxWidth: 500, marginBottom: '2.25rem', lineHeight: 1.85,
          }}>
            Full-stack developer with 4+ years building scalable web applications across
            React, Java, Spring Boot, and cloud infrastructure. M.Sc. Computer Science
            from Concordia University. Open to roles across Canada.
          </p>

          <div style={{
            ...fade(3),
            display: 'flex', gap: '0.85rem', flexWrap: 'wrap',
          }}>
            <button onClick={() => scrollTo('#contact')} style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '0.72rem 1.6rem', borderRadius: 8, fontSize: '0.9rem',
              fontWeight: 500, background: C.accent, color: '#fff',
              border: 'none', cursor: 'pointer',
              boxShadow: '0 2px 12px rgba(74,158,186,0.3)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = C.accent2; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(74,158,186,0.35)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(74,158,186,0.3)'; }}
            >
              Get in touch
            </button>

            <a href="/resume.pdf" download style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '0.72rem 1.4rem', borderRadius: 8, fontSize: '0.9rem',
              fontWeight: 500, background: 'transparent', color: C.text2,
              border: `1px solid ${C.border2}`, textDecoration: 'none',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = C.surface2; e.currentTarget.style.color = C.text; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.text2; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Download Resume ↓
            </a>

            {[
              { label: 'GitHub ↗',   href: 'https://github.com/jaid33p' },
              { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/jaideep-singh99/' },
            ].map((btn) => (
              <a key={btn.label} href={btn.href} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '0.72rem 1.4rem', borderRadius: 8, fontSize: '0.9rem',
                fontWeight: 500, background: 'transparent', color: C.text2,
                border: `1px solid ${C.border2}`, textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = C.surface2; e.currentTarget.style.color = C.text; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.text2; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {btn.label}
              </a>
            ))}
          </div>
        </div>

        {/* ── Right: floating skill card (no stats box) ── */}
        <div className="hero-right" style={{ ...fade(3, 100) }}>
          {/* Subtle glow behind card */}
          <div style={{
            position: 'absolute',
            width: 260, height: 260,
            background: 'radial-gradient(circle, rgba(74,158,186,0.08) 0%, transparent 70%)',
            borderRadius: '50%',
            transform: 'translate(-15%, -15%)',
            pointerEvents: 'none',
            zIndex: 0,
          }} />

          <div style={{
            position: 'relative', zIndex: 1,
            background: C.surface,
            border: `1px solid ${C.border2}`,
            borderRadius: 18,
            padding: '1.75rem',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          }}>
            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '1.4rem' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
                background: `linear-gradient(135deg, ${C.accent}, ${C.teal})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'DM Serif Display, Georgia, serif',
                fontSize: '1.2rem', color: '#fff', fontStyle: 'italic',
              }}>JS</div>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#eef0f4' }}>Jaideep Singh</div>
                <div style={{ fontSize: '0.75rem', color: C.teal, marginTop: 2 }}>Canada · Open to work</div>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${C.border}`, marginBottom: '1.25rem' }} />

            <div style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.text3, marginBottom: '0.8rem' }}>
              Core stack
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {tags.map((t, i) => {
                const p = tagPalette[i % 3];
                return (
                  <span key={t} style={{
                    fontSize: '0.78rem', padding: '0.28rem 0.7rem',
                    borderRadius: 20, fontWeight: 500,
                    background: p.bg, color: p.color, border: `1px solid ${p.border}`,
                  }}>
                    {t}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
