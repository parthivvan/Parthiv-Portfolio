import { Menu, Moon, Sun, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { site } from '../data/site'

const nav = ['About', 'Experience', 'Projects', 'Skills', 'GitHub', 'Resume', 'Contact']

export function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const lastScroll = useRef(0)

  useEffect(() => setOpen(false), [location.pathname])

  // Hide on scroll down, show on scroll up
  const handleScroll = useCallback(() => {
    const current = window.scrollY
    setHidden(current > 80 && current > lastScroll.current)
    lastScroll.current = current

    // Active section tracking
    if (location.pathname !== '/') return
    const sections = nav.map((n) => document.getElementById(n.toLowerCase())).filter(Boolean) as HTMLElement[]
    let active = ''
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 150) {
        active = section.id
      }
    }
    setActiveSection(active)
  }, [location.pathname])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const href = (item: string) => location.pathname === '/' ? `#${item.toLowerCase()}` : `/#${item.toLowerCase()}`

  return (
    <header className={`site-header ${hidden ? 'site-header--hidden' : ''}`}>
      <div className="nav-shell">
        <Link className="wordmark" to="/" aria-label="Parthiv home">
          <span>V</span> Parthiv
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map((item) => (
            <a
              key={item}
              href={href(item)}
              className={activeSection === item.toLowerCase() ? 'active' : ''}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="button button--primary button--nav" href={`mailto:${site.email}?subject=Opportunity%20—%20Parthiv%20Vanapalli`}>
            Email me
          </a>
          <button
            className="icon-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="icon-button menu-button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open ? (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            <a className="mobile-nav__cta" href={`mailto:${site.email}?subject=Opportunity%20—%20Parthiv%20Vanapalli`}>Email me</a>
            {nav.map((item) => <a key={item} href={href(item)}>{item}</a>)}
          </nav>
        ) : null}
      </div>
    </header>
  )
}
