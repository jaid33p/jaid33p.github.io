import { useInView } from '../hooks/useInView';
import { projects } from '../data/portfolio';
import type { Project } from '../types';
import { C, shadow, card } from '../tokens';

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const { ref, inView } = useInView();
  const pal = project.accentColor === 'blue'
    ? { bg: C.accentLt, color: C.accent, border: C.accentMd, glow: 'rgba(74,158,186,0.06)', chip: '#a8d8ed', chipBg: 'rgba(74,158,186,0.15)' }
    : { bg: C.tealLt,   color: C.teal,   border: 'rgba(58,179,154,0.22)', glow: 'rgba(58,179,154,0.06)', chip: '#93d4c4', chipBg: 'rgba(58,179,154,0.14)' };

  return (
    <div ref={ref} style={{
      ...card,
      padding: '1.75rem',
      display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
      boxShadow: shadow.sm,
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(32px)',
      transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                   transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                   box-shadow 0.25s, border-color 0.25s`,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.45)';
      e.currentTarget.style.borderColor = C.border2;
      e.currentTarget.style.transform = 'translateY(-4px)';
      const bar = e.currentTarget.querySelector<HTMLElement>('.proj-bar');
      if (bar) bar.style.transform = 'scaleX(1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = shadow.sm;
      e.currentTarget.style.borderColor = C.border;
      e.currentTarget.style.transform = 'translateY(0)';
      const bar = e.currentTarget.querySelector<HTMLElement>('.proj-bar');
      if (bar) bar.style.transform = 'scaleX(0)';
    }}
    >
      <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, background: pal.glow, borderRadius: '50%', filter: 'blur(30px)', pointerEvents: 'none' }} />
      <div className="proj-bar" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${pal.color}, ${C.gold})`, transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.35s ease' }} />

      <div style={{ width: 44, height: 44, borderRadius: 10, background: pal.bg, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.1rem', fontSize: '1.4rem' }}>
        {project.icon}
      </div>

      <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#eef0f4', marginBottom: '0.5rem' }}>{project.title}</div>
      <p style={{ fontSize: '0.875rem', color: C.text2, lineHeight: 1.75, flex: 1, marginBottom: '1.25rem' }}>{project.description}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
        {project.stack.map((s) => (
          <span key={s} style={{ fontSize: '0.78rem', padding: '0.22rem 0.65rem', borderRadius: 4, fontWeight: 500, background: pal.chipBg, color: pal.chip }}>
            {s}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '1.1rem', flexWrap: 'wrap' }}>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
          style={{ fontSize: '0.82rem', color: pal.color, textDecoration: 'none', fontWeight: 500, transition: 'opacity 0.2s' }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.65')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          {project.isPrivate ? 'Private repo — view profile ↗' : 'View on GitHub ↗'}
        </a>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            style={{ fontSize: '0.82rem', color: C.text2, textDecoration: 'none', fontWeight: 500, transition: 'opacity 0.2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.65')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            Live demo ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView('-60px');
  return (
    <section id="projects" style={{ maxWidth: 1080, margin: '0 auto', padding: '5rem 2rem' }}>
      <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(22px)', transition: 'opacity 0.6s ease, transform 0.6s ease', marginBottom: '3rem' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.gold, marginBottom: '0.5rem' }}>Portfolio</div>
        <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#eef0f4', lineHeight: 1.2, marginBottom: '0.75rem' }}>Featured Projects</h2>
        <p style={{ color: C.text2, maxWidth: 540, fontSize: '1rem', lineHeight: 1.75 }}>Personal projects showcasing AI integration, distributed systems architecture, and full-stack engineering.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {projects.map((project, i) => <ProjectCard key={project.title} project={project} delay={i * 130} />)}
      </div>
    </section>
  );
}
