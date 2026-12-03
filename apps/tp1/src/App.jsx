import { useState } from 'react'
import StudentSpace from './exercises/StudentSpace.jsx'
import MiniStore from './exercises/MiniStore.jsx'
import TastyMoments from './TastyMoments.jsx'
import './App.css'
import './workshop.css'

const exerciseOptions = [
  { id: '1', title: 'Student profile', description: 'JSX + CSS' },
  { id: '2', title: 'Components', description: 'Header · Info · Footer' },
  { id: '3', title: 'Tasty Moments', description: 'React-Bootstrap' },
  { id: '4', title: 'Mini Store', description: 'Carousel + Cards' },
]

export default function App() {
  const params = new URLSearchParams(window.location.search)
  const requested = params.get('ex')
  const [exercise, setExercise] = useState(exerciseOptions.some(item => item.id === requested) ? requested : '3')

  function selectExercise(next) {
    setExercise(next)
    const url = new URL(window.location.href)
    url.searchParams.set('ex', next)
    window.history.replaceState(null, '', url)
  }

  return (
    <div className="tp1-workshop">
      <header className="tp1-switcher">
        <div className="tp1-switcher-inner">
          <a className="tp1-workshop-brand" href={import.meta.env.BASE_URL}>REACT <span>LAB / 01</span></a>
          <nav aria-label="TP1 exercises" className="tp1-tabs">
            {exerciseOptions.map(({ id, title, description }) => (
              <button type="button" key={id} className={exercise === id ? 'tp1-tab active' : 'tp1-tab'} aria-current={exercise === id ? 'page' : undefined} onClick={() => selectExercise(id)}>
                <span className="tp1-tab-number">0{id}</span>
                <span>{title}<small>{description}</small></span>
              </button>
            ))}
          </nav>
        </div>
      </header>
      {exercise === '1' && <StudentSpace decomposed={false} />}
      {exercise === '2' && <StudentSpace decomposed />}
      {exercise === '3' && <TastyMoments />}
      {exercise === '4' && <MiniStore />}
    </div>
  )
}
