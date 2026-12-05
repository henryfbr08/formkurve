import { useState } from 'react'
import Model, { type IExerciseData, type Muscle as BodyMuscle } from 'react-body-highlighter'
import { EXERCISE_INFO, type Muscle } from '../data/exerciseInfo'
import { EXERCISE_VIDEOS } from '../data/exerciseVideos'
import { PATTERNS } from '../data/poses'
import FigureAnimation from './FigureAnimation'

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

/** Unsere Muskelnamen → Bereiche der anatomischen Figur */
const BODY: Record<Muscle, BodyMuscle[]> = {
  abdominals: ['abs', 'obliques'],
  abductors: ['abductors'],
  adductors: ['adductor'],
  biceps: ['biceps'],
  calves: ['calves', 'left-soleus', 'right-soleus'],
  chest: ['chest'],
  forearms: ['forearm'],
  glutes: ['gluteal'],
  hamstrings: ['hamstring'],
  lats: ['upper-back'],
  'lower back': ['lower-back'],
  'middle back': ['upper-back', 'trapezius'],
  neck: ['neck'],
  quadriceps: ['quadriceps'],
  shoulders: ['front-deltoids', 'back-deltoids'],
  traps: ['trapezius'],
  triceps: ['triceps'],
}

const toBody = (ms: Muscle[]) => [...new Set(ms.flatMap((m) => BODY[m] ?? []))]

/** Ausführung, Muskeln und Bewegungsablauf einer Übung */
export default function ExerciseInfo({ name, onClose }: { name: string; onClose: () => void }) {
  const info = EXERCISE_INFO[name]
  const video = EXERCISE_VIDEOS[name]
  const pattern = PATTERNS[name]
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  const primary = info ? toBody(info.primary) : []
  const secondary = info ? toBody(info.secondary).filter((m) => !primary.includes(m)) : []
  const data: IExerciseData[] = [
    { name: 'Arbeitet mit', muscles: secondary, frequency: 1 },
    { name: 'Hauptmuskel', muscles: primary, frequency: 2 },
  ]
  const showVideo = video && !videoFailed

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
            {showVideo && (
              <div className={`ex-video ${videoReady ? 'ready' : ''}`}>
                <video
                  src={video.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onCanPlay={() => setVideoReady(true)}
                  onError={() => setVideoFailed(true)}
                  onClick={(e) => {
                    const v = e.currentTarget
                    if (v.paused) v.play()
                    else v.pause()
                  }}
                />
                {!videoReady && <span className="ex-video-load">Video lädt …</span>}
              </div>
            )}
            {showVideo && (
              <p className="hint small">
                {video.exact ? 'Video' : 'Video einer ähnlichen Variante'}: {video.author}, wger.de, Lizenz CC BY-SA 4.0. Tippen hält an. Ca. {video.mb} MB, im WLAN
                öffnen spart Daten.
              </p>
            )}

            {!showVideo && pattern && (
              <>
                <div className="ex-figure">
                  <FigureAnimation pattern={pattern} primary={info.primary} secondary={info.secondary} />
                </div>
                <p className="hint small">Animierte Figur: Rot leuchtet der Hauptmuskel, orange die mitarbeitenden Muskeln. Tippen hält an.</p>
              </>
            )}

            <div className="muscle-block">
              <div className="bodies">
                <Model data={data} type="anterior" bodyColor="#3a3f4c" highlightedColors={['#ff9a62', '#ff4d5e']} style={{ width: '100%' }} />
                <Model data={data} type="posterior" bodyColor="#3a3f4c" highlightedColors={['#ff9a62', '#ff4d5e']} style={{ width: '100%' }} />
              </div>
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
            <p className="hint small">Muskelfigur: react-body-highlighter (MIT). Muskelangaben: Free Exercise DB (gemeinfrei).</p>
          </>
        )}
      </div>
    </div>
  )
}
