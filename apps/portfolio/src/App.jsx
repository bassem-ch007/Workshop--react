import { useEffect, useRef, useState } from 'react'

const contact = {
  linkedin: 'https://www.linkedin.com/in/bassem-charfi-61994933a/',
  github: 'https://github.com/bassem-ch007',
  email: 'bassem.charfi007@gmail.com',
}

const projects = [
  { id:'01', name:'Three ways to begin', tag:'TP01', label:'Introduction to React', category:'React', detail:'A trio of standalone apps: Student Space, Tasty Moments and myStore.', skills:['JSX','Components','Bootstrap'], href:'/tp1/', motif:'intro', mark:'01' },
  { id:'02', name:'Matchday', tag:'TP02', label:'Components & props', category:'React', detail:'Football player profiles and match cards assembled from reusable components.', skills:['Props','Composition','Lists'], href:'/tp2/', motif:'football', mark:'02' },
  { id:'03', name:'Food App', tag:'TP03', label:'Interactive state', category:'React', detail:'A menu with categories, favorites, and an instantly switchable theme.', skills:['useState','Filtering'], href:'/tp3/', motif:'food', mark:'03' },
  { id:'04', name:'Wanderly', tag:'TP04', label:'React hooks', category:'React', detail:'A destination collection with filters and a form for adding new places.', skills:['Hooks','Forms'], href:'/tp4/', motif:'travel', mark:'04' },
  { id:'05', name:'Travel Explorer', tag:'TP05', label:'Client-side routing', category:'React', detail:'Explore detailed destination pages with React Router.', skills:['React Router','useParams'], href:'/tp5/', motif:'explorer', mark:'05' },
  { id:'06', name:'GameVault', tag:'TP06', label:'Global state management', category:'State & API', detail:'A personal game library with Redux-powered search and CRUD operations.', skills:['Redux Toolkit','CRUD'], href:'/tp6/', motif:'game', mark:'06' },
  { id:'07', name:'ContactBook', tag:'TP07', label:'Consuming an API', category:'State & API', detail:'A searchable directory populated from an external demonstration API.', skills:['Axios','REST API'], href:'/tp7/', motif:'contacts', mark:'07' },
  { id:'08', name:'Express Lab', tag:'TP08', label:'Server-side foundations', category:'Backend', detail:'HTTP endpoints, routes and server-rendered EJS templates.', skills:['Express','EJS','Node.js'], source:'https://github.com/bassem-ch007/Workshop--react/tree/main/apps/tp8', motif:'express', mark:'08' },
  { id:'09', name:'Northstar', tag:'MERN', label:'Full-stack application', category:'Full Stack', detail:'A complete dashboard for managing users and products, with an Express API and MongoDB persistence.', skills:['MongoDB','Express','React','Node.js'], source:'https://github.com/bassem-ch007/Workshop--react/tree/main/apps/mern', motif:'mern', mark:'09' },
  { id:'10', name:'Reels', tag:'SOCIAL', label:'Social interface', category:'React', detail:'A responsive, video-first interface focused on visual interaction.', skills:['React','Video UI'], href:'/social/', motif:'social', mark:'10' },
]

const categories = ['All work','React','State & API','Backend','Full Stack']

function Portrait() {
  const [failed,setFailed] = useState(false)
  return <div className="identity-photo">
    {failed
      ? <span aria-label="Bassem Charfi">BC</span>
      : <img src="https://github.com/bassem-ch007.png" onError={()=>setFailed(true)} alt="Bassem Charfi profile portrait"/>}
  </div>
}

function CodeWindow() {
  return <div className="terminal" aria-label="Developer profile code illustration">
    <div className="terminal-head"><div className="window-dots" aria-hidden="true"><i/><i/><i/></div><span>profile.ts</span><span className="terminal-mode">● ACTIVE</span></div>
    <div className="terminal-body">
      <div><span className="line-number">01</span><span className="syntax-purple">const</span> bassem = {'{'}</div>
      <div><span className="line-number">02</span>  role: <span className="syntax-lime">'software engineer'</span>,</div>
      <div><span className="line-number">03</span>  interests: [</div>
      <div><span className="line-number">04</span>    <span className="syntax-lime">'full stack'</span>,</div>
      <div><span className="line-number">05</span>    <span className="syntax-lime">'devops'</span>,</div>
      <div><span className="line-number">06</span>    <span className="syntax-lime">'AI systems'</span></div>
      <div><span className="line-number">07</span>  ],</div>
      <div><span className="line-number">08</span>  keepLearning: <span className="syntax-amber">true</span></div>
      <div><span className="line-number">09</span>{'}'}</div>
      <div className="terminal-cursor"><span className="line-number">10</span><span className="cursor-block">▋</span></div>
    </div>
  </div>
}

function ProjectArt({project}) {
  return <div className={'project-art art-'+project.motif} aria-hidden="true">
    <div className="art-outline"/>
    <span className="art-mark">{project.mark}</span>
    <div className="art-object"><span>{project.motif==='game'?'✦':project.motif==='social'?'▶':project.motif==='mern'?'⬡':project.motif==='food'?'◌':project.motif==='football'?'◉':project.motif==='contacts'?'✳':project.motif==='express'?'⌘':project.motif==='travel'?'✧':project.motif==='explorer'?'◎':'◆'}</span></div>
    <span className="art-caption">{project.label}</span>
  </div>
}

function ProjectCard({project,onLocal}) {
  const inner = <>
    <ProjectArt project={project}/>
    <div className="project-info">
      <div className="project-meta"><span>{project.tag} <span className="meta-separator">/</span> {project.label}</span><span className={project.href?'status-live':'status-local'}>{project.href?'LIVE':'LOCAL'}</span></div>
      <div className="project-heading"><h3>{project.name}</h3><span className="project-arrow" aria-hidden="true">↗</span></div>
      <p>{project.detail}</p>
      <div className="project-tags">{project.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
    </div>
  </>
  return project.href
    ? <a className={'work-card '+(project.tag==='MERN'?'work-featured':'')} href={project.href} aria-label={'Open '+project.name}>{inner}</a>
    : <button type="button" className={'work-card work-card-button '+(project.tag==='MERN'?'work-featured':'')} onClick={()=>onLocal(project)} aria-label={'View details for '+project.name}>{inner}</button>
}

function LocalProjectDialog({project,onClose}) {
  const closeRef=useRef(null)
  useEffect(()=>{
    if(!project)return
    const oldOverflow=document.body.style.overflow
    document.body.style.overflow='hidden'
    closeRef.current?.focus()
    const onKey=e=>{if(e.key==='Escape')onClose()}
    window.addEventListener('keydown',onKey)
    return ()=>{document.body.style.overflow=oldOverflow;window.removeEventListener('keydown',onKey)}
  },[project,onClose])
  if(!project)return null
  return <div className="dialog-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
    <section className="dialog-panel" role="dialog" aria-modal="true" aria-labelledby="portfolio-modal-title">
      <button ref={closeRef} type="button" className="dialog-dismiss" aria-label="Close project details" onClick={onClose}>×</button>
      <span className="kicker">{project.tag} / LOCAL PROJECT</span>
      <h2 id="portfolio-modal-title">{project.name}<span className="accent-period">.</span></h2>
      <p>{project.detail}</p>
      <p>This project runs locally with its backend services, so there is no public live demo.</p>
      <div className="dialog-tags">{project.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
      <a className="action-primary" href={project.source} target="_blank" rel="noreferrer">View project source <span aria-hidden="true">↗</span></a>
    </section>
  </div>
}

export default function App() {
  const [category,setCategory]=useState('All work')
  const [localProject,setLocalProject]=useState(null)
  const filtered=category==='All work'?projects:projects.filter(p=>p.category===category)
  const closeDialog=()=>setLocalProject(null)

  return <div className="portfolio">
    <header className="site-header">
      <div className="shell header-content">
        <a className="wordmark" href="#top" aria-label="Bassem Charfi — home"><span className="wordmark-icon">b<span>.</span></span><span>BASSEM CHARFI</span></a>
        <nav aria-label="Page navigation"><a href="#work">Work</a><a href="#approach">About</a></nav>
        <a className="header-contact" href={'mailto:'+contact.email}>Let's talk <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <main id="top">
      <section className="intro-section">
        <div className="shell">
          <div className="hero-index"><span><i className="signal-dot"/> SOFTWARE ENGINEERING / FIGL3</span><span>SELECTED WORK · 2026</span></div>
          <div className="intro-grid">
            <div className="intro-copy">
              <span className="kicker">HELLO, I'M BASSEM</span>
              <h1>Ideas into<br/><span className="headline-highlight">working</span><br/>systems<span className="accent-period">.</span></h1>
              <p className="intro-lead">Software engineering student building across interfaces, APIs, and infrastructure. I like the details that turn a good idea into something that actually works.</p>
              <div className="intro-actions">
                <a className="action-primary" href="#work">Explore the work <span aria-hidden="true">↘</span></a>
                <span className="intro-action-note">Scroll to explore <span aria-hidden="true">↓</span></span>
              </div>
            </div>
            <div className="intro-visual">
              <div className="portrait-label"><Portrait/><div><strong>Bassem Charfi</strong><span>Software Engineering · Tunisia</span></div></div>
              <CodeWindow/>
              <div className="visual-footnote"><span>01 / BUILD</span><span>02 / LEARN</span><span>03 / IMPROVE</span></div>
            </div>
          </div>
          <div className="hero-bottom"><span>FRONTEND <b>+</b> BACKEND <b>+</b> SYSTEMS</span><a href="#work">DISCOVER PROJECTS <span aria-hidden="true">↓</span></a></div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell">
          <div className="section-topline"><span className="kicker">01 / PROJECT INDEX</span><span>{String(projects.length).padStart(2,'0')} PROJECTS</span></div>
          <div className="section-heading"><h2>Selected <em>work.</em></h2><p>From the fundamentals of React to a complete MERN stack. Each project is an exercise in making concepts tangible.</p></div>
          <div className="work-toolbar">
            <div className="filter-tabs" aria-label="Filter projects">{categories.map(item=><button key={item} type="button" className={category===item?'active':''} aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div>
            <span className="results-count">{String(filtered.length).padStart(2,'0')} SHOWN</span>
          </div>
          <div className="work-grid">{filtered.map(project=><ProjectCard key={project.id} project={project} onLocal={setLocalProject}/>)}</div>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="shell">
          <div className="section-topline"><span className="kicker">02 / BEHIND THE WORK</span><span>THE APPROACH</span></div>
          <div className="approach-layout">
            <div><h2>Curious by nature.<br/><em>Practical by design.</em></h2></div>
            <div className="approach-copy"><p>I study software engineering and information systems. The part I enjoy most is connecting the layers: a useful interface, a dependable API, and the systems that keep everything running.</p><p>These workshop projects trace that learning path—from React components and state to routing, API integration, Express and MongoDB.</p></div>
          </div>
          <div className="capability-grid">
            <div><span>01 — INTERFACES</span><strong>React · JavaScript · CSS</strong><p>Intuitive experiences built from reusable components.</p></div>
            <div><span>02 — APPLICATIONS</span><strong>Node.js · Express · MongoDB</strong><p>Backends, data, and the decisions connecting them.</p></div>
            <div><span>03 — ENGINEERING</span><strong>Docker · Linux · DevOps</strong><p>Understanding the environment beyond the code.</p></div>
          </div>
        </div>
      </section>

      <section className="closing-section" id="contact">
        <div className="shell closing-inner">
          <span className="kicker">03 / NEXT CONVERSATION</span>
          <h2>Have an idea?<br/><em>Let's build it.</em></h2>
          <p>Always happy to connect about software engineering, infrastructure and interesting technical problems.</p>
          <a className="closing-email" href={'mailto:'+contact.email}>{contact.email} <span aria-hidden="true">↗</span></a>
          <div className="connect-row">
            <span>FIND ME ELSEWHERE</span>
            <div><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><div className="shell"><a className="wordmark" href="#top">b<span>.</span></a><span>© 2026 Bassem Charfi</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    <LocalProjectDialog project={localProject} onClose={closeDialog}/>
  </div>
}
