import UserList from './components/UserList.jsx'
export default function App() {
  return <div className="contact-book"><header className="book-nav"><div className="wrap"><a className="brand" href={import.meta.env.BASE_URL}><span>◈</span> ContactBook<span className="brand-dot">.</span></a><span className="nav-label">TP7 / API Integration</span></div></header>
  <main><section className="book-hero"><div className="wrap"><div className="hero-label">CONNECTED. ORGANIZED. SIMPLE.</div><h1>People make<br/><em>everything happen.</em></h1><p>A cleaner way to explore your network. Search, connect and discover your contacts in one beautiful directory.</p><a href="#directory" className="hero-link">Browse contacts ↓</a></div></section><section className="wrap directory" id="directory"><UserList/></section></main>
  <footer><div className="wrap"><strong>◈ ContactBook.</strong><span>Built with React, Axios & JSONPlaceholder · FIGL3</span></div></footer></div>
}
