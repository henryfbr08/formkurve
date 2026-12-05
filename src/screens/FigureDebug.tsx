import { PATTERNS } from '../data/poses'
import FigureAnimation from './FigureAnimation'

/** Nur zur Kontrolle: Bewegungsmuster als Standbilder (Aufruf mit ?figuren oder ?figuren=Name) */
export default function FigureDebug() {
  const q = new URLSearchParams(location.search).get('figuren') ?? ''
  const cols = Number(new URLSearchParams(location.search).get('cols') ?? 3)
  const list = Object.entries(PATTERNS).filter(([n]) => !q || n.toLowerCase().includes(q.toLowerCase()))
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 6, padding: 6, background: '#0d0e13' }}>
      {list.map(([name, p]) =>
        p.poses.map((_, k) => (
          <div key={name + k} style={{ border: '1px solid #333', borderRadius: 8 }}>
            <div style={{ fontSize: 10, color: '#aaa', padding: 2 }}>
              {name} {String.fromCharCode(65 + k)}
            </div>
            <FigureAnimation pattern={{ ...p, poses: [p.poses[k]] }} primary={['chest', 'quadriceps']} secondary={['triceps', 'calves']} frozen={0} />
          </div>
        )),
      )}
    </div>
  )
}
