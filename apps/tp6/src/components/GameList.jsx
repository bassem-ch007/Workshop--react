import { useSelector } from 'react-redux'
import { selectGames } from '../redux/gamesSlice.js'
import GameCard from './GameCard.jsx'

export default function GameList({ query, genre, onEdit, onDelete }) {
  const games = useSelector(selectGames)
  const filtered = games.filter(game => game.title.toLowerCase().includes(query.trim().toLowerCase()) && (genre === 'All' || genre === game.genre))
  return (
    <section id="library" className="library" aria-labelledby="library-title">
      <div className="section-top"><div><span className="eyebrow">YOUR COLLECTION</span><h2 id="library-title">The library<span>.</span></h2></div><p aria-live="polite">{filtered.length} {filtered.length === 1 ? 'game' : 'games'} found</p></div>
      {filtered.length ? <div className="games-grid">{filtered.map(game => <GameCard key={game.id} game={game} onEdit={onEdit} onDelete={onDelete} />)}</div> : <div className="empty-library"><strong>No games found.</strong><p>Try different filters or add a new game to your collection.</p></div>}
    </section>
  )
}
