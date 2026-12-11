import { Link } from 'react-router-dom'
import Background from '../../components/Background'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'
import Carousel from '../../components/Carousel'
import ProjectNav from '../../components/ProjectNav'
import { findProject } from '../../data/projects'
import '../../styles/project-page.css'

// Screens come from the 1.0 build's screenshot mode (`-screenshots YES` in the
// masUNO repo), which swaps in invented people and fixed times. Each slide puts
// three of them in Apple's silver iPhone 18 Pro bezel on the app's neutral
// background, set in Nunito per the masUNO design system.
const slides = [
  { src: '/projects/masuno/masuno_thumbnail.jpg', alt: 'masUNO: open spots on the map, a plan with Count me in, and the group chat' },
  { src: '/projects/masuno/host_a_plan.jpg', alt: 'masUNO: making a plan, a joined plan, and the Me screen with upcoming plans' },
  { src: '/projects/masuno/props.jpg', alt: 'masUNO 1.0: online lobbies in Chicagoland, giving props, and the Top teammates list' },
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
              <em>Más uno</em> is Spanish for "plus one." masUNO puts the plans near campus that are a player or two short on a map: pickup basketball, soccer, tennis, volleyball and padel, and with 1.0, online lobbies for games like Valorant and League of Legends. You see who's going and how many spots are left, tap "Count me in", and you're in, with a group chat for the plan and a heads-up if the time or place changes. Hosting one takes under a minute. It's only for verified university students, starting at Tec de Monterrey.
            </p>
            <p>
              It came out of <a href="https://www.eccchicago.org/2026-startup-to-1000.html" target="_blank" rel="noreferrer">Everyone Can Code Chicago's App Accelerator: Startup to 1000</a>, a 12-week program where 24 participants each gave a 90-second pitch, the top six ideas became product teams, and each team had to ship an iOS app and a website and work toward its first 1,000 users. On our team of four, I'm the iOS engineer: every SwiftUI screen and the app's design system in code, the Swift data layer over our Supabase backend, group chat, and the App Store submissions. I also built most of the website, including a waitlist that stays in sync with the app's invite queue.
            </p>
            <p>
              Our first App Store release, 0.9, went out in November, with Spanish (Mexico) as the primary language and English second. The fiddliest part was the last open spot: joining updates the phone instantly and rolls back if the server says someone else took it first. The app supports light and dark mode, and a unit test checks that every text color passes WCAG AA contrast in both. Version 1.0 followed in December with esports lobbies, Illinois Tech as a second campus and post-game props. Version 1.1 puts every campus on one map and lets a host keep a plan to their own school, with an "Only my campus" filter to match.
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
