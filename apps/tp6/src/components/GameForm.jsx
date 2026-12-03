import { useState } from 'react'

const blank = { title: '', genre: 'RPG', platform: 'PC', price: '', image: '' }
const genres = ['RPG', 'Action RPG', 'Adventure', 'Simulation', 'Platformer', 'Action', 'Strategy', 'Sports', 'Other']
const platforms = ['PC', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch', 'Other']

export default function GameForm({ initialGame, onSave, onClose }) {
  const [game, setGame] = useState(initialGame ? { ...initialGame, price: String(initialGame.price) } : blank)
  function update(key, value) { setGame(current => ({ ...current, [key]: value })) }
  function submit(event) {
    event.preventDefault()
    const title = game.title.trim()
    const price = Number(game.price)
    if (!title || !Number.isFinite(price) || price < 0) return
    onSave({ ...game, id: initialGame?.id || crypto.randomUUID(), title, price, image: game.image.trim() })
  }
  return (
    <form onSubmit={submit} className="game-form">
      <label>Game title<input required maxLength={100} placeholder="Enter the game title" value={game.title} onChange={event => update('title', event.target.value)} /></label>
      <div className="form-row">
        <label>Genre<select value={game.genre} onChange={event => update('genre', event.target.value)}>{genres.map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Platform<select value={game.platform} onChange={event => update('platform', event.target.value)}>{platforms.map(x => <option key={x}>{x}</option>)}</select></label>
      </div>
      <div className="form-row">
        <label>Price ($)<input required type="number" min="0" step="0.01" value={game.price} placeholder="49.99" onChange={event => update('price', event.target.value)} /></label>
        <label>Cover image URL<input type="url" value={game.image} placeholder="https://..." onChange={event => update('image', event.target.value)} /></label>
      </div>
      <div className="form-buttons"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button">{initialGame ? 'Save changes' : 'Add to library'}</button></div>
    </form>
  )
}
