import { useEffect, useState } from 'react'
import { EXERCISE_INFO, type Muscle } from '../data/exerciseInfo'

const IMG_BASE = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises'

const MUSCLE_DE: Record<Muscle, string> = {
  abdominals: 'Bauch',
  abductors: 'Abduktoren (seitliche Hüfte)',
  adductors: 'Adduktoren (Innenschenkel)',
  biceps: 'Bizeps',
  calves: 'Waden',
  chest: 'Brust',
  forearms: 'Unterarme',
  glutes: 'Po',
  hamstrings: 'Beinbeuger (hinten)',
  lats: 'Latissimus (breiter Rücken)',
  'lower back': 'unterer Rücken',
  'middle back': 'oberer Rücken',
  neck: 'Nacken',
  quadriceps: 'Oberschenkel vorne',
  shoulders: 'Schultern',
  traps: 'Trapez (Nacken)',
  triceps: 'Trizeps',
}

/** Ausführung, Muskeln und Bewegungsablauf einer Übung */
export default function ExerciseInfo({ name, onClose }: { name: string; onClose: () => void }) {
  const info = EXERCISE_INFO[name]
  const [frame, setFrame] = useState(0)
  const [imgOk, setImgOk] = useState(true)
  const frames = info?.frames ?? 0

  // Start- und Endposition im Wechsel = Mini-Video des Bewegungsablaufs
  useEffect(() => {
    if (frames < 2) return
    const t = setInterval(() => setFrame((f) => (f + 1) % frames), 1100)
    return () => clearInterval(t)
  }, [frames])

  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" />
        <div className="scanner-head">
          <h2>{name}</h2>
          <button className="ghost small" onClick={onClose}>
            Schließen
          </button>
        </div>

        {!info ? (
          <p className="muted">Für diese Übung gibt es noch keine Beschreibung.</p>
        ) : (
          <>
            {info.img && imgOk && (
              <div className="ex-anim">
                {Array.from({ length: frames }, (_, i) => (
                  <img
                    key={i}
                    src={`${IMG_BASE}/${info.img}/${i}.jpg`}
                    alt={i === 0 ? 'Startposition' : 'Endposition'}
                    className={i === frame ? 'on' : ''}
                    onError={() => setImgOk(false)}
                    loading="lazy"
                  />
                ))}
                {frames > 1 && (
                  <span className="ex-anim-label">{frame === 0 ? 'Start' : 'Ende'}</span>
                )}
              </div>
            )}

            <div className="muscle-block">
              <BodyMap primary={info.primary} secondary={info.secondary} />
              <div className="muscle-list">
                <h3>Hauptmuskel</h3>
                {info.primary.map((m) => (
                  <span className="mchip primary" key={m}>
                    {MUSCLE_DE[m]}
                  </span>
                ))}
                {info.secondary.length > 0 && (
                  <>
                    <h3>Arbeitet mit</h3>
                    {info.secondary.map((m) => (
                      <span className="mchip secondary" key={m}>
                        {MUSCLE_DE[m]}
                      </span>
                    ))}
                  </>
                )}
              </div>
            </div>

            <h3>Ausführung</h3>
            <ol className="cues">
              {info.cues.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ol>

            {info.img && <p className="hint small">Bilder: Free Exercise DB (gemeinfrei). Sie zeigen teils eine ähnliche Variante der Übung.</p>}
          </>
        )}
      </div>
    </div>
  )
}

/* ---------- Muskelkarte: vorne und hinten ---------- */

type Shape =
  | { m: Muscle; t: 'e'; cx: number; cy: number; rx: number; ry: number; rot?: number }
  | { m: Muscle; t: 'p'; d: string }

const mirror = (s: Shape, axis: number): Shape =>
  s.t === 'e' ? { ...s, cx: 2 * axis - s.cx, rot: s.rot ? -s.rot : undefined } : s

const FRONT_HALF: Shape[] = [
  { m: 'shoulders', t: 'e', cx: 31, cy: 47, rx: 8, ry: 9 },
  { m: 'chest', t: 'p', d: 'M37 44 Q49 41 49 46 L49 62 Q42 66 36 60 Q34 52 37 44Z' },
  { m: 'biceps', t: 'e', cx: 25, cy: 66, rx: 5, ry: 11, rot: 10 },
  { m: 'forearms', t: 'e', cx: 20, cy: 92, rx: 4.5, ry: 12, rot: 12 },
  { m: 'abductors', t: 'e', cx: 35, cy: 103, rx: 4, ry: 8 },
  { m: 'quadriceps', t: 'e', cx: 41, cy: 132, rx: 8, ry: 21 },
  { m: 'adductors', t: 'e', cx: 47.5, cy: 120, rx: 2.8, ry: 11 },
  { m: 'calves', t: 'e', cx: 41, cy: 176, rx: 5, ry: 16 },
]
const FRONT_MID: Shape[] = [{ m: 'abdominals', t: 'p', d: 'M43 64 L57 64 L56 98 Q50 102 44 98Z' }]

const BACK_HALF: Shape[] = [
  { m: 'shoulders', t: 'e', cx: 131, cy: 47, rx: 8, ry: 9 },
  { m: 'lats', t: 'p', d: 'M137 56 L147 58 L146 86 Q140 84 137 78Z' },
  { m: 'triceps', t: 'e', cx: 125, cy: 66, rx: 5, ry: 11, rot: 10 },
  { m: 'forearms', t: 'e', cx: 120, cy: 92, rx: 4.5, ry: 12, rot: 12 },
  { m: 'glutes', t: 'e', cx: 143, cy: 108, rx: 8.5, ry: 9 },
  { m: 'hamstrings', t: 'e', cx: 142, cy: 138, rx: 7, ry: 20 },
  { m: 'calves', t: 'e', cx: 142, cy: 175, rx: 6, ry: 15 },
]
const BACK_MID: Shape[] = [
  { m: 'traps', t: 'p', d: 'M141 36 L159 36 L156 50 L150 56 L144 50Z' },
  { m: 'middle back', t: 'p', d: 'M144 52 L150 57 L156 52 L154 74 L146 74Z' },
  { m: 'lower back', t: 'p', d: 'M146 76 L154 76 L155 96 L145 96Z' },
]

/* Linke Körperhälfte + gespiegelte Ellipsen + Mitte. Pfade der Hälfte werden per Transform gespiegelt (unten). */
const FRONT = [...FRONT_HALF, ...FRONT_HALF.filter((s) => s.t === 'e').map((s) => mirror(s, 50)), ...FRONT_MID]
const BACK = [...BACK_HALF, ...BACK_HALF.filter((s) => s.t === 'e').map((s) => mirror(s, 150)), ...BACK_MID]
const frontPaths = FRONT_HALF.filter((s) => s.t === 'p')
const backPaths = BACK_HALF.filter((s) => s.t === 'p')

function BodyMap({ primary, secondary }: { primary: Muscle[]; secondary: Muscle[] }) {
  const cls = (m: Muscle) => (primary.includes(m) ? 'mp' : secondary.includes(m) ? 'ms' : 'mn')
  const draw = (s: Shape, i: number) =>
    s.t === 'e' ? (
      <ellipse key={i} className={cls(s.m)} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={s.rot ? `rotate(${s.rot} ${s.cx} ${s.cy})` : undefined} />
    ) : (
      <path key={i} className={cls(s.m)} d={s.d} />
    )
  return (
    <svg className="bodymap" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="mpGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff8a3d" />
          <stop offset="100%" stopColor="#ff3d6e" />
        </linearGradient>
      </defs>
      {/* Silhouetten */}
      {[50, 150].map((x) => (
        <g key={x} className="silhouette">
          <circle cx={x} cy={22} r={10} />
          <rect x={x - 4} y={30} width={8} height={8} rx={3} />
          <path d={`M${x - 20} 40 Q${x} 34 ${x + 20} 40 L${x + 16} 100 L${x - 16} 100Z`} />
        </g>
      ))}
      {FRONT.map(draw)}
      {frontPaths.map((s, i) => (
        <path key={`fm${i}`} className={cls(s.m)} d={(s as { d: string }).d} transform="translate(100 0) scale(-1 1)" />
      ))}
      {BACK.map((s, i) => draw(s, i + 100))}
      {backPaths.map((s, i) => (
        <path key={`bm${i}`} className={cls(s.m)} d={(s as { d: string }).d} transform="translate(300 0) scale(-1 1)" />
      ))}
      <text x={50} y={198} textAnchor="middle" className="bm-label">
        vorne
      </text>
      <text x={150} y={198} textAnchor="middle" className="bm-label">
        hinten
      </text>
    </svg>
  )
}
