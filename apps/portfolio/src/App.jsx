import {useState} from 'react'

const linkedin='https://www.linkedin.com/in/bassem-charfi-61994933a/'
const github='https://github.com/bassem-ch007'
const email='bassem.charfi007@gmail.com'
const projects=[
  {id:'01',category:'React',name:'TP1 · Introduction to React',tag:'TP01',link:'/tp1/',summary:'Three independent applications: Student Space, Tasty Moments, and myStore.',stack:['JSX','Components','React-Bootstrap'],tone:'warm',glyph:'✳',status:'Live'},
  {id:'02',category:'React',name:'FIFA Matchday',tag:'TP02',link:'/tp2/',summary:'Player profiles and football match cards composed using props and reusable components.',stack:['Props','Components','Lists'],tone:'green',glyph:'◉',status:'Live'},
  {id:'03',category:'React',name:'Food App',tag:'TP03',link:'/tp3/',summary:'An interactive food collection with category filtering, favorites, and theme switching.',stack:['useState','Filtering','UI'],tone:'orange',glyph:'♨',status:'Live'},
  {id:'04',category:'React',name:'Wanderly Destinations',tag:'TP04',link:'/tp4/',summary:'Discover destinations, filter by rating, and add new destinations using hooks and forms.',stack:['Hooks','Forms','React-Bootstrap'],tone:'aqua',glyph:'✧',status:'Live'},
  {id:'05',category:'React',name:'Wanderly Explorer',tag:'TP05',link:'/tp5/',summary:'A multi-page travel application with routes and destination details.',stack:['React Router','Navigation','useParams'],tone:'blue',glyph:'✺',status:'Live'},
  {id:'06',category:'State',name:'GameVault',tag:'TP06',link:'/tp6/',summary:'A personal game collection featuring create, edit, search, and delete workflows.',stack:['Redux Toolkit','CRUD','State'],tone:'violet',glyph:'◆',status:'Live'},
  {id:'07',category:'API',name:'ContactBook',tag:'TP07',link:'/tp7/',summary:'Searchable contact cards populated from a public demonstration API.',stack:['Axios','API','useEffect'],tone:'teal',glyph:'♧',status:'Live'},
  {id:'08',category:'Backend',name:'Express Lab',tag:'TP08',source:'https://github.com/bassem-ch007/Workshop--react/tree/main/apps/tp8',summary:'Server-side routes and template rendering, designed to run locally.',stack:['Node.js','Express','EJS'],tone:'navy',glyph:'⌘',status:'Local'},
  {id:'09',category:'Full Stack',name:'Northstar · MERN',tag:'MERN',source:'https://github.com/bassem-ch007/Workshop--react/tree/main/apps/mern',summary:'A full-stack users and products dashboard with MongoDB persistence and a REST backend.',stack:['MongoDB','Express','React','Node.js'],tone:'steel',glyph:'✦',status:'Local'},
  {id:'10',category:'React',name:'Instagram Reels',tag:'SOCIAL',summary:'A responsive, video-focused social interface.',stack:['React','Video','CSS'],tone:'pink',glyph:'▣',status:'Live',link:'/social/'}
]
const filters=['All','React','State','API','Backend','Full Stack']

function ProjectCard({project,onLocal}) {
  const content=<>
    <div className={'project-visual '+project.tone}><span className="visual-glyph" aria-hidden="true">{project.glyph}</span><span className="visual-label">{project.tag} / WORKSHOP</span></div>
    <div className="project-content">
      <div className="project-top"><span>{project.category.toUpperCase()}</span><span>{project.status==='Local'?'LOCAL PROJECT':project.id+' / 10'}</span></div>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <div className="stack">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
      <span className="project-card-action">{project.link ? 'Explore project ↗' : 'View project details ↗'}</span>
    </div>
  </>
  return project.link
    ? <a className="project-card project-card-clickable" href={project.link} aria-label={'Open '+project.name}>{content}</a>
    : <button type="button" className="project-card project-card-clickable project-card-button" onClick={()=>onLocal(project)} aria-label={'View details for '+project.name}>{content}</button>
}

function CodePanel() {
  return <div className="code-panel" aria-label="Software developer profile code illustration">
    <div className="code-panel-top"><span className="code-panel-dots" aria-hidden="true"><i/><i/><i/></span><span>developer.js</span><span className="code-panel-language">JavaScript</span></div>
    <div className="code-panel-body">
      <div><span className="code-keyword">const</span> developer = {'{'}</div>
      <div className="code-indent">name: <span className="code-value">'Bassem Charfi'</span>,</div>
      <div className="code-indent">role: <span className="code-value">'Software Engineer'</span>,</div>
      <div className="code-indent">focus: [<span className="code-value">'Full Stack'</span>, <span className="code-value">'DevOps'</span>],</div>
      <div className="code-indent">stack: [<span className="code-value">'React'</span>, <span className="code-value">'Node.js'</span>],</div>
      <div className="code-indent">curiosity: <span className="code-number">true</span></div>
      <div>{'}'};</div>
      <div className="code-comment">// learn · build · improve</div>
    </div>
  </div>
}

function LocalProjectModal({project,onClose}) {
  if(!project) return null
  return <div className="portfolio-modal-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}>
    <section role="dialog" aria-modal="true" aria-labelledby="portfolio-modal-title" className="portfolio-modal">
      <button className="portfolio-modal-close" aria-label="Close project details" type="button" onClick={onClose}>×</button>
      <span className="eyebrow">{project.tag} · LOCAL PROJECT</span>
      <h2 id="portfolio-modal-title">{project.name}</h2>
      <p>{project.summary}</p>
      <p>This project uses a local backend and is not deployed as a public web application.</p>
      <div className="stack">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
      <div className="portfolio-modal-actions">
        <a href={project.source} target="_blank" rel="noreferrer" className="primary">View project source ↗</a>
        <button type="button" onClick={onClose} className="secondary">Close</button>
      </div>
    </section>
  </div>
}

function ProfilePortrait() {
  const [failed,setFailed]=useState(false)
  return <div className="portrait-wrapper">
    <div className="portrait-glow" aria-hidden="true"/>
    <div className="portrait-frame">
      {failed ? <div className="portrait-fallback" aria-label="Bassem Charfi">BC</div> :
      <img src="https://github.com/bassem-ch007.png" alt="Bassem Charfi profile avatar" onError={()=>setFailed(true)}/>}
    </div>
    <div className="portrait-caption"><span className="caption-dot" aria-hidden="true"/> Bassem Charfi <span>· Software Engineering</span></div>
  </div>
}

export default function App() {
  const [filter,setFilter]=useState('All')
  const [localProject,setLocalProject]=useState(null)
  const shown=filter==='All'?projects:projects.filter(p=>p.category===filter)
  return <div className="portfolio">
    <header className="nav">
      <div className="container">
        <a className="mark" href="#top" aria-label="Back to top">bassem<span>.</span></a>
        <nav aria-label="Portfolio sections">
          <a href="#about">About</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </header>
    <main id="top">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" aria-hidden="true"/> SOFTWARE ENGINEERING · FIGL3</div>
            <h1>Hi, I'm Bassem.<br/>I build <em>practical software.</em></h1>
            <p>Welcome to my portfolio. I'm a software engineering student interested in full-stack development, DevOps, and building reliable systems. Here's a selection of the applications I've built while learning and experimenting.</p>
            <div className="hero-buttons">
              <a className="primary" href="#projects">Explore projects ↘</a>
              <a className="secondary" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
            </div>
            <div className="hero-socials" aria-label="Contact links">
              <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={'mailto:'+email}>Email ↗</a>
            </div>
          </div>
          <div className="hero-aside"><ProfilePortrait/><CodePanel/></div>
        </div>
      </section>
      <section id="about" className="about-section">
        <div className="container about-grid">
          <div><span className="eyebrow">01 / ABOUT ME</span><h2>Curiosity meets<br/><em>execution.</em></h2></div>
          <div><p>I'm Bassem Charfi, studying software engineering and information systems. I enjoy understanding how applications work from frontend interfaces to the services and infrastructure behind them.</p>
            <p>This portfolio brings together my React workshop applications, an Express backend exercise, and a MERN project. It reflects practical work with components, state, routing, APIs, and full-stack development.</p>
          </div>
        </div>
      </section>
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="projects-header">
            <div><span className="eyebrow">02 / SELECTED WORK</span><h2>Projects worth<br/><em>exploring.</em></h2><p>React workshops and full-stack applications.</p></div>
            <span className="count">{shown.length} PROJECTS</span>
          </div>
          <div className="filters" aria-label="Filter projects">{filters.map(item=><button type="button" key={item} onClick={()=>setFilter(item)} aria-pressed={item===filter} className={item===filter?'selected':''}>{item}</button>)}</div>
          <div className="project-grid">{shown.map(project=><ProjectCard key={project.id} project={project} onLocal={setLocalProject}/>)}</div>
        </div>
      </section>
      <section id="skills" className="skills-section">
        <div className="container skills-grid">
          <div><span className="eyebrow">03 / TECHNICAL TOOLKIT</span><h2>The tools behind<br/><em>the work.</em></h2><p>Working across interfaces, APIs, data, and deployment.</p></div>
          <div className="skills-list">
            {[
              ['Frontend','React · JavaScript · React Router · Bootstrap · CSS'],
              ['State & Data','Redux Toolkit · Axios · REST APIs'],
              ['Backend','Node.js · Express · EJS · MongoDB · Mongoose'],
              ['Engineering','Git · GitHub Actions · Docker · Linux · DevOps']
            ].map(([name,items])=><div key={name}><strong>{name}</strong><span>{items}</span></div>)}
          </div>
        </div>
      </section>
      <section id="contact" className="contact-section">
        <div className="container">
          <span className="eyebrow">04 / GET IN TOUCH</span>
          <h2>Let's connect and<br/><em>build something.</em></h2>
          <p>I'm always interested in exchanging ideas about software, infrastructure, and new technologies.</p>
          <div className="contact-actions">
            <a className="primary" href={'mailto:'+email}>Send an email ↗</a>
            <a className="secondary" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="secondary" href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <a className="contact-email" href={'mailto:'+email}>{email}</a>
        </div>
      </section>
    </main>
    <footer>
      <div className="container"><a className="mark" href="#top">bassem<span>.</span></a><span>© 2026 Bassem Charfi · Built with React</span><a href="#top">Back to top ↑</a></div>
    </footer>
    <LocalProjectModal project={localProject} onClose={()=>setLocalProject(null)}/>
  </div>
}
