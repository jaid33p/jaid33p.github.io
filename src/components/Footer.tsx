import { C } from '../tokens';

export default function Footer() {
  return (
    <footer style={{
      borderTop: `1px solid ${C.border}`,
      padding: '2rem', textAlign: 'center',
      color: C.text3, fontSize: '0.8rem',
      maxWidth: 1080, margin: '0 auto',
    }}>
      <p>
        Designed &amp; built by Jaideep Singh · Montreal, QC ·{' '}
        <a href="https://github.com/jaid33p" target="_blank" rel="noopener noreferrer"
          style={{ color: C.accent, textDecoration: 'none' }}>GitHub</a>
        {' '}·{' '}
        <a href="https://www.linkedin.com/in/jaideep-singh99/" target="_blank" rel="noopener noreferrer"
          style={{ color: C.accent, textDecoration: 'none' }}>LinkedIn</a>
      </p>
    </footer>
  );
}
