import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { trees, techniques } from './store.js'

const library = {
  trees: {
    heading: 'Explore olive varieties',
    intro: 'From the hills of Tunisia to the groves of Greece and Italy, every olive tree has a story.',
    singular: 'olive variety',
    fields: [
      ['name', 'Variety name'],
      ['origin', 'Place of origin'],
      ['use', 'Main use', 'select', ['Olive oil', 'Table olives', 'Both']],
      ['harvestSeason', 'Harvest season'],
      ['description', 'Variety story', 'textarea'],
      ['careTips', 'Growing and care notes', 'textarea'],
      ['image', 'Tree photo (URL, Base64 or file)', 'url'],
      ['fruitImage', 'Olive fruit photo (URL, Base64 or file)', 'url'],
      ['imageSource', 'Tree photo credit URL', 'url'],
      ['fruitImageSource', 'Fruit photo credit URL', 'url']
    ],
    initial: { name: '', origin: '', use: 'Olive oil', harvestSeason: '', description: '', careTips: '', image: '', fruitImage: '', imageSource: '', fruitImageSource: '' }
  },
  techniques: {
    heading: 'Practical orchard guides',
    intro: 'Small, thoughtful actions help olive trees grow strong. Follow each guide at your own pace.',
    singular: 'guide',
    fields: [
      ['title', 'Guide title'],
      ['type', 'Category', 'select', ['Pruning', 'Grafting']],
      ['bestSeason', 'Best season'],
      ['difficulty', 'Difficulty', 'select', ['Beginner', 'Intermediate', 'Advanced']],
      ['tools', 'Tools needed'],
      ['steps', 'Story and steps — one step per line', 'textarea'],
      ['benefits', 'What this technique achieves', 'textarea'],
      ['image', 'Guide photo (URL, Base64 or file)', 'url'],
      ['imageSource', 'Photo credit URL', 'url']
    ],
    initial: { title: '', type: 'Pruning', bestSeason: '', difficulty: 'Beginner', tools: '', steps: '', benefits: '', image: '', imageSource: '' }
  }
}

const getService = kind => kind === 'trees' ? trees : techniques
const getTitle = item => item.name || item.title
const normalizeSteps = text => (text || '')
  .replace(/\\n/g, '\n')
  .split(/\r?\n/)
  .map(step => step.trim().replace(/^\d+[.)]\s*/, ''))
  .filter(Boolean)

function Photo({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  return <div className={'photo ' + className}>
    {src && !failed
      ? <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      : <div className="photo-fallback" role="img" aria-label={alt}>🌿</div>}
  </div>
}

function Credit({ href }) {
  return /^https?:\/\//i.test(href || '') ? <a className="photo-credit" href={href} target="_blank" rel="noreferrer">Photo details & credits ↗</a> : null
}

// Keep uploaded pictures in the existing MongoDB image string fields.
// Reduce oversized photos before converting them into data URLs so a regular
// phone/camera image does not hit MongoDB's 16 MB document limit.
function imageFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file.'))
      return
    }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Unable to read the selected photo.'))
    reader.onload = () => {
      const image = new Image()
      image.onerror = () => reject(new Error('Unable to decode the selected photo.'))
      image.onload = () => {
        const scale = Math.min(1, 1600 / Math.max(image.width, image.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(image.width * scale))
        canvas.height = Math.max(1, Math.round(image.height * scale))
        const context = canvas.getContext('2d')
        if (!context) return reject(new Error('Image processing is unavailable in this browser.'))
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }
      image.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

function Editor({ kind, item, onClose }) {
  const dispatch = useDispatch()
  const cfg = library[kind]
  const service = getService(kind)
  const [form, setForm] = useState(item ? { ...item } : { ...cfg.initial })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function selectPhoto(event, name) {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    try {
      const dataUrl = await imageFileToDataUrl(file)
      setForm(previous => ({ ...previous, [name]: dataUrl }))
    } catch (err) {
      setError(err.message || 'Unable to process this photo.')
    } finally {
      event.target.value = ''
    }
  }

  async function submit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    const values = Object.fromEntries(cfg.fields.map(([key]) => [key, form[key] ?? '']))
    try {
      await dispatch(item?._id ? service.edit({ id: item._id, values }) : service.add(values)).unwrap()
      onClose()
    } catch (err) {
      setError(typeof err === 'string' ? err : err?.message || 'Unable to save this entry.')
    } finally {
      setSaving(false)
    }
  }

  return <div className="overlay" onMouseDown={event => {
    if (event.target === event.currentTarget) onClose()
  }}>
    <div className="editor" role="dialog" aria-modal="true" aria-labelledby="editor-title">
      <div className="editor-heading">
        <h2 id="editor-title">{item ? 'Edit' : 'Add'} {cfg.singular}</h2>
        <button type="button" aria-label="Close editor" onClick={onClose}>×</button>
      </div>
      <form onSubmit={submit}>
        {cfg.fields.map(([name, label, type, options]) => <label className="field" key={name}>
          <span>{label}</span>
          {type === 'select'
            ? <select value={form[name] ?? ''} onChange={event => setForm(prev => ({ ...prev, [name]: event.target.value }))}>
              {options.map(option => <option key={option} value={option}>{option}</option>)}
            </select>
            : type === 'textarea'
              ? <textarea rows="4" required value={form[name] ?? ''} onChange={event => setForm(prev => ({ ...prev, [name]: event.target.value }))} />
              : name === 'image' || name === 'fruitImage'
                ? <>
                  <input type="text" placeholder="Paste a photo URL or Base64 image data" value={form[name] ?? ''} onChange={event => setForm(prev => ({ ...prev, [name]: event.target.value }))} />
                  <input type="file" accept="image/*" aria-label={'Upload ' + label} onChange={event => selectPhoto(event, name)} />
                </>
                : <input type="text" required={type !== 'url'} value={form[name] ?? ''} onChange={event => setForm(prev => ({ ...prev, [name]: event.target.value }))} />}
        </label>)}
        {error && <p role="alert" className="notice error">{error}</p>}
        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      </form>
    </div>
  </div>
}

function CollectionPage({ kind, category }) {
  const dispatch = useDispatch()
  const { items, status } = useSelector(state => state[kind])
  const service = getService(kind)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')
  // Different record types must never leak across collection pages.
  // Trees have a name; technique guides have a title and an explicit category.
  const filtered = items.filter(item => {
    if (kind === 'trees' && (typeof item.name !== 'string' || !item.name.trim())) return false
    if (kind === 'techniques' && (
      typeof item.title !== 'string' ||
      !item.title.trim() ||
      !['Pruning', 'Grafting'].includes(item.type)
    )) return false
    return (!category || item.type === category) &&
      getTitle(item).toLowerCase().includes(search.trim().toLowerCase())
  })
  const title = category === 'Pruning' ? 'Pruning the olive tree' : category === 'Grafting' ? 'The art of grafting' : library[kind].heading

  useEffect(() => { dispatch(service.load()) }, [dispatch, service])

  async function remove(item) {
    if (!window.confirm('Delete ' + getTitle(item) + '?')) return
    setError('')
    try {
      await dispatch(service.remove(item._id)).unwrap()
    } catch (err) {
      setError(err?.message || 'Could not delete this entry.')
    }
  }

  return <section className="page">
    <div className="page-heading">
      <div>
        <span className="eyebrow">{kind === 'trees' ? 'THE OLIVE ATLAS' : category === 'Pruning' ? 'CARE FOR THE BRANCHES' : 'GROW SOMETHING NEW'}</span>
        <h1>{title}<span className="leaf-dot">.</span></h1>
        <p>{category === 'Pruning' ? 'Shape, renew and care for your trees with confidence.' : category === 'Grafting' ? 'Discover how a new variety can join an established tree.' : library[kind].intro}</p>
      </div>
      <button className="primary" onClick={() => setEditing({})}>+ Add {kind === 'trees' ? 'a variety' : 'a guide'}</button>
    </div>
    <div className="toolbar">
      <input aria-label="Search entries" placeholder={'Search ' + (kind === 'trees' ? 'varieties' : 'guides') + '…'} value={search} onChange={event => setSearch(event.target.value)} />
      {kind === 'techniques' && <div className="category-links"><NavLink to="/pruning">Pruning</NavLink><NavLink to="/grafting">Grafting</NavLink></div>}
    </div>
    {status === 'loading' && !items.length && <p className="notice">Bringing the garden to life…</p>}
    {status === 'failed' && <p role="alert" className="notice error">We couldn't load the garden. <button onClick={() => dispatch(service.load())}>Try again</button></p>}
    {error && <p role="alert" className="notice error">{error}</p>}
    <div className="storybook-grid">
      {filtered.map(item => <article className="story-card" key={item._id}>
        <Link className="card-cover" to={kind === 'trees' ? '/trees/' + item._id : '/techniques/' + item._id} aria-label={'Discover ' + getTitle(item)}>
          <Photo src={item.image} alt={kind === 'trees' ? 'Olive tree — ' + item.name : getTitle(item)} />
        </Link>
        <div className="story-content">
          <span className="card-tag">{kind === 'trees' ? item.use : item.difficulty}</span>
          <h2>{getTitle(item)}</h2>
          <p className="card-sub">{kind === 'trees' ? '📍 ' + item.origin : '🗓 ' + item.bestSeason}</p>
          <p className="card-excerpt">{kind === 'trees' ? item.description : item.benefits}</p>
          <div className="card-actions">
            <Link className="read-link" to={kind === 'trees' ? '/trees/' + item._id : '/techniques/' + item._id}>Discover the story →</Link>
            <button onClick={() => setEditing(item)}>Edit</button>
            <button className="delete" onClick={() => remove(item)}>Delete</button>
          </div>
        </div>
      </article>)}
    </div>
    {!filtered.length && status !== 'loading' && <p className="empty">Nothing here yet. Try another search or add a new entry. 🌿</p>}
    {editing !== null && <Editor key={editing._id || 'new'} kind={kind} item={editing._id ? editing : null} onClose={() => setEditing(null)} />}
  </section>
}

function DetailPage({ kind }) {
  const { id } = useParams()
  const dispatch = useDispatch()
  const state = useSelector(store => store[kind])
  const service = getService(kind)
  const item = state.items.find(entry => entry._id === id)
  const [editing, setEditing] = useState(false)
  const back = kind === 'trees' ? '/trees' : item?.type === 'Grafting' ? '/grafting' : '/pruning'

  useEffect(() => {
    if (state.status === 'idle') dispatch(service.load())
  }, [dispatch, service, state.status])

  if (!item) return <section className="page detail-page">
    <Link className="back-link" to={back}>← Back to the garden</Link>
    <p className="notice">{state.status === 'loading' || state.status === 'idle' ? 'Opening the story…' : 'This story is not available.'}</p>
  </section>

  return <article className="detail-page">
    <Link className="back-link" to={back}>← Back to {kind === 'trees' ? 'olive varieties' : item.type.toLowerCase()}</Link>
    <div className="detail-heading">
      <div><span className="eyebrow">{kind === 'trees' ? 'AN OLIVE STORY' : item.type.toUpperCase() + ' GUIDE'}</span><h1>{getTitle(item)}</h1><p>{kind === 'trees' ? item.origin + ' · ' + item.use : item.benefits}</p></div>
      <button className="secondary-button" onClick={() => setEditing(true)}>Edit this entry</button>
    </div>
    {kind === 'trees' ? <>
      <div className="detail-photos">
        <figure><Photo src={item.image} alt={'Tree of the ' + item.name + ' olive variety'} /><figcaption>The olive tree <Credit href={item.imageSource} /></figcaption></figure>
        <figure><Photo src={item.fruitImage} alt={'Olives of the ' + item.name + ' variety'} /><figcaption>The olives <Credit href={item.fruitImageSource} /></figcaption></figure>
      </div>
      <div className="reading-layout">
        <section className="reading-card"><span className="eyebrow">THE STORY</span><h2>Meet {item.name}</h2><p>{item.description}</p><h3>Caring for this tree</h3><p>{item.careTips}</p></section>
        <aside className="facts-card"><h3>At a glance</h3><p><strong>Origin</strong><span>{item.origin}</span></p><p><strong>Used for</strong><span>{item.use}</span></p><p><strong>Harvest</strong><span>{item.harvestSeason}</span></p></aside>
      </div>
    </> : <>
      <div className="technique-hero"><Photo src={item.image} alt={item.title + ' technique'} /><Credit href={item.imageSource} /></div>
      <div className="reading-layout">
        <section className="reading-card"><span className="eyebrow">FOLLOW THE STORY</span><h2>Step by step</h2>
          <ol className="story-steps">{normalizeSteps(item.steps).map((step, index) => <li key={index}><span>{step}</span></li>)}</ol>
          <h3>Why it matters</h3><p>{item.benefits}</p>
        </section>
        <aside className="facts-card"><h3>Before you begin</h3><p><strong>When</strong><span>{item.bestSeason}</span></p><p><strong>Difficulty</strong><span>{item.difficulty}</span></p><p><strong>Tools</strong><span>{item.tools}</span></p><p className="safety-note">Work with clean tools. For difficult cuts or grafts, ask an experienced grower for guidance.</p></aside>
      </div>
    </>}
    {editing && <Editor kind={kind} item={item} onClose={() => setEditing(false)} />}
  </article>
}

function Home({ counts }) {
  return <section className="home">
    <div className="hero">
      <div className="hero-copy"><span className="eyebrow">STORIES FROM THE OLIVE GROVE</span>
        <h1>Once upon<br />an <em>olive tree…</em></h1>
        <p>Travel through sunlit groves, meet wonderful olive varieties and discover the traditions of pruning and grafting.</p>
        <div className="hero-links"><Link className="primary" to="/trees">Explore the olive trees →</Link><Link className="secondary-button" to="/pruning">Discover the guides</Link></div>
      </div>
      <div className="hero-art" role="img" aria-label="Illustrated olive tree on a sunny hill"><span className="art-sun">☀️</span><span className="art-cloud">☁️</span><span className="art-tree">🌳</span><span className="art-olive">🫒</span><span className="art-ground">🌼 🌿 🌼</span></div>
    </div>
    <div className="chapter-intro"><span className="eyebrow">CHOOSE YOUR PATH</span><h2>Wander through the garden</h2><p>Every branch has a story worth discovering.</p></div>
    <div className="chapter-grid three">
      <Link to="/trees" className="chapter-card"><span>🌳</span><small>THE OLIVE ATLAS</small><h3>Olive varieties</h3><p>Meet the trees and discover the olives they grow.</p><strong>Explore varieties →</strong></Link>
      <Link to="/pruning" className="chapter-card"><span>✂️</span><small>GROWING WITH CARE</small><h3>Pruning</h3><p>Give every branch room to breathe and grow.</p><strong>Read pruning guides →</strong></Link>
      <Link to="/grafting" className="chapter-card"><span>🌱</span><small>NEW BEGINNINGS</small><h3>Grafting</h3><p>Learn how new varieties can take root.</p><strong>Read grafting guides →</strong></Link>
    </div>
    <p className="book-count">{counts.trees} varieties · {counts.techniques} orchard guides</p>
  </section>
}

export default function App() {
  const dispatch = useDispatch()
  const counts = useSelector(state => ({ trees: state.trees.items.length, techniques: state.techniques.items.length }))
  useEffect(() => { dispatch(trees.load()); dispatch(techniques.load()) }, [dispatch])
  return <div className="olive-app">
    <header className="topbar"><div className="inner nav-inner">
      <Link className="logo" to="/">🌿 Little Olive Book</Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink><NavLink to="/trees">Olive trees</NavLink>
        <NavLink to="/pruning">Pruning</NavLink><NavLink to="/grafting">Grafting</NavLink>
      </nav>
    </div></header>
    <main className="inner">
      <Routes>
        <Route path="/" element={<Home counts={counts} />} />
        <Route path="/trees" element={<CollectionPage kind="trees" />} />
        <Route path="/trees/:id" element={<DetailPage kind="trees" />} />
        <Route path="/pruning" element={<CollectionPage key="pruning" kind="techniques" category="Pruning" />} />
        <Route path="/grafting" element={<CollectionPage key="grafting" kind="techniques" category="Grafting" />} />
        <Route path="/techniques/:id" element={<DetailPage kind="techniques" />} />
        <Route path="*" element={<section className="page"><h1>Lost in the grove?</h1><Link className="primary" to="/">Return home</Link></section>} />
      </Routes>
    </main>
    <footer><div className="inner footer-inner"><strong>🌿 The Little Olive Book</strong><span>Growing stories, one branch at a time.</span></div></footer>
  </div>
}
