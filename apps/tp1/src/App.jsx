import StudentSpace from './exercises/StudentSpace.jsx'
import TastyMoments from './TastyMoments.jsx'
import MiniStore from './exercises/MiniStore.jsx'
import './App.css'
import './workshop.css'

const base = import.meta.env.BASE_URL
const projects = [
  {slug:'student-space',number:'01 + 02',name:'My Student Space',subtitle:'Student profile & React components',symbol:'◈',theme:'student'},
  {slug:'tasty-moments',number:'03',name:'Tasty Moments',subtitle:'Recipes and React-Bootstrap cards',symbol:'✳',theme:'recipes'},
  {slug:'my-store',number:'04',name:'myStore',subtitle:'Storefront, carousel and product cards',symbol:'▣',theme:'store'}
]
function Landing() {
  return <main className="tp1-landing">
    <div className="tp1-landing-inner">
      <span className="tp1-landing-eyebrow">REACT · TP 01</span>
      <h1>Three applications.<br/><span>One workshop.</span></h1>
      <div className="tp1-project-grid">
        {projects.map(project=><a key={project.slug} className={'tp1-project-card '+project.theme} href={base+project.slug+'/'}>
          <div className="tp1-project-top"><span>EXERCISE {project.number}</span><span aria-hidden="true">↗</span></div>
          <span className="tp1-project-symbol" aria-hidden="true">{project.symbol}</span>
          <h2>{project.name}</h2>
          <p>{project.subtitle}</p>
          <span className="tp1-project-action">Open application →</span>
        </a>)}
      </div>
    </div>
  </main>
}
export default function App() {
  const pathname = window.location.pathname
  const relative = pathname.startsWith(base) ? pathname.slice(base.length).replace(/\/+$/, '') : ''
  if (relative === 'student-space') return <div className="tp1-workshop"><StudentSpace decomposed /></div>
  if (relative === 'tasty-moments') return <div className="tp1-workshop"><TastyMoments /></div>
  if (relative === 'my-store') return <div className="tp1-workshop"><MiniStore /></div>
  return <Landing />
}
