import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="wordmark" to="/">
            <span>V</span> {site.shortName}
          </Link>
          <p>{site.role} · {site.availability}</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={site.resumePath} target="_blank" rel="noreferrer">Resume</a>
          <a href="#top">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
      <div className="container copyright">© 2026 {site.name}</div>
    </footer>
  )
}
