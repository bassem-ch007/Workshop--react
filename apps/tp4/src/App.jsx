import { useMemo, useState } from 'react'
import { Button, Card, Col, Container, Form, Modal, Row, Navbar } from 'react-bootstrap'
import { initialDestinations } from './data.js'

const empty = { title:'', country:'', description:'', price:'', rating:'5', image:'' }
const defaultImage = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=85'

function RatingStars({ rating }) {
  const value=Number(rating)
  return <span className="rating" aria-label={`Rating ${value.toFixed(1)} out of 5`}>{Array.from({length:5},(_,index)=><span key={index} style={{color:index<Math.round(value)?'#e9ac2f':'#c8d1d9'}}>★</span>)} <small>{value.toFixed(1)}</small></span>
}

function DestinationCard({ destination }) {
  return <Col md={6} lg={4}><Card className="destination-card h-100">
    <div className="image-wrap"><Card.Img variant="top" src={destination.image || defaultImage} alt={destination.title} loading="lazy" /><span className="rating-float">⭐ {Number(destination.rating).toFixed(1)}</span></div>
    <Card.Body className="d-flex flex-column"><span className="country">{destination.country}</span><Card.Title>{destination.title}</Card.Title><Card.Text>{destination.description}</Card.Text>
    <div className="card-bottom"><span><small>From</small><strong>${Number(destination.price).toLocaleString('en-US')}</strong></span><RatingStars rating={destination.rating}/></div></Card.Body>
  </Card></Col>
}

function AddDestination({ show, onClose, onAdd }) {
  const [form, setForm] = useState(empty)
  function save(event) {
    event.preventDefault()
    onAdd({ ...form, id:crypto.randomUUID(), title:form.title.trim(), country:form.country.trim(), price:Number(form.price), rating:Number(form.rating), image:form.image || defaultImage })
    setForm(empty)
    onClose()
  }
  return <Modal show={show} onHide={onClose} centered><Form onSubmit={save}><Modal.Header closeButton><Modal.Title>Add destination</Modal.Title></Modal.Header><Modal.Body>
    {[[ 'title','Destination name','text' ],['country','Country','text'],['description','Description','text'],['price','Price (USD)','number'],['rating','Rating (0–5)','number'],['image','Image URL (optional)','url']].map(([field,label,type])=><Form.Group className="mb-3" key={field}><Form.Label htmlFor={`destination-${field}`}>{label}</Form.Label><Form.Control id={`destination-${field}`} required={field!=='image'} type={type} value={form[field]} min={type==='number'?0:undefined} max={field==='rating'?5:undefined} step={field==='rating'?'0.1':field==='price'?'0.01':undefined} onChange={event=>setForm(f=>({...f,[field]:event.target.value}))}/></Form.Group>)}
  </Modal.Body><Modal.Footer><Button variant="outline-secondary" onClick={onClose}>Cancel</Button><Button type="submit">Add destination</Button></Modal.Footer></Form></Modal>
}
export default function App() {
  const [destinations,setDestinations] = useState(initialDestinations)
  const [search,setSearch] = useState('')
  const [minimum,setMinimum] = useState('0')
  const [adding,setAdding] = useState(false)
  const filtered=useMemo(()=>destinations.filter(d=>d.title.toLowerCase().includes(search.trim().toLowerCase()) && Number(d.rating)>=Number(minimum)),[destinations,search,minimum])
  return <div className="site">
    <Navbar className="site-nav"><Container><Navbar.Brand>✳ Wanderly<span className="blue-dot">.</span></Navbar.Brand><span className="eyebrow">TP4 · REACT HOOKS</span></Container></Navbar>
    <main><section className="home-hero"><Container><span className="hero-kicker">FIND YOUR NEXT DESTINATION</span><h1>Discover more.<br/><em>Wander further.</em></h1><p>Explore unforgettable places, filter by rating and create destinations of your own.</p><Button href="#destinations">Explore places ↗</Button></Container></section>
    <Container id="destinations" className="page-section"><div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h1>Places to explore<span className="blue-dot">.</span></h1><p>Search and discover your perfect escape.</p></div><Button onClick={()=>setAdding(true)}>＋ Add destination</Button></div>
    <div className="filter-bar"><Form.Group><Form.Label htmlFor="destination-search">Search destination by title</Form.Label><Form.Control id="destination-search" type="search" placeholder="Try Bali or Tokyo…" value={search} onChange={e=>setSearch(e.target.value)}/></Form.Group><Form.Group><Form.Label htmlFor="minimum-rating">Minimum rating</Form.Label><Form.Select id="minimum-rating" value={minimum} onChange={e=>setMinimum(e.target.value)}>{[0,3,4,4.5,4.8].map(v=><option key={v} value={v}>{v===0?'All ratings':v+'+ stars'}</option>)}</Form.Select></Form.Group><span className="result-count">{filtered.length} results</span></div>
    {filtered.length?<Row className="g-4">{filtered.map(d=><DestinationCard key={d.id} destination={d}/>)}</Row>:<div className="empty-state"><h2>No destinations found</h2><p>Adjust your search and rating filters.</p><Button variant="outline-primary" onClick={()=>{setSearch('');setMinimum('0')}}>Clear filters</Button></div>}
    </Container></main>
    <footer className="site-footer"><Container><span>✳ Wanderly.</span><small>React TP4 · useState · Filtering · Bootstrap Modal</small></Container></footer>
    <AddDestination show={adding} onClose={()=>setAdding(false)} onAdd={d=>setDestinations(list=>[d,...list])}/>
  </div>
}
