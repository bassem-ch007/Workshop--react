import GameForm from './GameForm.jsx'
export default function EditGame({ game, onSave, onClose }) {
  return <GameForm key={game.id} initialGame={game} onSave={onSave} onClose={onClose} />
}
