import UserList from './components/UserList.jsx'

export default function App() {
  return <div className="contact-book">
    <header className="book-nav">
      <div className="wrap"><span className="brand"><span>◈</span> ContactBook<span className="brand-dot">.</span></span></div>
    </header>
    <main>
      <section className="book-hero">
        <div className="wrap">
          <div className="hero-label">CONTACT DIRECTORY</div>
          <h1>Find your<br/><em>contacts.</em></h1>
          <p>Browse people, find their contact details, and search by name.</p>
          <a href="#directory" className="hero-link">View contacts ↓</a>
        </div>
      </section>
      <section className="wrap directory" id="directory"><UserList/></section>
    </main>
  </div>
}
