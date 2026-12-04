import StudentSpace from './exercises/StudentSpace.jsx'
import MiniStore from './exercises/MiniStore.jsx'
import TastyMoments from './TastyMoments.jsx'
import './App.css'
import './workshop.css'

export default function App() {
  return (
    <div className="tp1-workshop">
      <section className="tp1-exercise-section" aria-label="Student profile and components">
        <StudentSpace decomposed />
      </section>
      <section className="tp1-exercise-section" aria-label="Tasty Moments">
        <TastyMoments />
      </section>
      <section className="tp1-exercise-section" aria-label="React Mini Store">
        <MiniStore />
      </section>
    </div>
  )
}
