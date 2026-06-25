import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SceneBackground from './components/SceneBackground';

/**
 * Section backgrounds use a horizontal gradient that is opaque in the center
 * (covering the content column) but fades to transparent at the far left/right
 * edges — so the SVG background objects show through on the margins.
 *
 * Pattern: transparent 0% → solid ~8% → solid ~92% → transparent 100%
 */

function sectionBg(mid: string): React.CSSProperties {
  // Center column (~max 1080px on a 1440px screen ≈ 75% of width) stays opaque.
  // Outside that, the bg fades to transparent so scattered background objects
  // show through at full opacity on the edges, and as semi-visible ghosts in
  // the mid-ground between the content column and the edge.
  return {
    background: `linear-gradient(90deg,
      transparent      0%,
      ${mid}cc        12%,
      ${mid}          22%,
      ${mid}          78%,
      ${mid}cc        88%,
      transparent    100%
    )`,
    position: 'relative',
    zIndex: 1,
  };
}

const Seam = () => (
  <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', position: 'relative', zIndex: 1 }} />
);

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 60, position: 'relative' }}>
        {/* Background scene — z-index 0, sits behind all content */}
        <SceneBackground />

        {/* Each section fades to transparent at edges so icons peek through */}
        <div style={sectionBg('#0e1117')}><Hero /></div>
        <Seam />
        <div style={sectionBg('#101620')}><Experience /></div>
        <Seam />
        <div style={sectionBg('#0f1720')}><Projects /></div>
        <Seam />
        <div style={sectionBg('#111520')}><Skills /></div>
        <Seam />
        <div style={sectionBg('#0f1822')}><Education /></div>
        <Seam />
        <div style={sectionBg('#0d1219')}><Contact /></div>
      </main>
      <div style={{ background: '#0d1219', position: 'relative', zIndex: 1 }}>
        <Footer />
      </div>
    </>
  );
}
