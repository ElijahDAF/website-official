import { useState } from 'react'
import '../styles/Header.css'
import { IconMoon, IconSun } from './icons'
import { useTheme } from '../theme/ThemeContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#home" className="header-brand">Elijah Fernandes</a>
        <nav className={`header-nav ${isMenuOpen ? 'header-nav-open' : ''}`} aria-label="Primary">
          <a href="#experiences" onClick={() => setIsMenuOpen(false)}>Experiences</a>
          <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="header-theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? (
              <IconSun className="header-theme-icon" />
            ) : (
              <IconMoon className="header-theme-icon" />
            )}
          </button>
          <button
            type="button"
            className="header-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
