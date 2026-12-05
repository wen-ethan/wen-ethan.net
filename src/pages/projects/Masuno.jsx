import { Link } from 'react-router-dom'
import Background from '../../components/Background'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import Carousel from '../../components/Carousel'
import ProjectNav from '../../components/ProjectNav'
import { findProject } from '../../data/projects'
import '../../styles/project-page.css'

// Screens come from the app's own screenshot mode (`-screenshots YES` in the
// masUNO repo), which swaps in invented people and fixed times.
const slides = [
  { src: '/projects/masuno/masuno_thumbnail.jpg', alt: 'masUNO: finding a plan on the map, joining it, and the group chat' },
  { src: '/projects/masuno/host_a_plan.jpg', alt: 'masUNO: making a plan, the joined plan, and the Me screen' },
  { src: '/projects/masuno/props.jpg', alt: 'masUNO 1.0: a wrapped plan, giving props, and the Top teammates leaderboard' },
]

export default function Masuno() {
  const project = findProject('masuno')
  return (
    <>
      <Background />
      <Nav />
      <section className="project-shell">
        <header className="project-header">
          <h1 className="title is-3" style={{ marginBottom: '1rem' }}>masUNO</h1>
          <div className="project-tags">
            {['Swift', 'SwiftUI', 'Supabase'].map((t) => (
              <span key={t} className="tag is-dark">{t}</span>
            ))}
          </div>
          <p className="project-meta">{project.date}</p>
        </header>

        <div className="project-grid">
          <Carousel slides={slides} />

          <div className="project-content">
            <p>
              masUNO puts the pickup games around Tec de Monterrey on a map, but only the ones that are one or two players short: basketball, soccer, tennis, volleyball and padel. You see who's going and how many spots are left, tap "Count me in", and show up. Hosting your own takes under a minute, and everyone in it gets a group chat and a heads-up if the time or place changes. It's invite-only for Tec students, with a friend's invite code or a waitlist to get in.
            </p>
            <p>
              We're a four-person team in <a href="https://www.eccchicago.org/" target="_blank" rel="noreferrer">Everyone Can Code Chicago</a>'s App Accelerator, and I'm the iOS engineer: every SwiftUI screen, the Swift data layer over our Supabase backend, and the App Store submissions. We shipped three App Store versions in November (0.5, 0.6 and 0.9). The fiddliest part was the last open spot: joining updates the phone instantly and rolls back if the server says someone else took it first. Version 1.0, with esports and post-game props, launches December 16.
            </p>

            <div className="project-links">
              <a className="button is-link is-light" href="https://apps.apple.com/us/app/masuno/id6828191276" target="_blank" rel="noreferrer">App Store</a>
              <a className="button is-link is-light" href="https://github.com/masUNO-app/ios" target="_blank" rel="noreferrer">GitHub Repo</a>
              <a className="button is-link is-light" href="https://masuno-app.github.io/" target="_blank" rel="noreferrer">Website</a>
            </div>

            <div className="project-footer">
              <Link className="back-link" to="/projects">← Back to projects</Link>
            </div>
          </div>
        </div>

        <ProjectNav slug="masuno" />
      </section>

      <Footer />
    </>
  )
}
