import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import UserCard from './UserCard.jsx'

const endpoint = 'https://jsonplaceholder.typicode.com/users'
export default function UserList() {
  const [users,setUsers]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [query,setQuery]=useState('')
  const [attempt,setAttempt]=useState(0)

  useEffect(()=>{
    const controller = new AbortController()
    async function load() {
      setLoading(true)
      setError('')
      try {
        const response = await axios.get(endpoint,{signal:controller.signal,timeout:15000})
        if(!Array.isArray(response.data)) throw new Error('Unexpected API response')
        setUsers(response.data)
      } catch(err) {
        if(err.code!=='ERR_CANCELED') setError('Contacts could not be retrieved. Check your connection and try again.')
      } finally {
        if(!controller.signal.aborted) setLoading(false)
      }
    }
    load()
    return ()=>controller.abort()
  },[attempt])

  const filtered=useMemo(()=>users.filter(u=>u.name.toLowerCase().includes(query.toLowerCase().trim())),[users,query])
  return <div>
    <div className="summary-strip"><div><span className="summary-icon">♧</span><div><span>CONTACTS RETRIEVED</span><strong>{users.length}</strong></div></div><div><span className="summary-icon">⌕</span><div><span>MATCHING RESULTS</span><strong>{filtered.length}</strong></div></div><div className="api-pill"><span className="live-dot"></span> JSONPlaceholder API</div></div>
    <div className="contact-controls"><div><span className="eyebrow">DIRECTORY</span><h2>All contacts<span>.</span></h2><p>Find the right person, faster.</p></div><label className="search-box"><span className="visually-hidden">Search contacts by name</span><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name…"/></label></div>
    {loading ? <div className="state-panel" role="status"><div className="spinner" aria-hidden="true"></div><h3>Chargement des contacts…</h3><p>Connecting to our contact directory</p></div>
    : error ? <div className="state-panel" role="alert"><h3>Unable to load contacts</h3><p>{error}</p><button type="button" onClick={()=>setAttempt(n=>n+1)}>Try again</button></div>
    : !filtered.length ? <div className="state-panel"><h3>No matching contacts</h3><p>Try a different name.</p><button type="button" onClick={()=>setQuery('')}>Clear search</button></div>
    : <div className="contact-grid">{filtered.map(user=><UserCard key={user.id} user={user}/>)}</div>}
  </div>
}
