import { useEffect, useRef, useState } from 'react'
import { L, poseAt, solve, type Pattern, type Pt } from '../lib/figure'
import type { Muscle } from '../data/exerciseInfo'

type Seg = 'torso' | 'upper' | 'fore' | 'thigh' | 'shin'

/** Welche Körperteile bei welchem Muskel leuchten */
const SEG_OF: Record<Muscle, Seg[]> = {
  abdominals: ['torso'],
  abductors: ['thigh'],
  adductors: ['thigh'],
  biceps: ['upper'],
  calves: ['shin'],
  chest: ['torso'],
  forearms: ['fore'],
  glutes: ['thigh'],
  hamstrings: ['thigh'],
  lats: ['torso'],
  'lower back': ['torso'],
  'middle back': ['torso'],
  neck: [],
  quadriceps: ['thigh'],
  shoulders: ['upper'],
  traps: ['torso'],
  triceps: ['upper'],
}

const W = { torso: 19, upper: 10.5, fore: 8.5, thigh: 14, shin: 10.5, foot: 6.5 }

export default function FigureAnimation({ pattern, primary, secondary, frozen }: { pattern: Pattern; primary: Muscle[]; secondary: Muscle[]; frozen?: number }) {
  const [time, setTime] = useState(frozen ?? 0)
  const [playing, setPlaying] = useState(frozen == null)
  const start = useRef(performance.now() - (frozen ?? 0) * 1000)
  const paused = useRef(0)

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
  const hot = (s: Seg) =>
    primary.some((m) => SEG_OF[m]?.includes(s)) ? 'url(#figHot)' : secondary.some((m) => SEG_OF[m]?.includes(s)) ? 'url(#figWarm)' : 'url(#figBody)'
  const seg = (a: Pt, b: Pt, w: number, fill: string, key: string, far = false) => (
    <line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={fill} strokeWidth={w} strokeLinecap="round" opacity={far ? 0.5 : 1} />
  )

  const props = pattern.props ?? []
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
        <linearGradient id="figBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9ecf2" />
          <stop offset="100%" stopColor="#9aa1af" />
        </linearGradient>
        <linearGradient id="figHot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a3d" />
          <stop offset="100%" stopColor="#ff3d6e" />
        </linearGradient>
        <linearGradient id="figWarm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc59a" />
          <stop offset="100%" stopColor="#ff9a7a" />
        </linearGradient>
        <radialGradient id="figGlow">
          <stop offset="0%" stopColor="rgba(255,77,94,0.35)" />
          <stop offset="100%" stopColor="rgba(255,77,94,0)" />
        </radialGradient>
        <filter id="figShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>

      <ellipse cx={sk.pelvis[0]} cy={sk.pelvis[1] - 20} rx={90} ry={70} fill="url(#figGlow)" />

      {/* Geräte und Umgebung */}
      {props.map((p, i) => {
        switch (p.t) {
          case 'floor':
            return <line key={i} x1={0} y1={p.y + 1} x2={260} y2={p.y + 1} className="fig-floor" />
          case 'box':
            return <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r ?? 3} className="fig-prop" />
          case 'bar':
            return <line key={i} x1={p.x1} y1={p.y} x2={p.x2} y2={p.y} className="fig-bar" />
          case 'wall':
            return <rect key={i} x={p.x < 130 ? 0 : p.x} y={0} width={p.x < 130 ? p.x : 260 - p.x} height={176} className="fig-wall" />
          case 'line':
            return <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} strokeWidth={p.w ?? 4} className="fig-line" />
          case 'cable':
            return <line key={i} x1={hand[0]} y1={hand[1]} x2={p.x} y2={p.y} className="fig-cable" />
          default:
            return null
        }
      })}

      <g filter="url(#figShadow)">
        {/* hinteres Bein und hinterer Arm */}
        {seg(sk.legs[1].hip, sk.legs[1].knee, W.thigh, hot('thigh'), 'lt1', true)}
        {seg(sk.legs[1].knee, sk.legs[1].ankle, W.shin, hot('shin'), 'ls1', true)}
        {seg(sk.legs[1].ankle, sk.legs[1].toe, W.foot, 'url(#figBody)', 'lf1', true)}
        {seg(sk.arms[1].shoulder, sk.arms[1].elbow, W.upper, hot('upper'), 'au1', true)}
        {seg(sk.arms[1].elbow, sk.arms[1].hand, W.fore, hot('fore'), 'af1', true)}

        {/* Rumpf als gerundeter Strang, Kopf */}
        <path
          d={`M${sk.pelvis[0]} ${sk.pelvis[1]} Q${sk.mid[0]} ${sk.mid[1]} ${sk.neck[0]} ${sk.neck[1]}`}
          stroke={hot('torso')}
          strokeWidth={W.torso}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={sk.head[0]} cy={sk.head[1]} r={L.headR} fill="url(#figBody)" />

        {/* vorderes Bein und vorderer Arm */}
        {seg(sk.legs[0].hip, sk.legs[0].knee, W.thigh, hot('thigh'), 'lt0')}
        {seg(sk.legs[0].knee, sk.legs[0].ankle, W.shin, hot('shin'), 'ls0')}
        {seg(sk.legs[0].ankle, sk.legs[0].toe, W.foot, 'url(#figBody)', 'lf0')}
        {seg(sk.arms[0].shoulder, sk.arms[0].elbow, W.upper, hot('upper'), 'au0')}
        {seg(sk.arms[0].elbow, sk.arms[0].hand, W.fore, hot('fore'), 'af0')}
      </g>

      {/* Gewichte in der Hand */}
      {props.some((p) => p.t === 'dumbbell') && (
        <g className="fig-weight">
          {[hand, hand2].map((h, i) => (
            <g key={i} opacity={i ? 0.5 : 1}>
              <rect x={h[0] - 9} y={h[1] - 3} width={18} height={6} rx={2} />
              <rect x={h[0] - 11} y={h[1] - 6} width={5} height={12} rx={1.5} />
              <rect x={h[0] + 6} y={h[1] - 6} width={5} height={12} rx={1.5} />
            </g>
          ))}
        </g>
      )}
      {props.some((p) => p.t === 'barbell') && <circle cx={hand[0]} cy={hand[1]} r={13} className="fig-plate" />}
      {props.some((p) => p.t === 'wheel') && <circle cx={hand[0]} cy={hand[1] + 1} r={9} className="fig-plate" />}

      {frozen == null && (
        <text x={250} y={16} textAnchor="end" className="fig-hint">
          {playing ? '❚❚' : '▶'}
        </text>
      )}
    </svg>
  )
}
