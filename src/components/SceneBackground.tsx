import React, { useEffect, useRef } from 'react';

/**
 * Full-page decorative background layer.
 *
 * KEY FIXES vs previous version:
 *  1. yPx uses absolute pixel offsets (not vh) so objects spread across the
 *     real page height, not just the first viewport.
 *  2. opacity bumped to 0.25–0.45 — actually visible on dark bg.
 *  3. overflow: visible so nothing gets clipped.
 *  4. SceneBackground wrapper is position:absolute with height:100% so it
 *     stretches with the page.
 *  5. Objects deliberately placed at x: 0–8% and x: 92–100% so they sit
 *     on the far edges and peek behind content.
 */

type ObjType = 'laptop' | 'keyboard' | 'monitor' | 'chip' | 'code' |
               'terminal' | 'mouse' | 'server' | 'coffee' | 'circuit';

interface Obj {
  id: string;
  xPct: number;   // left as % of page width
  yPx: number;    // top in absolute pixels from page top
  size: number;   // px
  baseRot: number;
  speed: number;  // degrees per 100px scroll
  opacity: number;
  type: ObjType;
}

// Objects scattered across the full page width and height.
// xPct ranges 5–92 so objects appear everywhere, not just corners.
// Content column is centered ~max 1080px, so on a 1440px screen the
// "safe" content zone is roughly 18%–82%. Objects in that zone will be
// partially covered by the section bg gradient but still visible as a
// ghost layer, which looks intentional and cool.
const OBJECTS: Obj[] = [
  // ── Hero zone (yPx 0–800) ──
  { id:'A1', xPct:8,   yPx: 180, size:130, baseRot:-12, speed: 18,  opacity:0.38, type:'laptop'   },
  { id:'A2', xPct:78,  yPx: 320, size:105, baseRot: 25, speed:-20,  opacity:0.30, type:'chip'     },
  { id:'A3', xPct:55,  yPx: 600, size: 90, baseRot:-30, speed: 15,  opacity:0.18, type:'code'     },

  // ── Experience zone (yPx 800–1700) ──
  { id:'B1', xPct:88,  yPx: 880, size:120, baseRot: 18, speed:-22,  opacity:0.35, type:'monitor'  },
  { id:'B2', xPct:14,  yPx:1100, size: 95, baseRot:-15, speed: 16,  opacity:0.32, type:'keyboard' },
  { id:'B3', xPct:68,  yPx:1400, size:100, baseRot: 40, speed:-18,  opacity:0.20, type:'terminal' },
  { id:'B4', xPct:40,  yPx:1650, size: 85, baseRot:-20, speed: 14,  opacity:0.15, type:'coffee'   },

  // ── Projects zone (yPx 1700–2600) ──
  { id:'C1', xPct:7,   yPx:1780, size:115, baseRot: 22, speed: 20,  opacity:0.36, type:'circuit'  },
  { id:'C2', xPct:82,  yPx:2050, size:100, baseRot:-35, speed:-16,  opacity:0.32, type:'mouse'    },
  { id:'C3', xPct:50,  yPx:2300, size: 90, baseRot: 15, speed: 22,  opacity:0.18, type:'chip'     },

  // ── Skills zone (yPx 2600–3400) ──
  { id:'D1', xPct:90,  yPx:2650, size:125, baseRot:-18, speed:-19,  opacity:0.35, type:'server'   },
  { id:'D2', xPct:10,  yPx:2900, size:105, baseRot: 30, speed: 17,  opacity:0.30, type:'laptop'   },
  { id:'D3', xPct:62,  yPx:3150, size: 88, baseRot:-25, speed:-21,  opacity:0.20, type:'keyboard' },
  { id:'D4', xPct:35,  yPx:3380, size: 95, baseRot: 12, speed: 15,  opacity:0.16, type:'monitor'  },

  // ── Education zone (yPx 3400–4200) ──
  { id:'E1', xPct:85,  yPx:3450, size:110, baseRot: 20, speed:-20,  opacity:0.34, type:'code'     },
  { id:'E2', xPct:6,   yPx:3750, size:120, baseRot:-22, speed: 18,  opacity:0.32, type:'terminal' },
  { id:'E3', xPct:48,  yPx:4000, size: 85, baseRot: 35, speed:-14,  opacity:0.18, type:'coffee'   },

  // ── Contact zone (yPx 4200–5000) ──
  { id:'F1', xPct:92,  yPx:4250, size:115, baseRot:-14, speed: 21,  opacity:0.35, type:'chip'     },
  { id:'F2', xPct:12,  yPx:4500, size:100, baseRot: 28, speed:-17,  opacity:0.30, type:'circuit'  },
  { id:'F3', xPct:70,  yPx:4750, size: 90, baseRot:-18, speed: 19,  opacity:0.20, type:'mouse'    },
];

// ── Icon components (stroke-only, viewBox 0 0 100 100) ──────────────────────

function Laptop() {
  return <>
    <rect x="8"  y="8"  width="84" height="56" rx="5" strokeWidth="3.5"/>
    <rect x="16" y="16" width="68" height="40" rx="2" strokeWidth="2"/>
    <line x1="21" y1="26" x2="56" y2="26" strokeWidth="2.8"/>
    <line x1="21" y1="34" x2="68" y2="34" strokeWidth="2.8"/>
    <line x1="21" y1="42" x2="48" y2="42" strokeWidth="2.8"/>
    <line x1="21" y1="50" x2="62" y2="50" strokeWidth="2.8"/>
    <path d="M4 66 Q4 74 14 74 L86 74 Q96 74 96 66 Z" strokeWidth="3"/>
    <rect x="40" y="66" width="20" height="4" rx="2" strokeWidth="2"/>
  </>;
}

function Keyboard() {
  return <>
    <rect x="5"  y="24" width="90" height="52" rx="7" strokeWidth="3.5"/>
    {[36,47,58].map((y, row) =>
      [14,24,34,44,54,64,74].map((x, col) => (
        <rect key={`${row}-${col}`} x={x} y={y} width="8" height="7" rx="2" strokeWidth="2"/>
      ))
    )}
    <rect x="30" y="68" width="40" height="7" rx="3" strokeWidth="2"/>
  </>;
}

function Monitor() {
  return <>
    <rect x="8"  y="5"  width="84" height="62" rx="5" strokeWidth="3.5"/>
    <rect x="15" y="12" width="70" height="48" rx="2" strokeWidth="2"/>
    <line x1="20" y1="23" x2="42" y2="23" strokeWidth="2.5"/>
    <line x1="20" y1="31" x2="56" y2="31" strokeWidth="2.5"/>
    <line x1="20" y1="39" x2="46" y2="39" strokeWidth="2.5"/>
    <line x1="20" y1="47" x2="60" y2="47" strokeWidth="2.5"/>
    <line x1="50" y1="67" x2="50" y2="82" strokeWidth="3.5"/>
    <line x1="33" y1="82" x2="67" y2="82" strokeWidth="3.5"/>
  </>;
}

function Chip() {
  return <>
    <rect x="26" y="26" width="48" height="48" rx="4" strokeWidth="3.5"/>
    <rect x="34" y="34" width="32" height="32" rx="2" strokeWidth="2"/>
    {[36,44,52,60].map((v, i) => (
      <g key={i}>
        <line x1={v} y1="26" x2={v} y2="16" strokeWidth="2.8"/>
        <line x1={v} y1="74" x2={v} y2="84" strokeWidth="2.8"/>
        <line x1="26" y1={v} x2="16" y2={v} strokeWidth="2.8"/>
        <line x1="74" y1={v} x2="84" y2={v} strokeWidth="2.8"/>
      </g>
    ))}
    <line x1="50" y1="34" x2="50" y2="66" strokeWidth="2"/>
    <line x1="34" y1="50" x2="66" y2="50" strokeWidth="2"/>
  </>;
}

function Code() {
  return <>
    <path d="M36 16 L12 50 L36 84" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M64 16 L88 50 L64 84" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="62" y1="14" x2="38" y2="86" strokeWidth="4.5" strokeLinecap="round"/>
  </>;
}

function Terminal() {
  return <>
    <rect x="5"  y="10" width="90" height="80" rx="7" strokeWidth="3.5"/>
    <line x1="5"  y1="27" x2="95" y2="27" strokeWidth="2"/>
    <circle cx="18" cy="18.5" r="4" strokeWidth="2.2"/>
    <circle cx="30" cy="18.5" r="4" strokeWidth="2.2"/>
    <circle cx="42" cy="18.5" r="4" strokeWidth="2.2"/>
    <path d="M14 41 L22 48 L14 55" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="26" y1="48" x2="52" y2="48" strokeWidth="3"/>
    <line x1="14" y1="63" x2="76" y2="63" strokeWidth="2.5"/>
    <line x1="14" y1="73" x2="60" y2="73" strokeWidth="2.5"/>
    <line x1="14" y1="83" x2="70" y2="83" strokeWidth="2.5"/>
  </>;
}

function MouseIcon() {
  return <>
    <path d="M50 8 Q22 8 22 44 L22 70 Q22 92 50 92 Q78 92 78 70 L78 44 Q78 8 50 8 Z" strokeWidth="3.5"/>
    <line x1="50" y1="8"  x2="50" y2="52" strokeWidth="2"/>
    <rect x="43" y="24" width="14" height="20" rx="7" strokeWidth="2.5"/>
  </>;
}

function Server() {
  return <>
    {[8,30,52,74].map((y) => (
      <g key={y}>
        <rect x="8" y={y} width="84" height="18" rx="4" strokeWidth="3"/>
        <circle cx="80" cy={y+9} r="4"  strokeWidth="2.2"/>
        <circle cx="68" cy={y+9} r="4"  strokeWidth="2.2"/>
        <line x1="16" y1={y+9} x2="54" y2={y+9} strokeWidth="2.5"/>
      </g>
    ))}
  </>;
}

function Coffee() {
  return <>
    <path d="M18 32 L22 84 L78 84 L82 32 Z" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M82 44 Q98 44 98 60 Q98 76 82 76" strokeWidth="3"/>
    <path d="M34 24 Q37 16 34 8"  strokeWidth="3" strokeLinecap="round"/>
    <path d="M50 22 Q53 14 50 6"  strokeWidth="3" strokeLinecap="round"/>
    <path d="M66 24 Q69 16 66 8"  strokeWidth="3" strokeLinecap="round"/>
    <line x1="24" y1="46" x2="76" y2="46" strokeWidth="2.5"/>
  </>;
}

function Circuit() {
  return <>
    <polyline points="8,50 28,50 28,28 54,28"  strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="54,28 72,28 72,50 92,50"  strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="8,72 24,72 24,86 50,86 50,72 92,72" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="50,50 50,18 76,18 76,8"   strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    {([[28,50],[72,50],[50,50],[24,72],[50,72]] as [number,number][]).map(([cx,cy],i)=>(
      <circle key={i} cx={cx} cy={cy} r="5.5" strokeWidth="3"/>
    ))}
    <rect x="47" y="25" width="14" height="7" rx="2" strokeWidth="2.5"/>
    <rect x="69" y="47" width="14" height="7" rx="2" strokeWidth="2.5"/>
  </>;
}

const ICON_MAP: Record<ObjType, () => React.ReactElement> = {
  laptop: Laptop, keyboard: Keyboard, monitor: Monitor,
  chip: Chip, code: Code, terminal: Terminal,
  mouse: MouseIcon, server: Server, coffee: Coffee, circuit: Circuit,
};

// ── Main component ────────────────────────────────────────────────────────────

export default function SceneBackground() {
  const groupRefs  = useRef<Map<string, SVGGElement>>(new Map());
  const rafId      = useRef<number>(0);
  const currentRot = useRef<Map<string, number>>(new Map());
  const targetRot  = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    // Initialise current rotations
    OBJECTS.forEach(o => {
      currentRot.current.set(o.id, o.baseRot);
      targetRot.current.set(o.id, o.baseRot);
    });

    // Respect the user's motion preference — skip the perpetual scroll-driven
    // rotation loop entirely and leave icons static at their base rotation.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Lerp loop — runs every frame, smoothly chases target rotation
    const loop = () => {
      groupRefs.current.forEach((g, id) => {
        const cur = currentRot.current.get(id) ?? 0;
        const tgt = targetRot.current.get(id) ?? 0;
        const next = cur + (tgt - cur) * 0.08;
        currentRot.current.set(id, next);
        g.style.transform = `rotate(${next}deg)`;
      });
      rafId.current = requestAnimationFrame(loop);
    };

    // On scroll: update target rotations instantly, lerp loop catches up
    const onScroll = () => {
      const sy = window.scrollY;
      OBJECTS.forEach(o => {
        // degrees = baseRot + scrollY * (speed / 100)
        targetRot.current.set(o.id, o.baseRot + sy * (o.speed / 100));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId.current = requestAnimationFrame(loop);
    onScroll(); // set initial targets

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 0,
      pointerEvents: 'none',
      // NO overflow:hidden — let objects sit at their true positions
    }}>
      {OBJECTS.map((obj) => {
        const Icon = ICON_MAP[obj.type];
        const half = obj.size / 2;
        return (
          <div key={obj.id} style={{
            position: 'absolute',
            left: `${obj.xPct}%`,
            top: obj.yPx,
            width: obj.size,
            height: obj.size,
            marginLeft: -half,
            marginTop: -half,
          }}>
            <svg
              viewBox="0 0 100 100"
              width={obj.size}
              height={obj.size}
              style={{ display: 'block', overflow: 'visible' }}
            >
              <g
                ref={(el) => {
                  if (el) groupRefs.current.set(obj.id, el);
                  else groupRefs.current.delete(obj.id);
                }}
                style={{
                  transformOrigin: '50px 50px',
                  transform: `rotate(${obj.baseRot}deg)`,
                }}
                stroke={`rgba(74,158,186,${obj.opacity})`}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                <Icon />
              </g>
            </svg>
          </div>
        );
      })}
    </div>
  );
}
