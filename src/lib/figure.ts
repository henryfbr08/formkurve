/* Animierte Figur (Seitenansicht, Blick nach rechts).
 * Eine Pose legt Becken, Rumpfwinkel und Zielpunkte für Hände und Füße fest.
 * Ellbogen und Knie werden per Zwei-Gelenk-IK berechnet, so bleiben Hände/Füße fest am Boden oder an der Stange. */

export type Pt = [number, number]

export interface Pose {
  pelvis: Pt
  /** Richtung Becken → Hals in Grad (0 = rechts, -90 = oben, 90 = unten) */
  torso: number
  /** Rundung des Rückens in px (+ = Katzenbuckel nach oben, − = durchhängen) */
  arch?: number
  /** Kopfneigung relativ zum Rumpf in Grad */
  head?: number
  hands: [Pt, Pt]
  feet: [Pt, Pt]
  /** Beugerichtung: +1 / −1 (Standard Ellbogen +1, Knie −1) */
  elbow?: [number, number]
  knee?: [number, number]
  /** Fußrichtung in Grad (0 = nach vorne) */
  toe?: [number, number]
}

export type Prop =
  | { t: 'floor'; y: number }
  | { t: 'box'; x: number; y: number; w: number; h: number; r?: number }
  | { t: 'bar'; x1: number; x2: number; y: number }
  | { t: 'wall'; x: number }
  | { t: 'line'; x1: number; y1: number; x2: number; y2: number; w?: number }
  /** Gewicht an den Händen */
  | { t: 'dumbbell' }
  | { t: 'barbell' }
  | { t: 'wheel' }
  /** Kurzhantel nur in der vorderen Hand */
  | { t: 'dumbbell1' }
  /** kurze Stange (SZ, Kabelgriff) an den Händen */
  | { t: 'smallbar' }
  /** Griffe einer Maschine an den Händen */
  | { t: 'grip' }
  /** Fußplatte (Beinpresse), wandert mit den Füßen; Winkel der Platte in Grad */
  | { t: 'footplate'; angle: number }
  /** Seil/Kabel von den Händen zu einem festen Punkt */
  | { t: 'cable'; x: number; y: number }

export interface Pattern {
  poses: Pose[]
  props?: Prop[]
  /** Dauer eines Durchgangs in Sekunden */
  period?: number
  /** Statische Halteübung: nur leichte „Atem“-Bewegung */
  hold?: boolean
  /** Rückenlage: Brust zeigt nach oben */
  supine?: boolean
  /** Ansicht: Seite (Standard) oder von vorne (für seitliche Armbewegungen) */
  view?: 'side' | 'front'
}

export const L = { torso: 52, neck: 13, headR: 10, upper: 30, fore: 28, thigh: 40, shin: 38, foot: 13 }

const rad = (d: number) => (d * Math.PI) / 180
const add = (p: Pt, len: number, deg: number): Pt => [p[0] + len * Math.cos(rad(deg)), p[1] + len * Math.sin(rad(deg))]

/** Zwei-Gelenk-IK: liefert Mittelgelenk und tatsächlich erreichten Endpunkt */
function ik(root: Pt, target: Pt, l1: number, l2: number, s: number): [Pt, Pt] {
  const dx = target[0] - root[0]
  const dy = target[1] - root[1]
  let d = Math.hypot(dx, dy)
  const a = Math.atan2(dy, dx)
  d = Math.min(Math.max(d, Math.abs(l1 - l2) + 0.5), l1 + l2 - 0.01)
  const cos = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)
  const alpha = Math.acos(Math.min(1, Math.max(-1, cos)))
  const j: Pt = [root[0] + l1 * Math.cos(a + s * alpha), root[1] + l1 * Math.sin(a + s * alpha)]
  const end: Pt = [root[0] + d * Math.cos(a), root[1] + d * Math.sin(a)]
  return [j, end]
}

export interface Skeleton {
  pelvis: Pt
  neck: Pt
  /** Kontrollpunkt für den gerundeten Rücken */
  mid: Pt
  head: Pt
  arms: { shoulder: Pt; elbow: Pt; hand: Pt }[]
  legs: { hip: Pt; knee: Pt; ankle: Pt; toe: Pt }[]
}

export function solve(p: Pose, view: 'side' | 'front' = 'side'): Skeleton {
  if (view === 'front') return solveFront(p)
  const neck = add(p.pelvis, L.torso, p.torso)
  const midStraight: Pt = [(p.pelvis[0] + neck[0]) / 2, (p.pelvis[1] + neck[1]) / 2]
  const mid = add(midStraight, p.arch ?? 0, p.torso - 90)
  const head = add(neck, L.neck, p.torso + (p.head ?? 0))
  const arms = [0, 1].map((i) => {
    const [elbow, hand] = ik(neck, p.hands[i], L.upper, L.fore, p.elbow?.[i] ?? 1)
    return { shoulder: neck, elbow, hand }
  })
  const legs = [0, 1].map((i) => {
    const [knee, ankle] = ik(p.pelvis, p.feet[i], L.thigh, L.shin, p.knee?.[i] ?? -1)
    return { hip: p.pelvis, knee, ankle, toe: add(ankle, L.foot, p.toe?.[i] ?? 0) }
  })
  return { pelvis: p.pelvis, neck, mid, head, arms, legs }
}

/** Frontansicht: Schultern und Hüften links/rechts versetzt, Arme/Beine spiegelbildlich (Index 0 = links im Bild) */
function solveFront(p: Pose): Skeleton {
  const neck = add(p.pelvis, L.torso, p.torso)
  const mid: Pt = [(p.pelvis[0] + neck[0]) / 2, (p.pelvis[1] + neck[1]) / 2]
  const head = add(neck, L.neck, p.torso + (p.head ?? 0))
  const sh: [Pt, Pt] = [
    [neck[0] - 14, neck[1] + 5],
    [neck[0] + 14, neck[1] + 5],
  ]
  const hp: [Pt, Pt] = [
    [p.pelvis[0] - 8.5, p.pelvis[1]],
    [p.pelvis[0] + 8.5, p.pelvis[1]],
  ]
  const arms = [0, 1].map((i) => {
    const [elbow, hand] = ik(sh[i], p.hands[i], L.upper, L.fore, p.elbow?.[i] ?? (i === 0 ? 1 : -1))
    return { shoulder: sh[i], elbow, hand }
  })
  const legs = [0, 1].map((i) => {
    const [knee, ankle] = ik(hp[i], p.feet[i], L.thigh, L.shin, p.knee?.[i] ?? (i === 0 ? 1 : -1))
    return { hip: hp[i], knee, ankle, toe: add(ankle, 7, p.toe?.[i] ?? (i === 0 ? 180 : 0)) }
  })
  return { pelvis: p.pelvis, neck, mid, head, arms, legs }
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]

export function mix(a: Pose, b: Pose, t: number): Pose {
  return {
    pelvis: lerpPt(a.pelvis, b.pelvis, t),
    torso: lerp(a.torso, b.torso, t),
    arch: lerp(a.arch ?? 0, b.arch ?? 0, t),
    head: lerp(a.head ?? 0, b.head ?? 0, t),
    hands: [lerpPt(a.hands[0], b.hands[0], t), lerpPt(a.hands[1], b.hands[1], t)],
    feet: [lerpPt(a.feet[0], b.feet[0], t), lerpPt(a.feet[1], b.feet[1], t)],
    elbow: a.elbow ?? b.elbow,
    knee: a.knee ?? b.knee,
    toe: [lerp(a.toe?.[0] ?? 0, b.toe?.[0] ?? 0, t), lerp(a.toe?.[1] ?? 0, b.toe?.[1] ?? 0, t)],
  }
}

const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

/** Pose zum Zeitpunkt `time` (s): Posen der Reihe nach hin und zurück, mit kurzem Halten an jedem Punkt */
export function poseAt(pat: Pattern, time: number): Pose {
  const poses = pat.poses
  if (poses.length === 1) return poses[0]
  const seq = [...poses, ...poses.slice(1, -1).reverse()]
  const period = pat.period ?? (pat.hold ? 4 : 2.6)
  const seg = period / seq.length
  const local = ((time % period) + period) % period
  const i = Math.floor(local / seg)
  const f = (local - i * seg) / seg
  const hold = pat.hold ? 0 : 0.18
  const t = f < hold ? 0 : ease((f - hold) / (1 - hold))
  return mix(seq[i], seq[(i + 1) % seq.length], t)
}
