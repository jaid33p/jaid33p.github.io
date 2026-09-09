import { useState, useEffect } from 'react';
import { C } from '../tokens';

const navItems = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Education',  href: '#education'  },
];

export default function Navbar() {
  const [scrolled, setScrolled]  = useState(false);
  const [menuOpen, setMenuOpen]  = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(14,17,23,0.88)' : 'rgba(14,17,23,0.5)',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled ? `1px solid ${C.border}` : '1px solid transparent',
      transition: 'background 0.3s, border-color 0.3s',
      boxShadow: scrolled ? '0 1px 16px rgba(0,0,0,0.4)' : 'none',
    }}>
      <div style={{
        maxWidth: 1080, margin: '0 auto', padding: '0 2rem',
        height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="#hero" onClick={(e) => go(e, '#hero')} style={{
          fontFamily: 'DM Serif Display, Georgia, serif',
          fontSize: '1.2rem', color: C.text, textDecoration: 'none',
        }}>
          JS<span style={{ color: C.accent }}>.</span>
        </a>

        <ul className="nav-desktop" style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={(e) => go(e, item.href)} style={{
                color: C.text2, textDecoration: 'none', fontSize: '0.875rem',
                fontWeight: 400, transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = C.text)}
              onMouseLeave={(e) => (e.currentTarget.style.color = C.text2)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/resume.pdf" download style={{
              color: C.text2, textDecoration: 'none', fontSize: '0.875rem',
              fontWeight: 400, transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = C.text)}
            onMouseLeave={(e) => (e.currentTarget.style.color = C.text2)}
            >
              Resume
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => go(e, '#contact')} style={{
              background: C.accent, color: '#fff', padding: '0.4rem 1.1rem',
              borderRadius: 6, fontWeight: 500, fontSize: '0.875rem',
              textDecoration: 'none', transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = C.accent2)}
            onMouseLeave={(e) => (e.currentTarget.style.background = C.accent)}
            >
              Contact
            </a>
          </li>
        </ul>

        <button className="nav-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.text, fontSize: '1.3rem', padding: 4 }}
          aria-label="Toggle menu">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="nav-mobile-menu" style={{
          background: 'rgba(14,17,23,0.98)', borderTop: `1px solid ${C.border}`,
          padding: '1rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem',
        }}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={(e) => go(e, item.href)}
              style={{ color: C.text2, textDecoration: 'none', fontSize: '1rem' }}>
              {item.label}
            </a>
          ))}
          <a href="/resume.pdf" download style={{ color: C.text2, textDecoration: 'none' }}>
            Resume
          </a>
          <a href="#contact" onClick={(e) => go(e, '#contact')}
            style={{ color: C.accent, textDecoration: 'none', fontWeight: 500 }}>
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
