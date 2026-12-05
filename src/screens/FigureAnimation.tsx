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

  const sk = solve(poseAt(pattern, time))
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
          default:
            return null
        }
      })}

      <g>
        <Body sk={sk} flip={flip} primary={primary} secondary={secondary} />
      </g>

      {props.some((p) => p.t === 'dumbbell') &&
        [hand2, hand].map((h, i) => (
          <g key={i} opacity={i ? 1 : 0.55}>
            <rect x={h[0] - 9} y={h[1] - 2.2} width={18} height={4.4} rx={2} fill="url(#fgMetal)" />
            <rect x={h[0] - 12} y={h[1] - 6.5} width={5} height={13} rx={1.8} className="fig-weight" />
            <rect x={h[0] + 7} y={h[1] - 6.5} width={5} height={13} rx={1.8} className="fig-weight" />
          </g>
        ))}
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
