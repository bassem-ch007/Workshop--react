import GameForm from './GameForm.jsx'
export default function AddGame({ onSave, onClose }) {
  return <GameForm onSave={onSave} onClose={onClose} />
}
