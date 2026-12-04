import { useState } from 'react'

const projects = [
  {id:'01', tag:'TP01', name:'TP1 — Three Applications', stack:'React · Components · Bootstrap', tone:'warm', glyph:'✳'},
  {id:'02', tag:'TP02', name:'FIFA Matchday', stack:'React · Props', tone:'green', glyph:'◉'},
  {id:'03', tag:'TP03', name:'Food App', stack:'React · State', tone:'orange', glyph:'♨'},
  {id:'04', tag:'TP04', name:'Wanderly Destinations', stack:'React · Hooks', tone:'aqua', glyph:'✧'},
  {id:'05', tag:'TP05', name:'Wanderly Explorer', stack:'React Router', tone:'blue', glyph:'✺'},
  {id:'06', tag:'TP06', name:'GameVault', stack:'Redux Toolkit', tone:'violet', glyph:'◆'},
  {id:'07', tag:'TP07', name:'ContactBook', stack:'Axios · API', tone:'teal', glyph:'♧'},
  {id:'08', tag:'TP08', name:'Express Lab', stack:'Node.js · EJS', tone:'navy', glyph:'⌘'},
  {id:'09', tag:'MERN', name:'Northstar Dashboard', stack:'MongoDB · Express · React', tone:'steel', glyph:'✦'},
  {id:'10', tag:'EXTRA', name:'Instagram Reels', stack:'React · Video', tone:'pink', glyph:'▣', link:'/social/'}
]
export default function App() {
  const [filter,setFilter]=useState('All')
  const choices=['All','TP01','TP02','TP03','TP04','TP05','TP06','TP07','TP08','MERN','EXTRA']
  const shown=filter==='All'?projects:projects.filter(p=>p.tag===filter)
  return <div className="portfolio">
    <header className="nav"><div className="container"><span className="mark">React<span>.</span></span><span>FIGL3</span></div></header>
    <main id="top">
      <section className="projects-section">
        <div className="container">
          <div className="projects-header"><div><span className="eyebrow">WORKSHOP</span><h2>Projects</h2></div><span className="count">{shown.length} PROJECTS</span></div>
          <div className="filters" aria-label="Filter projects">{choices.map(f=><button type="button" key={f} onClick={()=>setFilter(f)} aria-pressed={f===filter} className={f===filter?'selected':''}>{f}</button>)}</div>
          <div className="project-grid">{shown.map(project=><article key={project.id} className="project-card">
            <div className={'project-visual '+project.tone}><span className="visual-glyph" aria-hidden="true">{project.glyph}</span><span className="visual-label">{project.tag}</span></div>
            <div className="project-content"><div className="project-top"><span>{project.tag}</span></div><h3>{project.name}</h3><div className="stack"><span>{project.stack}</span></div>{project.link && <a className="project-link" href={project.link}>Open Instagram Reels <span aria-hidden="true">↗</span></a>}</div>
          </article>)}</div>
        </div>
      </section>
    </main>
  </div>
}
