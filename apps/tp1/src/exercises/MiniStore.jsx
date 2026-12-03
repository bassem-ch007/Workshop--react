import { useState } from 'react'
import { Button, Card, Carousel, Col, Container, Nav, Navbar, Row } from 'react-bootstrap'

const slides = [
  { id: 1, heading: 'Sound that moves you.', tag: 'A BETTER EVERYDAY', caption: 'Discover everyday essentials built around you.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1800&q=85' },
  { id: 2, heading: 'Find your next adventure.', tag: 'TRAVEL LIGHT', caption: 'Pack your plans. Take your style.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1800&q=85' },
  { id: 3, heading: 'Small details. Big difference.', tag: 'MADE FOR EVERY DAY', caption: 'Smart pieces for the moments that matter.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1800&q=85' },
]
const products = [
  { id: 1, name: 'Studio Headphones', category: 'Audio', price: 49.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=640&q=85' },
  { id: 2, name: 'Minimalist Watch', category: 'Accessories', price: 79.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=640&q=85' },
  { id: 3, name: 'Explorer Backpack', category: 'Travel', price: 39.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=640&q=85' },
  { id: 4, name: 'Everyday Sneakers', category: 'Footwear', price: 59.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=640&q=85' },
]
const money = price => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

function ProductCard({ product, onAdd }) {
  return (
    <Col sm={6} lg={3}>
      <Card className="mini-product h-100">
        <div className="mini-product-image"><Card.Img variant="top" src={product.image} alt={product.name} loading="lazy" /></div>
        <Card.Body className="d-flex flex-column">
          <span className="mini-category">{product.category}</span>
          <Card.Title>{product.name}</Card.Title>
          <div className="mini-price">{money(product.price)}</div>
          <Button type="button" variant="dark" className="mt-auto" onClick={() => onAdd(product)}>Add to cart <span aria-hidden="true">＋</span></Button>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default function MiniStore() {
  const [cart, setCart] = useState([])
  const [notice, setNotice] = useState('')
  const total = cart.reduce((sum, item) => sum + item.price, 0)
  function add(product) {
    setCart(items => [...items, product])
    setNotice(`${product.name} added to your cart`)
  }

  return (
    <div className="mini-store">
      <Navbar expand="md" className="mini-nav">
        <Container>
          <Navbar.Brand href="#store-home" className="mini-logo">north<span>.</span>store</Navbar.Brand>
          <Navbar.Toggle aria-controls="mini-navigation" />
          <Navbar.Collapse id="mini-navigation"><Nav className="mx-auto"><Nav.Link href="#store-home">Home</Nav.Link><Nav.Link href="#store-products">Products</Nav.Link><Nav.Link href="#store-about">About</Nav.Link><Nav.Link href="#store-contact">Contact</Nav.Link></Nav><div className="mini-cart" aria-live="polite" aria-label={`${cart.length} items in cart`}>Bag <span>{cart.length}</span></div></Navbar.Collapse>
        </Container>
      </Navbar>
      <main id="store-home">
        <Carousel className="mini-hero" controls indicators interval={6500}>
          {slides.map(slide => <Carousel.Item key={slide.id}>
            <img src={slide.image} alt="" className="mini-slide-image" />
            <div className="mini-slide-shade" />
            <Carousel.Caption className="mini-caption">
              <span>{slide.tag}</span>
              <h1>{slide.heading}</h1>
              <p>{slide.caption}</p>
              <a className="mini-shop-button" href="#store-products">Shop collection ↗</a>
            </Carousel.Caption>
          </Carousel.Item>)}
        </Carousel>
        <Container id="store-products" className="mini-products-section">
          <div className="mini-heading"><div><span>THE EDIT / 2026</span><h2>Featured products<span className="mini-red">.</span></h2><p>Selected favorites for your everyday.</p></div><div className="mini-count">{products.length} essentials</div></div>
          <Row className="g-4">{products.map(product => <ProductCard key={product.id} product={product} onAdd={add} />)}</Row>
          {notice && <p className="mini-notice" role="status">{notice}. <strong>{cart.length} items · {money(total)}</strong> <button type="button" onClick={() => { setCart([]); setNotice('') }}>Clear cart</button></p>}
        </Container>
        <Container id="store-about" className="mini-about"><span>GOOD DESIGN, EVERY DAY</span><p>Everyday objects. Thoughtfully curated for all the things you do.</p></Container>
      </main>
      <footer id="store-contact" className="mini-footer"><Container><strong>north.store</strong><span>© 2026 · React Mini Store · Educational demo — no checkout.</span></Container></footer>
    </div>
  )
}
