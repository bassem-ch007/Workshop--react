const fallback = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="560"><rect width="100%" height="100%" fill="#202d48"/><circle cx="210" cy="230" r="100" fill="#304264"/><text x="210" y="260" font-size="100" text-anchor="middle" fill="#91b5e5">✦</text></svg>')
const price = number => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(number)

export default function GameCard({ game, onEdit, onDelete }) {
  return (
    <article className="game-card">
      <div className="game-cover">
        <img src={game.image || fallback} loading="lazy" alt={`${game.title} cover art`} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = fallback }} />
        <span className="game-platform">{game.platform}</span>
      </div>
      <div className="game-info">
        <span className="game-genre">{game.genre}</span>
        <h3>{game.title}</h3>
        <div className="game-bottom"><strong>{price(game.price)}</strong><div className="game-actions"><button type="button" className="edit-button" onClick={() => onEdit(game)}>Edit</button><button type="button" className="delete-button" onClick={() => onDelete(game)}>Delete</button></div></div>
      </div>
    </article>
  )
}
