export default function UserCard({user}) {
  const initials = user.name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()
  return <article className="contact-card">
    <div className="contact-top"><div className="avatar">{initials}</div><span className="user-number">#{String(user.id).padStart(2,'0')}</span></div>
    <h3>{user.name}</h3>
    <div className="contact-meta"><span className="field-label">COMPANY</span><strong>{user.company?.name || 'Not specified'}</strong></div>
    <div className="contact-details"><div><span aria-hidden="true">✉</span><a href={`mailto:${user.email}`}>{user.email}</a></div><div><span aria-hidden="true">☎</span><a href={`tel:${user.phone}`}>{user.phone}</a></div><div><span aria-hidden="true">⌖</span>{user.address?.city || 'Unknown'}</div></div>
  </article>
}
