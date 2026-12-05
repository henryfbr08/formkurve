import type { Pt } from './figure'

/* Körperform für die animierte Figur: Segmente mit Profil (Breite vorne/hinten entlang der Länge),
 * damit Oberschenkel, Waden, Oberarme und Brustkorb echte Rundungen bekommen. */

/** [Position 0–1 entlang des Segments, halbe Breite vorne, halbe Breite hinten] */
export type Profile = [number, number, number][]

export const PROFILES: Record<'torso' | 'upper' | 'fore' | 'thigh' | 'shin', Profile> = {
  // Becken → Hals: Po hinten, schmale Taille, Brustkorb vorne, Schulter
  torso: [
    [0, 8.5, 12],
    [0.18, 8, 11],
    [0.38, 7.6, 8.4],
    [0.58, 9.6, 8.8],
    [0.78, 12.2, 10.4],
    [0.92, 10.5, 9.5],
    [1, 6.5, 6.5],
  ],
  // Schulter → Ellbogen: Deltamuskel, Bizeps vorne, Trizeps hinten
  upper: [
    [0, 7, 7],
    [0.2, 6.2, 6.4],
    [0.5, 5.4, 6],
    [0.8, 4.4, 4.6],
    [1, 3.8, 3.8],
  ],
  fore: [
    [0, 4.2, 4],
    [0.25, 4.8, 4.4],
    [0.7, 3.4, 3.2],
    [1, 2.8, 2.8],
  ],
  // Hüfte → Knie: Quadrizeps vorne, Beinbeuger hinten
  thigh: [
    [0, 8.6, 9.6],
    [0.25, 9, 8.6],
    [0.6, 7.6, 7],
    [0.88, 5.6, 5.6],
    [1, 5.2, 5.2],
  ],
  // Knie → Knöchel: Wade hinten
  shin: [
    [0, 5, 5],
    [0.28, 4.6, 7.4],
    [0.55, 4, 5.4],
    [0.85, 3.1, 3.2],
    [1, 3, 3],
  ],
}

export type Curve = { p0: Pt; c: Pt; p1: Pt }

/** Punkt und Tangente auf einer quadratischen Kurve (gerade Segmente: c = Mitte) */
export function at(cv: Curve, t: number): { p: Pt; d: Pt } {
  const u = 1 - t
  const p: Pt = [
    u * u * cv.p0[0] + 2 * u * t * cv.c[0] + t * t * cv.p1[0],
    u * u * cv.p0[1] + 2 * u * t * cv.c[1] + t * t * cv.p1[1],
  ]
  const d: Pt = [2 * u * (cv.c[0] - cv.p0[0]) + 2 * t * (cv.p1[0] - cv.c[0]), 2 * u * (cv.c[1] - cv.p0[1]) + 2 * t * (cv.p1[1] - cv.c[1])]
  const len = Math.hypot(d[0], d[1]) || 1
  return { p, d: [d[0] / len, d[1] / len] }
}

export const straight = (a: Pt, b: Pt): Curve => ({ p0: a, c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], p1: b })

/** Normale zur „Vorderseite“: rot = +1 → (−dy, dx), rot = −1 → (dy, −dx) */
export const frontNormal = (d: Pt, rot: number): Pt => (rot > 0 ? [-d[1], d[0]] : [d[1], -d[0]])

const interp = (prof: Profile, t: number): [number, number] => {
  for (let i = 1; i < prof.length; i++) {
    if (t <= prof[i][0]) {
      const [t0, f0, b0] = prof[i - 1]
      const [t1, f1, b1] = prof[i]
      const k = (t - t0) / (t1 - t0 || 1)
      const s = k * k * (3 - 2 * k)
      return [f0 + (f1 - f0) * s, b0 + (b1 - b0) * s]
    }
  }
  const last = prof[prof.length - 1]
  return [last[1], last[2]]
}

/** Glatter geschlossener Pfad durch Punkte (Catmull-Rom → kubische Bézier) */
function smooth(points: Pt[]): string {
  const n = points.length
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n]
    const p1 = points[i]
    const p2 = points[(i + 1) % n]
    const p3 = points[(i + 2) % n]
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

/** Umriss eines Körpersegments */
export function limbPath(cv: Curve, prof: Profile, rot: number, scale = 1): string {
  const N = 10
  const front: Pt[] = []
  const back: Pt[] = []
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const { p, d } = at(cv, t)
    const n = frontNormal(d, rot)
    const [f, b] = interp(prof, t)
    front.push([p[0] + n[0] * f * scale, p[1] + n[1] * f * scale])
    back.push([p[0] - n[0] * b * scale, p[1] - n[1] * b * scale])
  }
  // Abgerundete Enden: ein Punkt etwas über das Segment hinaus
  const s0 = at(cv, 0)
  const s1 = at(cv, 1)
  const [f0, b0] = interp(prof, 0)
  const [f1, b1] = interp(prof, 1)
  const cap0: Pt = [s0.p[0] - s0.d[0] * ((f0 + b0) / 2.4) * scale, s0.p[1] - s0.d[1] * ((f0 + b0) / 2.4) * scale]
  const cap1: Pt = [s1.p[0] + s1.d[0] * ((f1 + b1) / 2.4) * scale, s1.p[1] + s1.d[1] * ((f1 + b1) / 2.4) * scale]
  return smooth([cap0, ...front, cap1, ...back.reverse()])
}

/** Muskelfläche auf einer Seite des Segments (zwischen t0 und t1), linsenförmig */
export function musclePath(cv: Curve, prof: Profile, rot: number, side: 'front' | 'back', t0: number, t1: number, depth = 0.75): string {
  const N = 8
  const outer: Pt[] = []
  const inner: Pt[] = []
  for (let i = 0; i <= N; i++) {
    const t = t0 + ((t1 - t0) * i) / N
    const { p, d } = at(cv, t)
    const n = frontNormal(d, rot)
    const [f, b] = interp(prof, t)
    const w = side === 'front' ? f : -b
    const bulge = Math.sin((Math.PI * i) / N)
    outer.push([p[0] + n[0] * w * 0.97, p[1] + n[1] * w * 0.97])
    inner.push([p[0] + n[0] * w * (1 - depth * (0.35 + 0.65 * bulge)), p[1] + n[1] * w * (1 - depth * (0.35 + 0.65 * bulge))])
  }
  return smooth([...outer, ...inner.reverse()])
}
