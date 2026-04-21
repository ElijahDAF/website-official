import '../styles/Contact.css'
import { GITHUB_URL, getLinkedInHref } from '../site'
import { IconGitHub, IconLinkedIn, IconMail, IconPhone } from './icons'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2 className="section-label">Contact</h2>
      <ul className="contact-list">
        <li className="contact-item">
          <IconMail className="contact-icon" />
          <a href="mailto:eferna11@uoguelph.ca">eferna11@uoguelph.ca</a>
        </li>
        <li className="contact-item">
          <IconPhone className="contact-icon" />
          <a href="tel:+15489224806">+1 (548) 922-4806</a>
        </li>
        <li className="contact-item">
          <IconLinkedIn className="contact-icon" />
          <a href={getLinkedInHref()} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        {GITHUB_URL && (
          <li className="contact-item">
            <IconGitHub className="contact-icon" />
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          </li>
        )}
      </ul>
    </section>
  )
}

export default Contact
