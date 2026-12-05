import { PATTERNS } from '../data/poses'
import FigureAnimation from './FigureAnimation'

/** Nur zur Kontrolle: alle Bewegungsmuster nebeneinander (Aufruf mit ?figuren) */
export default function FigureDebug() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, padding: 6, background: '#0d0e13' }}>
      {Object.entries(PATTERNS).map(([name, p]) =>
        [0, 1].map((k) => (
          <div key={name + k} style={{ border: '1px solid #333', borderRadius: 8 }}>
            <div style={{ fontSize: 9, color: '#aaa', padding: 2 }}>{name} {k ? 'B' : 'A'}</div>
            <FigureAnimation pattern={{ ...p, poses: [p.poses[k === 0 ? 0 : p.poses.length > 2 ? 1 : 1]] }} primary={['chest']} secondary={['triceps']} frozen={0} />
          </div>
        )),
      )}
    </div>
  )
}
