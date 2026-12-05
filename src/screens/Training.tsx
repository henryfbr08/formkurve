import { useEffect, useState } from 'react'
import { smooth } from '../lib/transition'
import { uid, useStore, type AppData, type SetEntry } from '../lib/store'
import { formatShort, fromKey, todayKey } from '../lib/dates'
import { lastSets } from '../lib/stats'
import { findWorkout, getSchedule, getWorkouts, slug } from '../lib/plan'
import { WORKOUTS, type Exercise, type Workout } from '../data/training'

/** Einheiten, die überarbeitet wurden. Wer einen eigenen Plan hat, kann sie gezielt übernehmen. */
const UPDATED: { id: string; label: string; day: number }[] = [
  { id: 'legs', label: 'Beintag fürs Laufen', day: 3 },
  { id: 'stabi', label: 'Calisthenics (statt Stabilität)', day: 6 },
]
const latest = (id: string) => WORKOUTS.find((w) => w.id === id)!
import { EXERCISE_LIBRARY } from '../data/exercises'
import { TEMPLATES, type PlanTemplate } from '../data/templates'
import { IconEdit, IconPlus, IconTimer } from '../Icons'
import ExerciseInfo from './ExerciseInfo'
import { bestSet, isRecord, muscleRecovery, plannedSetsPerMuscle, suggestNext } from '../lib/insights'

const isMobilityName = (n: string) => EXERCISE_LIBRARY.find((g) => g.group === 'Mobility')!.names.includes(n)

/** "3 × 8–12 Wdh. je Seite" */
export function prescription(ex: Exercise): string {
  const r = ex.repMin === ex.repMax ? `${ex.repMin}` : `${ex.repMin}–${ex.repMax}`
  return `${ex.sets} × ${r} ${ex.mode === 'sec' ? 'Sek.' : 'Wdh.'}${ex.perSide ? ' je Seite' : ''}`
}

const DAYS: [number, string][] = [
  [1, 'Montag'],
  [2, 'Dienstag'],
  [3, 'Mittwoch'],
  [4, 'Donnerstag'],
  [5, 'Freitag'],
  [6, 'Samstag'],
  [0, 'Sonntag'],
]

type Picker = { mode: 'add' } | { mode: 'swap'; index: number } | null

export default function Training() {
  const { data, update } = useStore()
  const today = todayKey()
  const workouts = getWorkouts(data)
  const schedule = getSchedule(data)
  const [workoutId, setWorkoutId] = useState<string>(schedule[fromKey(today).getDay()] ?? workouts[0]?.id ?? '')
  const workout = findWorkout(data, workoutId) ?? workouts[0]
  const logKey = `${today}|${workout?.id}`
  const existing = data.workouts[logKey]

  const [sets, setSets] = useState<Record<string, SetEntry[]>>(() => existing?.sets ?? {})
  const [saved, setSaved] = useState(false)
  const [editing, setEditing] = useState(false)
  const [picker, setPicker] = useState<Picker>(null)

  function changeWorkout(id: string) {
    setWorkoutId(id)
    setSets(data.workouts[`${today}|${id}`]?.sets ?? {})
    setSaved(false)
  }

  function setValue(exId: string, idx: number, field: keyof SetEntry, raw: string) {
    const v = raw === '' ? null : parseFloat(raw.replace(',', '.'))
    setSets((prev) => {
      const arr = [...(prev[exId] ?? [])]
      arr[idx] = { ...(arr[idx] ?? { kg: null, reps: null }), [field]: v == null || Number.isNaN(v) ? null : v }
      return { ...prev, [exId]: arr }
    })
    setSaved(false)
  }

  function save() {
    if (!workout) return
    update((d) => {
      d.workouts[logKey] = { date: today, workoutId: workout.id, sets }
      return d
    })
    setSaved(true)
  }

  /* ----- Plan bearbeiten ----- */
  function editPlan(fn: (w: Workout, plan: Workout[], d: AppData) => void) {
    update((d) => {
      const plan: Workout[] = structuredClone(getWorkouts(d))
      const w = plan.find((x) => x.id === workout?.id)
      if (w) fn(w, plan, d)
      d.plan = plan
      return d
    })
  }

  function patchExercise(index: number, patch: Partial<Exercise>) {
    editPlan((w) => {
      const next = { ...w.exercises[index], ...patch }
      if (next.repMax < next.repMin) next.repMax = next.repMin
      // Hinweise aus der Analyse gelten nach einer Änderung nicht mehr
      if (patch.repMin != null || patch.repMax != null) delete next.hint
      w.exercises[index] = next
    })
  }

  function move(index: number, dir: -1 | 1) {
    editPlan((w) => {
      const j = index + dir
      if (j < 0 || j >= w.exercises.length) return
      ;[w.exercises[index], w.exercises[j]] = [w.exercises[j], w.exercises[index]]
    })
  }

  function pick(name: string) {
    const p = picker
    setPicker(null)
    if (!p) return
    editPlan((w) => {
      let id = slug(name)
      const taken = (x: string) => w.exercises.some((e, i) => e.id === x && !(p.mode === 'swap' && i === p.index))
      while (taken(id)) id += '-2'
      if (p.mode === 'swap') {
        const old = w.exercises[p.index]
        w.exercises[p.index] = isMobilityName(name)
          ? { id, name, sets: 2, repMin: 8, repMax: 10, mode: 'reps' }
          : { id, name, sets: old.sets, repMin: old.repMin, repMax: old.repMax }
      } else {
        w.exercises.push(isMobilityName(name) ? { id, name, sets: 2, repMin: 8, repMax: 10, mode: 'reps' } : { id, name, sets: 3, repMin: 8, repMax: 12 })
      }
    })
  }

  function addWorkout() {
    const id = `w-${uid()}`
    update((d) => {
      d.plan = [...structuredClone(getWorkouts(d)), { id, name: 'Neue Einheit', exercises: [] }]
      return d
    })
    setWorkoutId(id)
    setSets({})
  }

  function deleteWorkout() {
    if (!workout || workouts.length <= 1) return
    const id = workout.id
    update((d) => {
      d.plan = structuredClone(getWorkouts(d)).filter((w) => w.id !== id)
      const s = { ...getSchedule(d) }
      for (const k of Object.keys(s)) if (s[Number(k)] === id) s[Number(k)] = null
      d.schedule = s
      return d
    })
    changeWorkout(workouts.find((w) => w.id !== id)!.id)
  }

  function setDay(day: number, id: string) {
    update((d) => {
      d.schedule = { ...getSchedule(d), [day]: id || null }
      return d
    })
  }

  const [tplOpen, setTplOpen] = useState<string | null>(null)
  const [sheet, setSheet] = useState<'splits' | 'own' | null>(null)
  const [info, setInfo] = useState<string | null>(null)

  function applyTemplate(t: PlanTemplate) {
    update((d) => {
      d.plan = structuredClone(t.workouts)
      d.schedule = { ...t.schedule }
      return d
    })
    const todayId = t.schedule[fromKey(today).getDay()]
    changeWorkout(todayId ?? t.workouts[0].id)
    setTplOpen(null)
    setEditing(false)
  }

  /* Eigener Plan mit alten Versionen? → nur diese Einheiten austauschen, Rest bleibt */
  const outdated = data.plan
    ? UPDATED.filter((u) => {
        const own = data.plan!.find((w) => w.id === u.id)
        return !own || JSON.stringify(own.exercises) !== JSON.stringify(latest(u.id).exercises)
      })
    : []
  const legsOutdated = outdated.length > 0

  function applyNewLegDay() {
    update((d) => {
      const plan: Workout[] = structuredClone(getWorkouts(d))
      const sch = { ...getSchedule(d) }
      for (const u of outdated) {
        const i = plan.findIndex((w) => w.id === u.id)
        if (i >= 0) plan[i] = structuredClone(latest(u.id))
        else plan.push(structuredClone(latest(u.id)))
        if (!Object.values(sch).includes(u.id)) sch[u.day] = u.id
      }
      d.plan = plan
      d.schedule = sch
      return d
    })
    changeWorkout(outdated[0]?.id ?? workoutId)
  }

  const activeTemplate = TEMPLATES.find(
    (t) => JSON.stringify(t.workouts) === JSON.stringify(workouts) && JSON.stringify(t.schedule) === JSON.stringify(schedule),
  )

  function resetPlan() {
    update((d) => {
      delete d.plan
      delete d.schedule
      return d
    })
    setEditing(false)
  }

  if (!workout) return null

  const history = Object.values(data.workouts)
    .filter((l) => l.workoutId === workout.id && l.date !== today)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5)

  const dayNames = (id: string) =>
    DAYS.filter(([d]) => schedule[d] === id)
      .map(([, l]) => l.slice(0, 2))
      .join(' · ')

  return (
    <div className="screen">
      <div className="page-head">
        <h1>{editing ? 'Einheit bearbeiten' : 'Training'}</h1>
        {editing ? (
          <button className="primary small" onClick={() => smooth(() => setEditing(false))}>
            Fertig
          </button>
        ) : (
          <div className="head-actions">
            <button className="icon-btn" onClick={() => smooth(() => setEditing(true))} aria-label="Diese Einheit bearbeiten">
              <IconEdit />
            </button>
            <button className="icon-btn accent" onClick={() => setSheet('splits')} aria-label="Pläne und neue Einheit">
              <IconPlus />
            </button>
          </div>
        )}
      </div>
      {!editing && (
        <div className="chips">
          {workouts.map((w) => (
            <button key={w.id} className={`chip ${w.id === workout.id ? 'active' : ''}`} onClick={() => smooth(() => changeWorkout(w.id))}>
              {w.name}
            </button>
          ))}
        </div>
      )}

      {picker && <ExercisePicker onPick={pick} onClose={() => setPicker(null)} />}
      {info && <ExerciseInfo name={info} onClose={() => setInfo(null)} />}

      {sheet && (
        <div className="overlay" onClick={() => setSheet(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-grip" />
            <div className="scanner-head">
              <h2>Pläne & Einheiten</h2>
              <button className="ghost small" onClick={() => setSheet(null)}>
                Schließen
              </button>
            </div>
            <div className="seg">
              <button className={sheet === 'splits' ? 'active' : ''} onClick={() => smooth(() => setSheet('splits'))}>
                Fertige Splits
              </button>
              <button className={sheet === 'own' ? 'active' : ''} onClick={() => smooth(() => setSheet('own'))}>
                Mein Split
              </button>
            </div>

            {sheet === 'splits' && (
              <div className="sheet-body">
                <p className="hint">Wechsle mit einem Tipp. Trainingsverlauf und Bestleistungen bleiben erhalten.</p>
                {TEMPLATES.map((t) => {
                  const open = tplOpen === t.id
                  const active = activeTemplate?.id === t.id
                  return (
                    <div className={`tpl-card ${active ? 'active' : ''} ${open ? 'open' : ''}`} key={t.id}>
                      <button className="week-head" onClick={() => smooth(() => setTplOpen(open ? null : t.id))}>
                        <span>
                          <strong>{t.name}</strong> {active && <span className="badge ok">aktiv</span>}
                          <br />
                          <span className="muted small">{t.days}</span>
                        </span>
                        <span className="muted">{open ? '▲' : '▼'}</span>
                      </button>
                      {open && (
                        <>
                          <p className="small">{t.desc}</p>
                          {t.workouts.map((w) => (
                            <p className="muted small" key={w.id}>
                              <strong>{w.name}:</strong> {w.exercises.map((e) => e.name).join(', ')}
                            </p>
                          ))}
                          {!active && (
                            <button
                              className="primary wide"
                              onClick={() => {
                                applyTemplate(t)
                                setSheet(null)
                              }}
                            >
                              Diesen Split übernehmen
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {sheet === 'own' && (
              <div className="sheet-body">
                {legsOutdated && (
                  <button className="soft wide" onClick={() => { applyNewLegDay(); setSheet(null) }}>
                    Überarbeitete Einheiten übernehmen ({outdated.map((u) => u.label).join(', ')})
                  </button>
                )}
                <h3>Meine Einheiten</h3>
                {workouts.map((w) => (
                  <div className="unit-row" key={w.id}>
                    <span>
                      <strong>{w.name}</strong>
                      <br />
                      <span className="muted small">
                        {w.exercises.length} Übungen{dayNames(w.id) ? ` · ${dayNames(w.id)}` : ' · keinem Tag zugeordnet'}
                      </span>
                    </span>
                    <button
                      className="ghost small"
                      onClick={() => {
                        changeWorkout(w.id)
                        setEditing(true)
                        setSheet(null)
                      }}
                    >
                      Bearbeiten
                    </button>
                  </div>
                ))}
                <button className="primary wide" onClick={() => { addWorkout(); setEditing(true); setSheet(null) }}>
                  + Neue Einheit erstellen
                </button>

                <h3>Wochenplan</h3>
                {DAYS.map(([day, label]) => (
                  <label className="day-select" key={day}>
                    <span>{label}</span>
                    <select value={schedule[day] ?? ''} onChange={(e) => setDay(day, e.target.value)}>
                      <option value="">Ruhetag</option>
                      {workouts.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.name}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}

                <h3>Plan-Check: Sätze pro Woche</h3>
                {plannedSetsPerMuscle(data).map((m) => {
                  const min = m.muscle === 'Bauch & Rumpf' ? 6 : 10
                  const cls = m.sets >= min && m.sets <= 20 ? 'ok' : m.sets > 20 ? 'over' : 'low'
                  return (
                    <div className="bar" key={m.muscle}>
                      <div className="bar-head">
                        <span>{m.muscle}</span>
                        <span>
                          {m.sets} {m.sets < min ? '· wenig' : m.sets > 20 ? '· viel' : '· gut'}
                        </span>
                      </div>
                      <div className="bar-track">
                        <div className={`bar-fill ${cls}`} style={{ width: `${Math.min(100, (m.sets / 20) * 100)}%` }} />
                      </div>
                    </div>
                  )
                })}
                <p className="hint">Richtwert: 10–20 direkte Sätze pro Muskelgruppe und Woche, für Bauch und Rumpf reichen 6–10.</p>

                {(data.plan || data.schedule) && (
                  <button className="ghost small" onClick={resetPlan}>
                    Auf ursprünglichen Plan zurücksetzen
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {editing ? (
        <>
          <section className="card">
            <label className="field" style={{ marginTop: 0 }}>
              Name der Einheit
              <input value={workout.name} onChange={(e) => editPlan((w) => void (w.name = e.target.value))} />
            </label>
            <p className="hint">{dayNames(workout.id) ? `Geplant am ${dayNames(workout.id)}.` : 'Noch keinem Wochentag zugeordnet: über + → Mein Split → Wochenplan.'}</p>
          </section>

          {workout.exercises.map((ex, i) => (
            <section className="card" key={ex.id}>
              <input className="ex-name" value={ex.name} onChange={(e) => patchExercise(i, { name: e.target.value })} />
              <div className="ex-edit">
                <label>
                  Sätze
                  <div className="stepper">
                    <button onClick={() => patchExercise(i, { sets: Math.max(1, ex.sets - 1) })}>−</button>
                    <span>{ex.sets}</span>
                    <button onClick={() => patchExercise(i, { sets: Math.min(10, ex.sets + 1) })}>+</button>
                  </div>
                </label>
                <label>
                  Messart
                  <select
                    value={ex.mode ?? 'weight'}
                    onChange={(e) => patchExercise(i, { mode: e.target.value === 'weight' ? undefined : (e.target.value as 'bw' | 'reps' | 'sec') })}
                  >
                    <option value="weight">kg × Wdh.</option>
                    <option value="bw">Körpergewicht (+kg)</option>
                    <option value="reps">nur Wdh.</option>
                    <option value="sec">Sekunden</option>
                  </select>
                </label>
                <label>
                  {ex.mode === 'sec' ? 'Sek. von' : 'Wdh. von'}
                  <input inputMode="numeric" value={ex.repMin} onChange={(e) => patchExercise(i, { repMin: parseInt(e.target.value) || 1 })} />
                </label>
                <label>
                  bis
                  <input inputMode="numeric" value={ex.repMax} onChange={(e) => patchExercise(i, { repMax: parseInt(e.target.value) || ex.repMin })} />
                </label>
              </div>
              <label className="check">
                <input type="checkbox" checked={!!ex.perSide} onChange={(e) => patchExercise(i, { perSide: e.target.checked || undefined })} />
                je Seite
              </label>
              <div className="row wrap">
                <button className="soft small" onClick={() => setPicker({ mode: 'swap', index: i })}>
                  Übung tauschen
                </button>
                <button className="ghost small" onClick={() => move(i, -1)} disabled={i === 0} aria-label="nach oben">
                  ↑
                </button>
                <button className="ghost small" onClick={() => move(i, 1)} disabled={i === workout.exercises.length - 1} aria-label="nach unten">
                  ↓
                </button>
                <button className="ghost small" onClick={() => editPlan((w) => void w.exercises.splice(i, 1))}>
                  Entfernen
                </button>
              </div>
            </section>
          ))}

          <button className="primary wide" onClick={() => setPicker({ mode: 'add' })}>
            + Übung hinzufügen
          </button>

          {workouts.length > 1 && (
            <button className="ghost wide danger-text" onClick={deleteWorkout}>
              Einheit „{workout.name}“ löschen
            </button>
          )}
          <p className="hint">Deine bisherigen Trainingsdaten bleiben erhalten, auch wenn du Übungen tauschst oder umbenennst.</p>
        </>
      ) : (
        <>
          {legsOutdated && (
            <section className="card current">
              <h2>Überarbeitete Einheiten</h2>
              <p className="small">
                In deinem eigenen Plan sind noch die alten Versionen. Mit einem Tipp tauschst du nur diese Einheiten aus. Alle anderen Tage und
                deine Änderungen bleiben, wie sie sind.
              </p>
              {outdated.map((u) => (
                <p className="muted small" key={u.id}>
                  <strong>{u.label}:</strong> {latest(u.id).exercises.map((e) => e.name).join(', ')}
                </p>
              ))}
              <button className="primary wide" onClick={applyNewLegDay}>
                Übernehmen
              </button>
            </section>
          )}
          {workout.exercises.length === 0 && <p className="muted">Noch keine Übungen. Tippe oben auf den Stift, um Übungen hinzuzufügen.</p>}
          {workout.exercises.map((ex) => {
            const last = lastSets(data, ex.id, today)
            const sug = suggestNext(ex, last?.sets)
            const best = bestSet(data, ex.id, today)
            const record = isRecord(sets[ex.id], best)
            return (
              <section className={`card ${record ? 'record' : ''}`} key={ex.id}>
                <button className="ex-title" onClick={() => setInfo(ex.name)}>
                  <h2>{ex.name}</h2>
                  <span className="info-dot" aria-label="Ausführung und Muskeln anzeigen">
                    i
                  </span>
                </button>
                {best && (
                  <p className="muted small">
                    Bestleistung: {best.kg} kg × {best.reps} ({formatShort(best.date)}) · geschätzte Maximalkraft {Math.round(best.e)} kg
                  </p>
                )}
                {record && <p className="badge ok block">Neue Bestleistung!</p>}
                <p className="muted small">
                  {prescription(ex)}
                  {last && (
                    <>
                      {' · '}Letztes Mal ({formatShort(last.date)}): {last.sets.map((s) => `${s.kg ?? '–'}×${s.reps ?? '–'}`).join(', ')}
                    </>
                  )}
                </p>
                {sug && (
                  <p className={`suggest ${sug.up ? 'up' : ''}`}>
                    <strong>Vorschlag heute:</strong> {sug.text}
                  </p>
                )}
                {ex.hint && <p className="hint">{ex.hint}</p>}
                <div className="sets">
                  {Array.from({ length: ex.sets }).map((_, i) => {
                    const s = sets[ex.id]?.[i]
                    const prev = last?.sets[i]
                    const bw = ex.mode === 'bw'
                    const weighted = !ex.mode || ex.mode === 'weight' || bw
                    const unit = ex.mode === 'sec' ? 'Sek.' : 'Wdh.'
                    const filled = s?.reps != null && (!weighted || bw || s?.kg != null)
                    return (
                      <div className={`set-row ${filled ? 'filled' : ''}`} key={i}>
                        <span className="set-no">{i + 1}</span>
                        {weighted && (
                          <>
                            <input
                              inputMode="decimal"
                              placeholder={bw ? (sug?.kg ? `+${sug.kg}` : prev?.kg ? `+${prev.kg}` : '+0') : sug ? `${sug.kg}` : prev?.kg != null ? `${prev.kg}` : 'kg'}
                              value={s?.kg ?? ''}
                              onChange={(e) => setValue(ex.id, i, 'kg', e.target.value)}
                            />
                            <span className="muted small">{bw ? '+kg' : 'kg'}</span>
                          </>
                        )}
                        <input
                          inputMode="numeric"
                          placeholder={prev?.reps != null ? `${prev.reps}` : weighted ? 'Wdh.' : `${ex.repMax}`}
                          value={s?.reps ?? ''}
                          onChange={(e) => setValue(ex.id, i, 'reps', e.target.value)}
                        />
                        <span className="muted small">
                          {unit}
                          {ex.perSide && ' je Seite'}
                        </span>
                        {!weighted && s?.reps == null && (
                          <button className="ghost small" onClick={() => setValue(ex.id, i, 'reps', String(ex.repMax))}>
                            ✓ erledigt
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            )
          })}

          {workout.exercises.length > 0 && (
            <button className="primary wide" onClick={save}>
              {saved ? 'Gespeichert ✓' : existing ? 'Änderungen speichern' : 'Training speichern'}
            </button>
          )}

          <section className="card">
            <h2>Erholung</h2>
            <div className="recovery">
              {muscleRecovery(data, today).map((m) => (
                <div className={`rec ${m.state}`} key={m.muscle}>
                  <strong>{m.muscle}</strong>
                  <span>
                    {m.state === 'none' && 'noch kein Training'}
                    {m.state === 'tired' && (m.days === 0 ? 'heute trainiert' : 'gestern trainiert')}
                    {m.state === 'mid' && 'vor 2 Tagen · fast erholt'}
                    {m.state === 'fresh' && `vor ${m.days} Tagen · erholt`}
                  </span>
                </div>
              ))}
            </div>
            <p className="hint">Faustregel: Ein Muskel braucht nach hartem Training etwa 48–72 Stunden. Schlaf und Muskelkater kann die App nicht messen.</p>
          </section>

          {history.length > 0 && (
            <section className="card">
              <h2>Letzte {workout.name}-Einheiten</h2>
              <ul className="list">
                {history.map((h) => (
                  <li key={h.date}>
                    {formatShort(h.date)}: {Object.values(h.sets).flat().filter((s) => s.reps).length} Sätze
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div style={{ height: 56 }} />
          <RestTimer />
        </>
      )}
    </div>
  )
}

/* ---------- Übung auswählen ---------- */

function ExercisePicker({ onPick, onClose }: { onPick: (name: string) => void; onClose: () => void }) {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const groups = EXERCISE_LIBRARY.map((g) => ({
    group: g.group,
    names: g.names.filter((n) => !needle || n.toLowerCase().includes(needle) || g.group.toLowerCase().includes(needle)),
  })).filter((g) => g.names.length)

  return (
    <div className="overlay">
      <div className="scanner">
        <div className="scanner-head">
          <h2>Übung auswählen</h2>
          <button className="ghost small" onClick={onClose}>
            Schließen
          </button>
        </div>
        <input className="search" autoFocus placeholder="Suchen, z. B. Brust oder Curls …" value={q} onChange={(e) => setQ(e.target.value)} />
        {needle.length > 1 && (
          <button className="soft wide" onClick={() => onPick(q.trim())}>
            „{q.trim()}“ als eigene Übung verwenden
          </button>
        )}
        <div className="results tall">
          {groups.map((g) => (
            <div key={g.group}>
              <h3>{g.group}</h3>
              {g.names.map((n) => (
                <button key={n} className="result" onClick={() => onPick(n)}>
                  <span>{n}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- Pausen-Timer ---------- */

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`

function RestTimer() {
  const [endAt, setEndAt] = useState<number | null>(null)
  const [now, setNow] = useState(Date.now())
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (endAt == null) return
    const t = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(t)
  }, [endAt])

  const left = endAt != null ? Math.max(0, Math.ceil((endAt - now) / 1000)) : 0

  useEffect(() => {
    if (endAt != null && left === 0) {
      setEndAt(null)
      setFinished(true)
      navigator.vibrate?.([200, 100, 200])
      const t = setTimeout(() => setFinished(false), 5000)
      return () => clearTimeout(t)
    }
  }, [endAt, left])

  function start(sec: number) {
    setFinished(false)
    setNow(Date.now())
    setEndAt(Date.now() + sec * 1000)
  }

  return (
    <div className={`timer ${endAt != null ? 'running' : ''} ${finished ? 'finished' : ''}`}>
      <IconTimer />
      {endAt != null ? (
        <>
          <span className="time">{fmt(left)}</span>
          <button onClick={() => setEndAt(endAt + 30_000)}>+30 s</button>
          <button onClick={() => setEndAt(null)}>Stopp</button>
        </>
      ) : finished ? (
        <>
          <span className="time">Los!</span>
          <button onClick={() => setFinished(false)}>OK</button>
        </>
      ) : (
        <>
          <span className="small">Pause</span>
          {[90, 120, 180].map((s) => (
            <button key={s} onClick={() => start(s)}>
              {fmt(s)}
            </button>
          ))}
        </>
      )}
    </div>
  )
}
