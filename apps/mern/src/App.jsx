import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { trees, techniques } from './store.js'

const guides = {
  trees: {
    title: 'Meet the olive trees',
    subtitle: 'Each variety has its own home, harvest and special story.',
    singular: 'olive variety',
    icon: '🫒',
    fields: [
      ['name', 'Variety name'],
      ['origin', 'Origin'],
      ['use', 'Main use', 'select', ['Olive oil', 'Table olives', 'Both']],
      ['harvestSeason', 'Harvest season'],
      ['description', 'About this tree', 'textarea'],
      ['careTips', 'Care tips', 'textarea'],
      ['image', 'Image URL (optional)']
    ],
    initial: { name: '', origin: '', use: 'Olive oil', harvestSeason: '', description: '', careTips: '', image: '' }
  },
  techniques: {
    title: 'The gardener’s notebook',
    subtitle: 'Learn the gentle art of pruning and grafting, one step at a time.',
    singular: 'technique',
    icon: '✂️',
    fields: [
      ['title', 'Technique name'],
      ['type', 'Technique type', 'select', ['Pruning', 'Grafting']],
      ['bestSeason', 'Best season'],
      ['difficulty', 'Difficulty', 'select', ['Beginner', 'Intermediate', 'Advanced']],
      ['tools', 'Tools needed'],
      ['steps', 'Steps (write in order)', 'textarea'],
      ['benefits', 'Why it helps', 'textarea'],
      ['image', 'Image URL (optional)']
    ],
    initial: { title: '', type: 'Pruning', bestSeason: '', difficulty: 'Beginner', tools: '', steps: '', benefits: '', image: '' }
  }
}

// Sample data exists only in demo mode. Connected mode always reads MongoDB.
const sample = {
  trees: [
    { _id: 'sample-tree-1', name: 'Chemlali', origin: 'Tunisia', use: 'Olive oil', harvestSeason: 'Autumn to winter', description: 'A widely grown Tunisian olive variety, appreciated for oil production.', careTips: 'Provide sunlight, manage water carefully and prune according to the tree’s growth.' },
    { _id: 'sample-tree-2', name: 'Chetoui', origin: 'Northern Tunisia', use: 'Olive oil', harvestSeason: 'Autumn to winter', description: 'A variety grown in northern Tunisia, known for its distinctive olive oil.', careTips: 'Observe the canopy and keep the tree healthy with appropriate seasonal care.' },
    { _id: 'sample-tree-3', name: 'Arbequina', origin: 'Spain', use: 'Olive oil', harvestSeason: 'Autumn', description: 'A compact variety cultivated in many olive-growing regions.', careTips: 'Provide good drainage and use careful pruning to shape young trees.' }
  ],
  techniques: [
    { _id: 'sample-tech-1', title: 'Formative pruning', type: 'Pruning', bestSeason: 'During suitable dormant periods', difficulty: 'Beginner', tools: 'Clean pruning shears', steps: '1. Observe the young tree.\n2. Choose a balanced framework.\n3. Remove only unnecessary shoots.', benefits: 'Helps establish a strong, open structure.' },
    { _id: 'sample-tech-2', title: 'Cleft grafting', type: 'Grafting', bestSeason: 'When the rootstock is active, according to local conditions', difficulty: 'Advanced', tools: 'Clean grafting knife and grafting tape', steps: '1. Select compatible, healthy plant material.\n2. Prepare the cut with care.\n3. Align the cambium and secure the graft.', benefits: 'Can join a chosen olive variety to a suitable rootstock.' }
  ]
}

function Picture({ item, kind }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [item.image])
  return <div className={'picture ' + (kind === 'trees' ? 'picture-tree' : 'picture-tool')}>
    {item.image && !failed
      ? <img src={item.image} alt={item.name || item.title} onError={() => setFailed(true)} />
      : <span aria-hidden="true">{kind === 'trees' ? '🌳' : item.type === 'Grafting' ? '🌱' : '✂️'}</span>}
    <span className="picture-sun" aria-hidden="true">☀</span>
  </div>
}

function FormField({ field, value, onChange }) {
  const [name, label, type, options] = field
  return <label className="field">
    <span>{label}</span>
    {type === 'select'
      ? <select value={value ?? ''} onChange={event => onChange(name, event.target.value)}>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
      : type === 'textarea'
        ? <textarea rows="3" value={value ?? ''} onChange={event => onChange(name, event.target.value)} required />
        : <input value={value ?? ''} onChange={event => onChange(name, event.target.value)} type={name === 'image' ? 'url' : 'text'} required={name !== 'image'} />}
  </label>
}

function CollectionPage({ kind, demo, demoData, onDemoSave, onDemoDelete }) {
  const dispatch = useDispatch()
  const state = useSelector(store => store[kind])
  const service = kind === 'trees' ? trees : techniques
  const guide = guides[kind]
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(guide.initial)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const items = demo ? demoData : state.items

  useEffect(() => {
    if (!demo) dispatch(service.load())
  }, [demo, dispatch, service])

  function openForm(item) {
    setEditing(item || {})
    setForm(item ? { ...item } : { ...guide.initial })
    setError('')
  }

  async function save(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const values = { ...form }
    delete values._id
    delete values.createdAt
    delete values.updatedAt
    delete values.__v
    try {
      if (demo) onDemoSave(kind, editing?._id, values)
      else await dispatch(editing?._id
        ? service.edit({ id: editing._id, values })
        : service.add(values)).unwrap()
      setEditing(null)
    } catch (err) {
      setError(err?.message || 'Could not save. Please check the form.')
    } finally {
      setBusy(false)
    }
  }

  async function remove(item) {
    const name = item.name || item.title
    if (!window.confirm('Delete ' + name + '?')) return
    setError('')
    try {
      if (demo) onDemoDelete(kind, item._id)
      else await dispatch(service.remove(item._id)).unwrap()
    } catch (err) {
      setError(err?.message || 'Could not delete.')
    }
  }

  const visible = items.filter(item => {
    const label = (item.name || item.title || '').toLowerCase()
    return label.includes(search.toLowerCase()) && (kind === 'trees' || filter === 'All' || item.type === filter)
  })

  return <section className="page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">CHAPTER {kind === 'trees' ? 'ONE' : 'TWO'} · FIELD NOTES</span>
        <h1>{guide.title}<span className="leaf-dot">.</span></h1>
        <p>{guide.subtitle}</p>
      </div>
      <button className="primary" onClick={() => openForm(null)}>+ Add {guide.singular}</button>
    </div>

    <div className="toolbar">
      <input aria-label="Search entries" placeholder={'Search ' + kind + '…'} value={search} onChange={event => setSearch(event.target.value)} />
      {kind === 'techniques' && <div className="filters" aria-label="Filter techniques">
        {['All', 'Pruning', 'Grafting'].map(type =>
          <button key={type} className={filter === type ? 'selected' : ''} onClick={() => setFilter(type)}>{type}</button>)}
      </div>}
    </div>

    {!demo && state.status === 'loading' && <p className="notice">Opening the notebook…</p>}
    {!demo && state.status === 'failed' && <div className="notice error">Cannot reach the MERN API. Check MongoDB, Express and VITE_API_URL. <button onClick={() => dispatch(service.load())}>Retry</button></div>}
    {error && editing === null && <p className="notice error" role="alert">{error}</p>}

    <div className="storybook-grid">
      {visible.map(item => <article key={item._id} className="story-card">
        <Picture item={item} kind={kind} />
        <div className="story-content">
          <span className="card-tag">{kind === 'trees' ? item.use : item.type + ' · ' + item.difficulty}</span>
          <h2>{item.name || item.title}</h2>
          <p className="card-sub">{kind === 'trees' ? '📍 ' + item.origin : '🗓 ' + item.bestSeason}</p>
          <p>{kind === 'trees' ? item.description : item.benefits}</p>
          <details>
            <summary>Read the field notes</summary>
            {kind === 'trees' ? <div className="details-copy"><strong>Harvest:</strong> {item.harvestSeason}<br/><strong>Care:</strong> {item.careTips}</div>
              : <div className="details-copy"><strong>Tools:</strong> {item.tools}<br/><strong>Steps:</strong><p className="steps">{item.steps}</p></div>}
          </details>
          <div className="card-actions">
            <button onClick={() => openForm(item)}>Edit</button>
            <button className="delete" onClick={() => remove(item)}>Delete</button>
          </div>
        </div>
      </article>)}
    </div>
    {visible.length === 0 && state.status !== 'loading' && <p className="empty">No entries on this page yet. Add the first one! 🌿</p>}

    {editing !== null && <div className="overlay" onMouseDown={event => {
      if (event.target === event.currentTarget) setEditing(null)
    }}>
      <div className="editor" role="dialog" aria-modal="true" aria-labelledby="form-heading">
        <div className="editor-heading">
          <h2 id="form-heading">{editing._id ? 'Edit' : 'Add'} {guide.singular}</h2>
          <button aria-label="Close" onClick={() => setEditing(null)}>×</button>
        </div>
        <form onSubmit={save}>
          {guide.fields.map(field => <FormField key={field[0]} field={field} value={form[field[0]]} onChange={(name, value) => setForm(prev => ({ ...prev, [name]: value }))} />)}
          {error && <p className="notice error" role="alert">{error}</p>}
          <div className="form-actions">
            <button type="button" onClick={() => setEditing(null)}>Cancel</button>
            <button className="primary" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save to the book'}</button>
          </div>
        </form>
      </div>
    </div>}
  </section>
}

function Home({ demo, data, counts }) {
  return <section className="home">
    <div className="hero">
      <div className="hero-copy">
        <span className="eyebrow">A LITTLE FIELD GUIDE · MERN WORKSHOP</span>
        <h1>Once upon<br/>an <em>olive tree…</em></h1>
        <p>Travel through an illustrated garden. Discover olive varieties, learn how to prune branches and explore the art of grafting.</p>
        <div className="hero-links">
          <Link className="primary" to="/trees">Explore the trees →</Link>
          <Link className="secondary-button" to="/techniques">Gardener’s notebook</Link>
        </div>
      </div>
      <div className="hero-art" role="img" aria-label="Cartoon olive tree on a sunny hill">
        <span className="art-sun">☀️</span><span className="art-cloud">☁️</span>
        <span className="art-tree">🌳</span><span className="art-olive">🫒</span>
        <span className="art-ground">🌼 🌿 🌼</span>
      </div>
    </div>
    <div className="chapter-intro">
      <span className="eyebrow">OPEN THE BOOK</span>
      <h2>Two chapters to explore</h2>
      <p>Every story starts with curiosity and a little bit of sunshine.</p>
    </div>
    <div className="chapter-grid">
      <Link to="/trees" className="chapter-card"><span>🌳</span><small>CHAPTER 01</small><h3>Olive varieties</h3><p>Get to know the trees, their origins, their harvests and the care they need.</p><strong>Meet the trees →</strong></Link>
      <Link to="/techniques" className="chapter-card"><span>✂️</span><small>CHAPTER 02</small><h3>Pruning & grafting</h3><p>A notebook of simple explanations, tools and step-by-step techniques.</p><strong>Read the notebook →</strong></Link>
    </div>
    <p className="book-count">{demo ? data.trees.length : counts.trees} tree varieties · {demo ? data.techniques.length : counts.techniques} techniques in the book</p>
  </section>
}

function About() {
  return <section className="about page">
    <span className="eyebrow">THE FINAL PAGE</span>
    <h1>About this little book 🌿</h1>
    <p>The Little Olive Book is an educational collection about olive varieties and two important orchard skills: pruning and grafting. Its playful illustrations are inspired by children’s storybooks, while the information is written for curious growers and students.</p>
    <div className="about-notes">
      <article><span>🫒</span><h2>Olive varieties</h2><p>Each variety has its own characteristics and growing needs.</p></article>
      <article><span>✂️</span><h2>Pruning</h2><p>Removing selected branches can help shape and maintain a healthy tree.</p></article>
      <article><span>🌱</span><h2>Grafting</h2><p>A method of joining compatible plant parts so they grow together.</p></article>
    </div>
    <p>Techniques depend on tree age, climate and local agricultural practice. This book is an introduction, not a substitute for guidance from a local grower or agronomist.</p>
    <p className="technical-note">Built with React, React Router, Redux Toolkit, Axios, Express, Mongoose and MongoDB.</p>
    <Link className="primary" to="/">Back to the garden →</Link>
  </section>
}

export default function App() {
  const [demo, setDemo] = useState(!import.meta.env.VITE_API_URL)
  const [demoData, setDemoData] = useState(sample)
  const dispatch = useDispatch()
  useEffect(() => {
    if (!demo) {
      dispatch(trees.load())
      dispatch(techniques.load())
    }
  }, [demo, dispatch])
  const counts = useSelector(state => ({
    trees: state.trees.items.length,
    techniques: state.techniques.items.length
  }))

  function demoSave(kind, id, values) {
    setDemoData(prev => ({
      ...prev,
      [kind]: id
        ? prev[kind].map(item => item._id === id ? { ...item, ...values } : item)
        : [{ ...values, _id: crypto.randomUUID() }, ...prev[kind]]
    }))
  }

  function demoDelete(kind, id) {
    setDemoData(prev => ({ ...prev, [kind]: prev[kind].filter(item => item._id !== id) }))
  }

  return <div className="olive-app">
    <header className="topbar"><div className="inner nav-inner">
      <Link className="logo" to="/">🌿 Little Olive Book</Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/trees">Olive trees</NavLink>
        <NavLink to="/techniques">Techniques</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <span className="mode">{demo ? 'Demo book' : 'Connected to MongoDB'}</span>
    </div></header>
    <main className="inner">
      <Routes>
        <Route path="/" element={<Home demo={demo} data={demoData} counts={counts} />} />
        <Route path="/trees" element={<CollectionPage kind="trees" demo={demo} demoData={demoData.trees} onDemoSave={demoSave} onDemoDelete={demoDelete} />} />
        <Route path="/techniques" element={<CollectionPage kind="techniques" demo={demo} demoData={demoData.techniques} onDemoSave={demoSave} onDemoDelete={demoDelete} />} />
        <Route path="/about" element={<About />} />
      </Routes>
      {import.meta.env.VITE_API_URL && <div className="mode-switch">
        <button onClick={() => setDemo(value => !value)}>{demo ? 'Use MongoDB backend' : 'Try sample book'}</button>
        <small>{demo ? 'Sample edits disappear after refresh.' : 'Changes are saved to MongoDB.'}</small>
      </div>}
    </main>
    <footer><div className="inner footer-inner"><strong>🌿 The Little Olive Book</strong><span>Made with curiosity, sunshine and MERN.</span></div></footer>
  </div>
}
