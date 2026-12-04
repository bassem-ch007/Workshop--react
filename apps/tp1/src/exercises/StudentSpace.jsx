import { Container } from 'react-bootstrap'

const student = {
  name: 'Bassem Charfi',
  specialty: 'Génie Logiciel et Systèmes d’Information',
  university: 'Institut Supérieur d’Informatique et de Multimédia de Gabès',
  group: 'FIGL3 · Groupe A',
}

function Avatar() {
  return <span className="student-avatar" aria-hidden="true">BC</span>
}

export function Header() {
  return <header className="student-header"><Container><a href="#student-main" className="student-brand">◈ Student<span>Space</span></a><span>React Workshop / TP1</span></Container></header>
}

export function StudentInfo() {
  return (
    <section className="student-profile" aria-label="Student information">
      <span className="student-eyebrow">STUDENT PROFILE · 2026 / 2027</span>
      <Avatar />
      <h1>{student.name}</h1>
      <p className="student-specialty">{student.specialty}</p>
      <div className="student-profile-divider" />
      <div className="student-metadata"><span><strong>UNIVERSITY</strong>{student.university}</span><span><strong>GROUP</strong>{student.group}</span></div>
    </section>
  )
}

export function Footer() {
  return <footer className="student-footer">© 2026 StudentSpace · Introduction to React</footer>
}

export default function StudentSpace({ decomposed }) {
  return (
    <div className="student-app">
      {decomposed ? (
        <>
          <Header />
          <main id="student-main" className="student-main"><h2 className="student-space-title">My Student Space</h2><StudentInfo /></main>
          <Footer />
        </>
      ) : (
        <main id="student-main" className="student-main student-first">
          <section className="student-intro"><span>EXERCISE 01 / JSX + CSS</span><h2>My Student Space</h2><p>A first React application displaying student information.</p></section>
          <StudentInfo />
        </main>
      )}
    </div>
  )
}
