import { useInView } from '../hooks/useInView';
import { skillGroups } from '../data/portfolio';
import type { SkillGroup } from '../types';
import { C, shadow, card } from '../tokens';

const groupPalettes = [
  { dot: C.accent,  label: C.accent,  bar: 'rgba(74,158,186,0.18)'  },
  { dot: C.teal,    label: C.teal,    bar: 'rgba(58,179,154,0.15)'  },
  { dot: C.gold,    label: C.gold,    bar: 'rgba(196,154,69,0.15)'  },
  { dot: C.accent,  label: C.accent,  bar: 'rgba(74,158,186,0.18)'  },
];

function SkillCard({ group, delay, idx }: { group: SkillGroup; delay: number; idx: number }) {
  const { ref, inView } = useInView();
  const pal = groupPalettes[idx % groupPalettes.length];

  return (
    <div ref={ref} style={{
      ...card,
      padding: '1.5rem',
      boxShadow: shadow.sm,
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(26px)',
      transition: `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                   transform 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Accent top-edge bar */}
      <div style={{ position: 'absolute', top: 0, left: '1.5rem', right: '1.5rem', height: 2, background: pal.bar, borderRadius: '0 0 2px 2px' }} />
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: pal.label, marginBottom: '1.1rem', marginTop: '0.25rem' }}>
        {group.category}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {group.skills.map((skill) => (
          <div key={skill} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.875rem', color: C.text2 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: pal.dot, flexShrink: 0, opacity: 0.8 }} />
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView('-60px');
  return (
    <section id="skills" style={{ maxWidth: 1080, margin: '0 auto', padding: '5rem 2rem' }}>
      <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(22px)', transition: 'opacity 0.6s ease, transform 0.6s ease', marginBottom: '3rem' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.5rem' }}>Expertise</div>
        <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#eef0f4', lineHeight: 1.2, marginBottom: '0.75rem' }}>Technical Skills</h2>
        <p style={{ color: C.text2, maxWidth: 540, fontSize: '1rem', lineHeight: 1.75 }}>A broad stack with depth in backend Java / Spring Boot, React frontend, and cloud-native deployment.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.15rem' }}>
        {skillGroups.map((group, i) => <SkillCard key={group.category} group={group} delay={i * 90} idx={i} />)}
      </div>
    </section>
  );
}
