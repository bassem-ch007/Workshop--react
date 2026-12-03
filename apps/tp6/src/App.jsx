import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addGame, deleteGame, updateGame, selectGames } from './redux/gamesSlice.js'
import GameList from './components/GameList.jsx'
import AddGame from './components/AddGame.jsx'
import EditGame from './components/EditGame.jsx'

export default function App() {
  const dispatch = useDispatch()
  const games = useSelector(selectGames)
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')
  const [editor, setEditor] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [notice, setNotice] = useState('')

  const genres = ['All', ...new Set(games.map(game => game.genre))]
  const value = games.reduce((sum, game) => sum + game.price, 0)
  const openAdd = () => setEditor({ mode: 'add' })
  const openEdit = game => setEditor({ mode: 'edit', game })

  function save(game) {
    dispatch(editor.mode === 'edit' ? updateGame(game) : addGame(game))
    setNotice(editor.mode === 'edit' ? `${game.title} updated` : `${game.title} added`)
    setEditor(null)
  }
  function removeGame() {
    dispatch(deleteGame(deleting.id))
    setNotice(`${deleting.title} deleted`)
    setDeleting(null)
  }

  return (
    <div className="vault">
      <header className="vault-navbar"><div className="vault-container navbar-inner"><a href={import.meta.env.BASE_URL} className="vault-logo"><span className="vault-mark">◆</span> Game<span>Vault.</span></a><nav aria-label="Page sections"><a href="#library">Library</a><a href="#about">About</a></nav><button className="navbar-add" type="button" onClick={openAdd}>＋ Add game</button></div></header>
      <main>
        <section className="vault-hero"><div className="vault-container"><div className="hero-copy"><span className="eyebrow">YOUR GAMES. ONE PLACE.</span><h1>Every game.<br/><span>One collection.</span></h1><p>Build your personal gaming universe. Organize the titles you love, discover what's in your library, and keep your collection up to date.</p><button type="button" className="primary-button" onClick={openAdd}>＋ Add a new game</button></div><div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="controller-shape" aria-hidden="true">✣</div><span className="art-glow"/></div></div></section>
        <section className="vault-stats"><div className="vault-container stat-row"><div><span>Total games</span><strong>{games.length}</strong></div><div><span>Platforms</span><strong>{new Set(games.map(g=>g.platform)).size}</strong></div><div><span>Collection value</span><strong>${value.toFixed(2)}</strong></div></div></section>
        <div className="vault-container content-area"><div className="search-area"><label><span>Search your library</span><input type="search" placeholder="Search by game title…" value={query} onChange={e=>setQuery(e.target.value)} /></label><label><span>Filter by genre</span><select value={genre} onChange={e=>setGenre(e.target.value)}>{genres.map(g=><option value={g} key={g}>{g}</option>)}</select></label></div><GameList query={query} genre={genre} onEdit={openEdit} onDelete={setDeleting}/></div>
        <section id="about" className="about-vault"><div className="vault-container"><h2>Built with Redux Toolkit.</h2><p>A FIGL3 React workshop application featuring global state, selectors, dispatch and CRUD reducers. Changes are kept in memory for this demo session.</p></div></section>
      </main>
      <footer className="vault-footer"><div className="vault-container"><span>◆ GameVault.</span><small>React TP6 · Redux Toolkit · Educational demo</small></div></footer>
      {notice && <div className="toast" role="status">{notice}<button type="button" aria-label="Dismiss notification" onClick={()=>setNotice('')}>×</button></div>}
      {editor && <div className="overlay" onMouseDown={event=>{ if (event.target === event.currentTarget) setEditor(null) }}><section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div className="dialog-heading"><div><span className="eyebrow">GAME LIBRARY</span><h2 id="dialog-title">{editor.mode === 'edit' ? 'Edit game' : 'Add new game'}</h2></div><button className="close-button" type="button" aria-label="Close" onClick={()=>setEditor(null)}>×</button></div>{editor.mode==='edit'?<EditGame game={editor.game} onSave={save} onClose={()=>setEditor(null)}/>:<AddGame onSave={save} onClose={()=>setEditor(null)}/>}</section></div>}
      {deleting && <div className="overlay" onMouseDown={event=>{if(event.target===event.currentTarget)setDeleting(null)}}><section className="dialog delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message"><h2 id="confirm-title">Delete this game?</h2><p id="confirm-message">Remove <strong>{deleting.title}</strong> from your library? This cannot be undone during this session.</p><div className="form-buttons"><button type="button" className="secondary-button" onClick={()=>setDeleting(null)}>Keep game</button><button type="button" className="danger-button" onClick={removeGame}>Delete game</button></div></section></div>}
    </div>
  )
}
