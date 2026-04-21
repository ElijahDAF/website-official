import '../styles/Hero.css'
import { GITHUB_URL } from '../site'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <h1 className="hero-name">Elijah Fernandes</h1>
      <p className="hero-tagline">
        Developer Co-op @ Juice Inc · Co-Chair @ IEEE Guelph · Computer Engineering @ University of Guelph
      </p>
      {GITHUB_URL && (
        <p className="hero-links">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      )}
    </section>
  )
}

export default Hero
