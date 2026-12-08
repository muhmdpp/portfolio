import { useState } from 'react'
import {
  profile, pipeline, stats, ticker, projects, experience,
  skills, education, certifications, achievements,
} from './data'

const NAV = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Education', '#education'],
]

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#top" className="logo"><span className="logo-mark">&lt;/&gt;</span>{profile.short}</a>
      <nav className={open ? 'open' : ''}>
        {NAV.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <a className="nav-cta" href="#contact">Let's talk →</a>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero grid-bg">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="pill"><i className="dot" /> {profile.roles[0]}</span>
          <h1>Muhammad<br /><span className="hl">P P</span></h1>
          <ul className="roles">
            {profile.roles.slice(1).map((r) => <li key={r}>{r}</li>)}
          </ul>
          <p className="lead">{profile.summary}</p>
          <div className="cta">
            <a className="btn btn-orange" href="#work">See what I've shipped</a>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </div>

        <div className="terminal-wrap">
          <span className="sticker">Since<br />2023</span>
          <div className="terminal box">
            <div className="term-bar">
              <i /><i /><i />
              <span>~/client-project</span>
            </div>
            <pre className="term-body">
              <span className="prompt">$</span> ship --to production{'\n'}
              {pipeline.map((s) => (
                <span key={s.text} className={s.done ? 'ok' : 'loop'}>
                  {s.done ? '✓' : '↻'} {s.text}{'\n'}
                </span>
              ))}
              <span className="prompt">$</span> <span className="caret">▍</span>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}

function Ticker() {
  const row = [...ticker, ...ticker]
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {row.map((t, i) => <span key={i}>{t} <b>✦</b></span>)}
      </div>
    </div>
  )
}

function Stats() {
  return (
    <section className="stats wrap">
      {stats.map((s, i) => (
        <div className={`stat box tone-${['orange', 'mint', 'yellow', 'blue'][i]}`} key={s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </section>
  )
}

function SectionHead({ tag, title, children }) {
  return (
    <div className="section-head">
      <span className="tag">{tag}</span>
      <h2>{title}</h2>
      {children}
    </div>
  )
}

function Work() {
  const cats = ['All', ...new Set(projects.map((p) => p.category))]
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  return (
    <section id="work" className="wrap">
      <SectionHead tag="01 / Work" title="Things I've shipped">
        <div className="filters">
          {cats.map((c) => (
            <button key={c} className={c === filter ? 'active' : ''} onClick={() => setFilter(c)}>
              {c}
              <small>{c === 'All' ? projects.length : projects.filter((p) => p.category === c).length}</small>
            </button>
          ))}
        </div>
      </SectionHead>

      <div className="projects">
        {shown.map((p) => (
          <article className={`project box tone-${p.tone}`} key={p.title}>
            <div className="project-top">
              <span className="status">{p.status}</span>
              <span className="cat">{p.category}</span>
            </div>
            <h3>{p.title}</h3>
            <p className="subtitle">{p.subtitle}</p>
            <p className="role">{p.role}</p>
            <dl>
              {p.problem && (<><dt>Problem</dt><dd>{p.problem}</dd></>)}
              <dt>Built</dt><dd>{p.built}</dd>
              <dt>Result</dt><dd className="result">{p.result}</dd>
            </dl>
            <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            {p.link && (
              <a className="btn btn-sm" href={p.link.url} target="_blank" rel="noreferrer">
                {p.link.label} ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="wrap">
      <SectionHead tag="02 / Experience" title="Where I've worked" />
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role} className={e.current ? 'current' : ''}>
            <div className="job box">
              <div className="job-head">
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org} · {e.place}</p>
                </div>
                <span className="period">{e.current && <i className="dot" />}{e.period}</span>
              </div>
              {e.groups.map((g, i) => (
                <div className="job-group" key={i}>
                  {g.title && <h4>{g.title}{g.note && <span> · {g.note}</span>}</h4>}
                  <ul>{g.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="wrap">
      <SectionHead tag="03 / Skills" title="My toolkit" />
      <div className="skills">
        {skills.map((s, i) => (
          <div className={`skill box tone-${['orange', 'mint', 'yellow', 'blue'][i % 4]}`} key={s.group}>
            <h3>{s.group}</h3>
            <ul className="chips">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="wrap">
      <SectionHead tag="04 / Education & Recognition" title="Learning, on record" />
      <div className="edu-grid">
        <div className="edu box">
          <div className="edu-score">
            <strong>{education.cgpa}</strong>
            <span>/10 CGPA</span>
            <em>{education.distinction}</em>
          </div>
          <div>
            <span className="period">{education.period}</span>
            <h3>{education.degree}</h3>
            <p className="org">{education.school}</p>
            <p className="muted">{education.coursework}</p>
            <ul className="honors">
              {education.honors.map((h) => <li key={h}>★ {h}</li>)}
            </ul>
          </div>
        </div>

        <div className="side-col">
          <div className="list-card box">
            <h3 className="list-head tone-yellow">Achievements</h3>
            <ul>
              {achievements.map((a) => (
                <li key={a.title}><b>🏆 {a.title}</b><span>{a.detail}</span></li>
              ))}
            </ul>
          </div>
          <div className="list-card box">
            <h3 className="list-head tone-mint">Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.name}>
                  <b>{c.name}</b>
                  <span>{c.issuer}{c.note && ` · ${c.note}`}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact grid-bg">
      <div className="wrap contact-inner">
        <div>
          <span className="tag tag-dark">05 / Contact</span>
          <h2>Got a business problem?<br />Let's ship the fix.</h2>
        </div>
        <div className="contact-actions">
          <a className="btn btn-ink" href={`mailto:${profile.email}`}>{profile.email} →</a>
          <div className="socials">
            <a className="btn btn-sm" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn btn-sm" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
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
        <Ticker />
        <Stats />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>
        <span className="logo"><span className="logo-mark">&lt;/&gt;</span>{profile.short}</span>
        <span>© {new Date().getFullYear()} {profile.name}. Built with React.</span>
      </footer>
    </>
  )
}
