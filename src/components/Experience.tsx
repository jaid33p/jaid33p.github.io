import { useInView } from '../hooks/useInView';
import { experiences } from '../data/portfolio';
import type { Experience } from '../types';
import { C, shadow, card } from '../tokens';

function ExpCard({ exp, delay }: { exp: Experience; delay: number }) {
  const { ref, inView } = useInView();

  return (
    <div ref={ref} style={{
      ...card,
      padding: '1.75rem 2rem',
      boxShadow: shadow.sm,
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(32px)',
      transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                   transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                   box-shadow 0.25s, border-color 0.25s`,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.45)';
      e.currentTarget.style.borderColor = C.border2;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = shadow.sm;
      e.currentTarget.style.borderColor = C.border;
    }}
    >
      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#eef0f4', marginBottom: '0.2rem' }}>{exp.company}</div>
          <div style={{ fontSize: '0.875rem', color: C.accent, fontWeight: 500 }}>{exp.role}</div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 500, color: C.text, whiteSpace: 'nowrap', marginBottom: '0.1rem' }}>{exp.period}</div>
          <div style={{ fontSize: '0.78rem', color: C.text2 }}>{exp.location}</div>
        </div>
      </div>

      {/* ── Bullets separated by dividers ── */}
      <ul style={{ listStyle: 'none', marginBottom: '1.5rem' }}>
        {exp.bullets.map((bullet, i) => (
          <li key={i} style={{
            display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
            fontSize: '0.875rem', color: C.text2, lineHeight: 1.72,
            padding: '0.6rem 0',
            borderTop: `1px solid ${C.border}`,
          }}>
            <span style={{
              display: 'inline-block', flexShrink: 0,
              width: 5, height: 5, borderRadius: '50%',
              background: C.accent, opacity: 0.7, marginTop: '0.55em',
            }} />
            {bullet}
          </li>
        ))}
        <li style={{ borderTop: `1px solid ${C.border}`, height: 0 }} />
      </ul>

      {/* ── Tech used — label + inline chips with filled backgrounds ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span style={{
          fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: C.text3,
          paddingTop: '0.3rem', whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          Stack:
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {exp.tags.map((tag) => (
            <span key={tag} style={{
              fontSize: '0.78rem',
              padding: '0.22rem 0.65rem',
              /* Solid filled chip — high contrast on any dark surface */
              background: 'rgba(74,158,186,0.15)',
              borderRadius: 4,
              color: '#a8d8ed',
              fontWeight: 500,
              lineHeight: 1.6,
              /* No border — the fill is the affordance */
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref, inView } = useInView('-60px');

  return (
    <section id="experience" style={{ maxWidth: 1080, margin: '0 auto', padding: '5rem 2rem' }}>
      <div ref={ref} style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(22px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        marginBottom: '3rem',
      }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.5rem' }}>
          Career
        </div>
        <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#eef0f4', lineHeight: 1.2, marginBottom: '0.75rem' }}>
          Work Experience
        </h2>
        <p style={{ color: C.text2, maxWidth: 540, fontSize: '1rem', lineHeight: 1.75 }}>
          Full-stack and backend engineering across Canada and India, spanning AI-driven products, enterprise CMS platforms, and internal tooling.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {experiences.map((exp, i) => (
          <ExpCard key={exp.company + exp.role} exp={exp} delay={i * 110} />
        ))}
      </div>
    </section>
  );
}
