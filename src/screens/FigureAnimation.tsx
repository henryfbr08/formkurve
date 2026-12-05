import { useEffect, useRef, useState, type ReactNode } from 'react'
import { L, poseAt, solve, type Pattern, type Pt, type Skeleton } from '../lib/figure'
import { at, frontNormal, limbPath, musclePath, PROFILES, straight, type Curve, type Profile } from '../lib/bodyShape'
import type { Muscle } from '../data/exerciseInfo'

type Seg = 'torso' | 'upper' | 'fore' | 'thigh' | 'shin'
type Region = { seg: Seg; side: 'front' | 'back'; t0: number; t1: number; depth?: number }

/** Wo jeder Muskel auf der Figur sitzt */
const REGIONS: Record<Muscle, Region[]> = {
  chest: [{ seg: 'torso', side: 'front', t0: 0.56, t1: 0.93 }],
  abdominals: [{ seg: 'torso', side: 'front', t0: 0.1, t1: 0.56, depth: 0.55 }],
  lats: [{ seg: 'torso', side: 'back', t0: 0.42, t1: 0.86 }],
  'middle back': [{ seg: 'torso', side: 'back', t0: 0.68, t1: 0.98, depth: 0.6 }],
  traps: [{ seg: 'torso', side: 'back', t0: 0.84, t1: 1, depth: 0.7 }],
  'lower back': [{ seg: 'torso', side: 'back', t0: 0.16, t1: 0.48, depth: 0.55 }],
  glutes: [
    { seg: 'torso', side: 'back', t0: 0, t1: 0.2, depth: 0.8 },
    { seg: 'thigh', side: 'back', t0: 0, t1: 0.3, depth: 0.85 },
  ],
  shoulders: [
    { seg: 'upper', side: 'front', t0: 0, t1: 0.34, depth: 0.9 },
    { seg: 'upper', side: 'back', t0: 0, t1: 0.34, depth: 0.9 },
  ],
  biceps: [{ seg: 'upper', side: 'front', t0: 0.28, t1: 0.88 }],
  triceps: [{ seg: 'upper', side: 'back', t0: 0.22, t1: 0.88 }],
  forearms: [{ seg: 'fore', side: 'front', t0: 0.05, t1: 0.72 }],
  quadriceps: [{ seg: 'thigh', side: 'front', t0: 0.1, t1: 0.92 }],
  hamstrings: [{ seg: 'thigh', side: 'back', t0: 0.28, t1: 0.92 }],
  adductors: [{ seg: 'thigh', side: 'back', t0: 0.15, t1: 0.6, depth: 0.45 }],
  abductors: [{ seg: 'thigh', side: 'front', t0: 0.02, t1: 0.35, depth: 0.5 }],
  calves: [{ seg: 'shin', side: 'back', t0: 0.06, t1: 0.62 }],
  neck: [],
}

const FOOT: Profile = [
  [0, 3.6, 3.4],
  [0.55, 3.2, 2.6],
  [1, 2.2, 1.6],
]
const NECK: Profile = [
  [0, 4.6, 4.8],
  [1, 4.2, 4.4],
]

export default function FigureAnimation({
  pattern,
  primary,
  secondary,
  frozen,
}: {
  pattern: Pattern
  primary: Muscle[]
  secondary: Muscle[]
  frozen?: number
}) {
  const [time, setTime] = useState(frozen ?? 0)
  const [playing, setPlaying] = useState(frozen == null)
  const start = useRef(0)
  const paused = useRef(frozen ?? 0)

  useEffect(() => {
    if (!playing) return
    start.current = performance.now() - paused.current * 1000
    let raf = 0
    const loop = (now: number) => {
      setTime((now - start.current) / 1000)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const front = pattern.view === 'front'
  const sk = solve(poseAt(pattern, time), front ? 'front' : 'side')
  const flip = pattern.supine ? -1 : 1
  const props = pattern.props ?? []
  const floor = props.find((p) => p.t === 'floor')
  const hand = sk.arms[0].hand
  const hand2 = sk.arms[1].hand

  return (
    <svg
      className="figure"
      viewBox="0 0 260 190"
      onClick={() => {
        if (frozen != null) return
        if (playing) paused.current = time
        setPlaying(!playing)
      }}
    >
      <defs>
        <linearGradient id="fgSkin" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="60" y2="190">
          <stop offset="0%" stopColor="#f4f6fa" />
          <stop offset="55%" stopColor="#c9ced8" />
          <stop offset="100%" stopColor="#8d94a2" />
        </linearGradient>
        <linearGradient id="fgSkinFar" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="60" y2="190">
          <stop offset="0%" stopColor="#9aa1ae" />
          <stop offset="100%" stopColor="#5b6170" />
        </linearGradient>
        <linearGradient id="fgHot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffa04d" />
          <stop offset="55%" stopColor="#ff4d5e" />
          <stop offset="100%" stopColor="#e8285c" />
        </linearGradient>
        <linearGradient id="fgWarm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd2a8" />
          <stop offset="100%" stopColor="#ff9f7f" />
        </linearGradient>
        <radialGradient id="fgGlow">
          <stop offset="0%" stopColor="rgba(255,77,94,0.32)" />
          <stop offset="100%" stopColor="rgba(255,77,94,0)" />
        </radialGradient>
        <radialGradient id="fgShadow">
          <stop offset="0%" stopColor="rgba(0,0,0,0.55)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id="fgMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8ccd6" />
          <stop offset="100%" stopColor="#5d6370" />
        </linearGradient>
        <linearGradient id="fgPad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#343947" />
          <stop offset="100%" stopColor="#1e2129" />
        </linearGradient>
        <radialGradient id="fgHeadLight">
          <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <filter id="fgMuscleGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="fgSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Lichtschein und Bodenschatten */}
      <ellipse cx={sk.pelvis[0]} cy={sk.pelvis[1] - 18} rx={95} ry={72} fill="url(#fgGlow)" />
      {floor && <ellipse cx={(sk.legs[0].ankle[0] + sk.pelvis[0] + hand[0]) / 3} cy={floor.y + 1} rx={70} ry={6} fill="url(#fgShadow)" />}

      {props.map((p, i) => {
        switch (p.t) {
          case 'floor':
            return (
              <g key={i}>
                <line x1={0} y1={p.y + 1} x2={260} y2={p.y + 1} className="fig-floor" />
                <rect x={0} y={p.y + 2} width={260} height={14} className="fig-floor-fill" />
              </g>
            )
          case 'box':
            return <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r ?? 3} fill="url(#fgPad)" className="fig-prop" />
          case 'bar':
            return <line key={i} x1={p.x1} y1={p.y} x2={p.x2} y2={p.y} stroke="url(#fgMetal)" className="fig-bar" />
          case 'wall':
            return <rect key={i} x={p.x < 130 ? 0 : p.x} y={0} width={p.x < 130 ? p.x : 260 - p.x} height={floor ? floor.y + 1 : 190} className="fig-wall" />
          case 'line':
            return <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} strokeWidth={p.w ?? 4} className="fig-line" />
          case 'cable':
            return <line key={i} x1={hand[0]} y1={hand[1]} x2={p.x} y2={p.y} className="fig-cable" />
          case 'footplate': {
            const a = sk.legs[0].ankle
            const t = sk.legs[0].toe
            const r = (p.angle * Math.PI) / 180
            const cx = (a[0] + t[0]) / 2 + Math.cos(r - Math.PI / 2) * 4
            const cy = (a[1] + t[1]) / 2 + Math.sin(r - Math.PI / 2) * 4
            return <line key={i} x1={cx - Math.cos(r) * 24} y1={cy - Math.sin(r) * 24} x2={cx + Math.cos(r) * 24} y2={cy + Math.sin(r) * 24} strokeWidth={7} className="fig-line" />
          }
          default:
            return null
        }
      })}

      <g>
        {front ? (
          <FrontBody sk={sk} primary={primary} secondary={secondary} />
        ) : (
          <Body sk={sk} flip={flip} primary={primary} secondary={secondary} />
        )}
      </g>

      {(props.some((p) => p.t === 'dumbbell') ? [hand2, hand] : props.some((p) => p.t === 'dumbbell1') ? [hand] : []).map((h, i, arr) => (
          <g key={i} opacity={front || i === arr.length - 1 ? 1 : 0.55}>
            <rect x={h[0] - 9} y={h[1] - 2.2} width={18} height={4.4} rx={2} fill="url(#fgMetal)" />
            <rect x={h[0] - 12} y={h[1] - 6.5} width={5} height={13} rx={1.8} className="fig-weight" />
            <rect x={h[0] + 7} y={h[1] - 6.5} width={5} height={13} rx={1.8} className="fig-weight" />
          </g>
        ))}
      {props.some((p) => p.t === 'smallbar') && (
        <g>
          <line x1={hand[0] - 13} y1={hand[1]} x2={hand[0] + 13} y2={hand[1]} stroke="url(#fgMetal)" strokeWidth={3.2} strokeLinecap="round" />
          <rect x={hand[0] - 17} y={hand[1] - 6} width={5} height={12} rx={1.6} className="fig-weight" />
          <rect x={hand[0] + 12} y={hand[1] - 6} width={5} height={12} rx={1.6} className="fig-weight" />
        </g>
      )}
      {props.some((p) => p.t === 'grip') &&
        [hand2, hand].map((h, i) => <rect key={i} x={h[0] - 2.5} y={h[1] - 7} width={5} height={14} rx={2.5} fill="url(#fgMetal)" opacity={front || i ? 1 : 0.55} />)}
      {props.some((p) => p.t === 'barbell') && (
        <g>
          <circle cx={hand[0]} cy={hand[1]} r={14} className="fig-weight" />
          <circle cx={hand[0]} cy={hand[1]} r={4} fill="url(#fgMetal)" />
        </g>
      )}
      {props.some((p) => p.t === 'wheel') && (
        <g>
          <circle cx={hand[0]} cy={hand[1] + 1} r={9} className="fig-weight" />
          <circle cx={hand[0]} cy={hand[1] + 1} r={2.5} fill="url(#fgMetal)" />
        </g>
      )}

      {frozen == null && (
        <g className="fig-play" transform="translate(238 8)">
          <circle cx={7} cy={7} r={8} />
          {playing ? (
            <>
              <rect x={4} y={3.5} width={2} height={7} rx={0.6} />
              <rect x={8} y={3.5} width={2} height={7} rx={0.6} />
            </>
          ) : (
            <path d="M5 3.5 L10.5 7 L5 10.5 Z" />
          )}
        </g>
      )}
    </svg>
  )
}

/* ---------- Körper ---------- */

function Body({ sk, flip, primary, secondary }: { sk: Skeleton; flip: number; primary: Muscle[]; secondary: Muscle[] }) {
  const torsoCurve: Curve = { p0: sk.pelvis, c: sk.mid, p1: sk.neck }
  // Schultergelenk sitzt etwas unterhalb des Halses im Brustkorb
  const shoulder = (): Pt => at(torsoCurve, 0.9).p
  const curves = (i: number) => ({
    upper: straight(shoulder(), sk.arms[i].elbow),
    fore: straight(sk.arms[i].elbow, sk.arms[i].hand),
    thigh: straight(sk.legs[i].hip, sk.legs[i].knee),
    shin: straight(sk.legs[i].knee, sk.legs[i].ankle),
  })
  const rot = { torso: 1 * flip, limb: -1 * flip }

  const muscles = (seg: Seg, cv: Curve, far: boolean): ReactNode[] => {
    const out: ReactNode[] = []
    const draw = (list: Muscle[], fill: string, cls: string) => {
      for (const m of list) {
        for (const r of REGIONS[m] ?? []) {
          if (r.seg !== seg) continue
          out.push(
            <path
              key={`${m}-${seg}-${r.side}-${r.t0}`}
              d={musclePath(cv, PROFILES[seg], seg === 'torso' ? rot.torso : rot.limb, r.side, r.t0, r.t1, r.depth)}
              fill={fill}
              className={cls}
              opacity={far ? 0.55 : 1}
            />,
          )
        }
      }
    }
    draw(secondary.filter((m) => !primary.includes(m)), 'url(#fgWarm)', 'fig-muscle')
    draw(primary, 'url(#fgHot)', 'fig-muscle hot')
    return out
  }

  const limb = (seg: Exclude<Seg, 'torso'>, cv: Curve, far: boolean, key: string) => (
    <g key={key}>
      <path d={limbPath(cv, PROFILES[seg], rot.limb, far ? 0.92 : 1)} fill={far ? 'url(#fgSkinFar)' : 'url(#fgSkin)'} className="fig-skin" />
      {!far && <Volume cv={cv} prof={PROFILES[seg]} rot={rot.limb} />}
      {muscles(seg, cv, far)}
    </g>
  )

  const foot = (i: number, far: boolean) => {
    const a = sk.legs[i].ankle
    const t = sk.legs[i].toe
    const d: Pt = [(t[0] - a[0]) / L.foot, (t[1] - a[1]) / L.foot]
    const heel: Pt = [a[0] - d[0] * 3.5, a[1] - d[1] * 3.5]
    return <path d={limbPath(straight(heel, t), FOOT, rot.limb)} fill={far ? 'url(#fgSkinFar)' : 'url(#fgSkin)'} className="fig-skin" />
  }

  const handShape = (i: number, far: boolean) => {
    const h = sk.arms[i].hand
    return <circle cx={h[0]} cy={h[1]} r={3} fill={far ? 'url(#fgSkinFar)' : 'url(#fgSkin)'} className="fig-skin" />
  }

  const near = curves(0)
  const farC = curves(1)

  // Kopf: leicht oval, mit Kinn/Nase in Blickrichtung und dunklerem Haaransatz hinten
  const hd: Pt = [sk.head[0] - sk.neck[0], sk.head[1] - sk.neck[1]]
  const hl = Math.hypot(hd[0], hd[1]) || 1
  const hdir: Pt = [hd[0] / hl, hd[1] / hl]
  const hfront = frontNormal(hdir, rot.torso)
  const angle = (Math.atan2(hdir[1], hdir[0]) * 180) / Math.PI
  const c = sk.head
  void hfront

  return (
    <>
      {/* hinteres Bein und hinterer Arm */}
      {limb('thigh', farC.thigh, true, 'ft')}
      {limb('shin', farC.shin, true, 'fs')}
      {foot(1, true)}
      {limb('upper', farC.upper, true, 'fu')}
      {limb('fore', farC.fore, true, 'ff')}
      {handShape(1, true)}

      {/* Hals, Rumpf, Kopf */}
      <path d={limbPath(straight(sk.neck, [sk.neck[0] + hdir[0] * 7, sk.neck[1] + hdir[1] * 7]), NECK, rot.torso)} fill="url(#fgSkin)" className="fig-skin" />
      <g>
        <path d={limbPath(torsoCurve, PROFILES.torso, rot.torso)} fill="url(#fgSkin)" className="fig-skin" />
        <Volume cv={torsoCurve} prof={PROFILES.torso} rot={rot.torso} />
        {muscles('torso', torsoCurve, false)}
      </g>
      <g transform={`rotate(${angle} ${c[0]} ${c[1]})`}>
        <ellipse cx={c[0]} cy={c[1]} rx={10.4} ry={8.8} fill="url(#fgSkin)" />
        <ellipse cx={c[0] + 1.5} cy={c[1] - 2.6 * flip} rx={6.5} ry={3.6} fill="url(#fgHeadLight)" />
      </g>

      {/* vorderes Bein und vorderer Arm */}
      {limb('thigh', near.thigh, false, 'nt')}
      {limb('shin', near.shin, false, 'ns')}
      {foot(0, false)}
      {limb('upper', near.upper, false, 'nu')}
      {limb('fore', near.fore, false, 'nf')}
      {handShape(0, false)}
    </>
  )
}

/** Rundung: Schatten auf der Unterseite, Glanz auf der Oberseite des Segments */
function Volume({ cv, prof, rot }: { cv: Curve; prof: Profile; rot: number }) {
  // Welche Seite liegt oben? Die Seite, deren Normale nach oben (−y) zeigt, bekommt das Licht.
  const mid = at(cv, 0.5)
  const n = frontNormal(mid.d, rot)
  const lit: 'front' | 'back' = n[1] <= 0 ? 'front' : 'back'
  const dark: 'front' | 'back' = lit === 'front' ? 'back' : 'front'
  return (
    <>
      <path d={musclePath(cv, prof, rot, dark, 0.02, 0.98, 0.55)} className="fig-shade" />
      <path d={musclePath(cv, prof, rot, lit, 0.06, 0.94, 0.32)} className="fig-shine" />
    </>
  )
}


/* ---------- Frontansicht ---------- */

const FRONT_PROF: Record<'torso' | 'upper' | 'fore' | 'thigh' | 'shin', Profile> = {
  torso: [
    [0, 15, 15],
    [0.2, 14, 14],
    [0.42, 12.2, 12.2],
    [0.72, 15.5, 15.5],
    [0.9, 17, 17],
    [1, 8, 8],
  ],
  upper: [
    [0, 7, 7],
    [0.3, 5.8, 5.8],
    [1, 4, 4],
  ],
  fore: [
    [0, 4.4, 4.4],
    [0.3, 4.8, 4.8],
    [1, 2.9, 2.9],
  ],
  thigh: [
    [0, 9, 9],
    [0.3, 9, 8.6],
    [0.85, 6, 6],
    [1, 5.4, 5.4],
  ],
  shin: [
    [0, 5.2, 5.2],
    [0.3, 6.2, 6.2],
    [0.85, 3.4, 3.4],
    [1, 3.2, 3.2],
  ],
}

type FrontRegion = { seg: Seg; t0: number; t1: number; band?: 'outer' | 'inner'; w?: number }
const FRONT_REGIONS: Partial<Record<Muscle, FrontRegion[]>> = {
  chest: [{ seg: 'torso', t0: 0.62, t1: 0.92, w: 0.82 }],
  abdominals: [{ seg: 'torso', t0: 0.14, t1: 0.6, w: 0.45 }],
  lats: [
    { seg: 'torso', t0: 0.45, t1: 0.86, band: 'outer' },
    { seg: 'torso', t0: 0.45, t1: 0.86, band: 'inner' },
  ],
  traps: [{ seg: 'torso', t0: 0.9, t1: 1, w: 0.7 }],
  shoulders: [{ seg: 'upper', t0: 0, t1: 0.32, w: 1 }],
  biceps: [{ seg: 'upper', t0: 0.3, t1: 0.9, w: 0.7 }],
  triceps: [{ seg: 'upper', t0: 0.25, t1: 0.9, band: 'outer' }],
  forearms: [{ seg: 'fore', t0: 0.05, t1: 0.75, w: 0.75 }],
  quadriceps: [{ seg: 'thigh', t0: 0.08, t1: 0.92, w: 0.8 }],
  adductors: [{ seg: 'thigh', t0: 0.05, t1: 0.6, band: 'inner' }],
  abductors: [{ seg: 'thigh', t0: 0, t1: 0.45, band: 'outer' }],
  glutes: [{ seg: 'thigh', t0: 0, t1: 0.3, band: 'outer' }],
  calves: [{ seg: 'shin', t0: 0.06, t1: 0.6, w: 0.8 }],
}

function FrontBody({ sk, primary, secondary }: { sk: Skeleton; primary: Muscle[]; secondary: Muscle[] }) {
  const torso: Curve = straight(sk.pelvis, sk.neck)
  // rot so wählen, dass „front“ immer zur Außenseite zeigt (links: +1, rechts: −1)
  const sideRot = (i: number) => (i === 0 ? 1 : -1)

  const overlays = (seg: Seg, cv: Curve, rotOuter: number) => {
    const out: ReactNode[] = []
    const draw = (list: Muscle[], fill: string, cls: string) => {
      for (const m of list) {
        for (const r of FRONT_REGIONS[m] ?? []) {
          if (r.seg !== seg) continue
          const prof = FRONT_PROF[seg]
          const key = `${m}-${seg}-${r.band ?? 'full'}-${r.t0}`
          if (r.band) {
            out.push(<path key={key} d={musclePath(cv, prof, rotOuter, r.band === 'outer' ? 'front' : 'back', r.t0, r.t1, 0.45)} fill={fill} className={cls} />)
          } else {
            out.push(<path key={key} d={limbSlice(cv, prof, r.t0, r.t1, r.w ?? 0.8)} fill={fill} className={cls} />)
          }
        }
      }
    }
    draw(secondary.filter((m) => !primary.includes(m)), 'url(#fgWarm)', 'fig-muscle')
    draw(primary, 'url(#fgHot)', 'fig-muscle hot')
    return out
  }

  const part = (seg: Exclude<Seg, 'torso'>, cv: Curve, i: number, key: string) => (
    <g key={key}>
      <path d={limbPath(cv, FRONT_PROF[seg], sideRot(i))} fill="url(#fgSkin)" className="fig-skin" />
      <path d={musclePath(cv, FRONT_PROF[seg], sideRot(i), 'front', 0.04, 0.96, 0.4)} className="fig-shade" />
      {overlays(seg, cv, sideRot(i))}
    </g>
  )

  const c = sk.head
  return (
    <>
      {[0, 1].map((i) => (
        <g key={'leg' + i}>
          {part('thigh', straight(sk.legs[i].hip, sk.legs[i].knee), i, 't' + i)}
          {part('shin', straight(sk.legs[i].knee, sk.legs[i].ankle), i, 's' + i)}
          <ellipse cx={(sk.legs[i].ankle[0] + sk.legs[i].toe[0]) / 2} cy={sk.legs[i].ankle[1] + 2} rx={6} ry={3.4} fill="url(#fgSkin)" />
        </g>
      ))}
      <g>
        <path d={limbPath(torso, FRONT_PROF.torso, 1)} fill="url(#fgSkin)" className="fig-skin" />
        <path d={limbSlice(torso, FRONT_PROF.torso, 0.05, 0.95, 0.35)} className="fig-shine" />
        {overlays('torso', torso, 1)}
      </g>
      <path d={limbPath(straight(sk.neck, [sk.neck[0], sk.neck[1] - 8]), NECK, 1)} fill="url(#fgSkin)" className="fig-skin" />
      <ellipse cx={c[0]} cy={c[1]} rx={9} ry={10.6} fill="url(#fgSkin)" />
      <ellipse cx={c[0] - 2} cy={c[1] - 3} rx={4.5} ry={5} fill="url(#fgHeadLight)" />
      {[0, 1].map((i) => (
        <g key={'arm' + i}>
          {part('upper', straight(sk.arms[i].shoulder, sk.arms[i].elbow), i, 'u' + i)}
          {part('fore', straight(sk.arms[i].elbow, sk.arms[i].hand), i, 'f' + i)}
          <circle cx={sk.arms[i].hand[0]} cy={sk.arms[i].hand[1]} r={3.2} fill="url(#fgSkin)" />
        </g>
      ))}
    </>
  )
}

/** Fläche über die ganze Breite eines Segments (Anteil w der Breite), z. B. Brust oder Bauch von vorne */
function limbSlice(cv: Curve, prof: Profile, t0: number, t1: number, w: number): string {
  const scaled: Profile = prof.map(([t, a, b]) => [t, a * w, b * w])
  const sub = (t: number) => t0 + (t1 - t0) * t
  // Nur den Abschnitt t0..t1 nutzen: Kurve auf diesen Bereich kürzen
  const p0 = at(cv, sub(0)).p
  const p1 = at(cv, sub(1)).p
  const shifted: Profile = scaled.map(([t, a, b]) => [Math.min(1, Math.max(0, (t - t0) / (t1 - t0 || 1))), a, b])
  return limbPath(straight(p0, p1), shifted, 1)
}
