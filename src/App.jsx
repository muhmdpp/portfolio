import { profile, about, skills, projects, experience } from './data'

function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="logo">{profile.name.split(' ')[0]}<span>.</span></a>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        {experience.length > 0 && <a href="#experience">Experience</a>}
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <p className="eyebrow">Hi, I'm</p>
      <h1>{profile.name}</h1>
      <h2>{profile.role}</h2>
      <p className="tagline">{profile.tagline}</p>
      <div className="cta">
        <a className="btn primary" href="#projects">View my work</a>
        <a className="btn" href="#contact">Get in touch</a>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about">
      <h3 className="section-title">About</h3>
      <p className="lead">{about}</p>
      <ul className="skills">
        {skills.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects">
      <h3 className="section-title">Projects</h3>
      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            {(p.live || p.code) && (
              <div className="links">
                {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
                {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code ↗</a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  if (!experience.length) return null
  return (
    <section id="experience">
      <h3 className="section-title">Experience</h3>
      {experience.map((e) => (
        <div className="job" key={e.role + e.company}>
          <div className="job-head">
            <h4>{e.role} · <span>{e.company}</span></h4>
            <span className="period">{e.period}</span>
          </div>
          <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
        </div>
      ))}
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <h3 className="section-title">Contact</h3>
      <p className="lead">Open to opportunities, collaborations and design work. Say hi!</p>
      <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
      <p className="meta">
        {profile.phones.map((ph) => (
          <a key={ph} href={`tel:${ph.replace(/\s/g, '')}`}>{ph}</a>
        ))}
        <span>{profile.location}</span>
      </p>
      <div className="socials">
        <a href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>
        {profile.socials.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
