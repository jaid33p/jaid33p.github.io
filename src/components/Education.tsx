import { useInView } from '../hooks/useInView';
import { education } from '../data/portfolio';
import { C, shadow, card } from '../tokens';

export default function Education() {
  const { ref: hRef, inView: hIn } = useInView('-60px');
  const { ref: gRef, inView: gIn } = useInView('-40px');

  return (
    <section id="education" style={{ maxWidth: 1080, margin: '0 auto', padding: '5rem 2rem' }}>
      <div ref={hRef} style={{ opacity: hIn ? 1 : 0, transform: hIn ? 'translateY(0)' : 'translateY(22px)', transition: 'opacity 0.6s ease, transform 0.6s ease', marginBottom: '3rem' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.5rem' }}>Academic Background</div>
        <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#eef0f4', lineHeight: 1.2, marginBottom: '0.75rem' }}>Education</h2>
        <p style={{ color: C.text2, maxWidth: 540, fontSize: '1rem', lineHeight: 1.75 }}>Computer Science education spanning foundational engineering through advanced graduate study in Canada.</p>
      </div>

      <div ref={gRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.15rem' }}>
        {education.map((edu, i) => (
          <div key={edu.school} style={{
            ...card,
            padding: '1.75rem',
            display: 'flex', gap: '1.1rem', alignItems: 'flex-start',
            boxShadow: shadow.sm,
            position: 'relative', overflow: 'hidden',
            opacity: gIn ? 1 : 0,
            transform: gIn ? 'translateY(0)' : 'translateY(26px)',
            transition: `opacity 0.65s ease ${i * 130}ms, transform 0.65s ease ${i * 130}ms`,
          }}>
            {/* Accent left-edge bar */}
            <div style={{ position: 'absolute', left: 0, top: '1.75rem', bottom: '1.75rem', width: 2, background: 'rgba(74,158,186,0.3)', borderRadius: '0 2px 2px 0' }} />
            <div style={{ width: 46, height: 46, borderRadius: 10, flexShrink: 0, background: C.accentLt, border: `1px solid ${C.accentMd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
              {edu.icon}
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#eef0f4', marginBottom: '0.2rem' }}>{edu.degree}</div>
              <div style={{ fontSize: '0.875rem', color: C.accent, fontWeight: 500, marginBottom: '0.25rem' }}>{edu.school}</div>
              <div style={{ fontSize: '0.8rem', color: C.text2 }}>{edu.period} · {edu.location}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
