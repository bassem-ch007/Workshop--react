import Exercise1 from './exercises/ex1/App.jsx'
import Exercise2 from './exercises/ex2/App.jsx'
import Exercise3 from './exercises/ex3/App.jsx'
import Exercise4 from './exercises/ex4/App.jsx'

// The final FIFA app combines the player and match components.
// Earlier isolated exercises remain available for assessment via ?ex=1, 2 or 3.
export default function App() {
  const exercise = new URLSearchParams(window.location.search).get('ex')
  if (exercise === '1') return <Exercise1 />
  if (exercise === '2') return <Exercise2 />
  if (exercise === '3') return <Exercise3 />
  return <Exercise4 />
}
