import '../styles/About.css'
import ExperienceLogo from './ExperienceLogo'

/**
 * Logos live in `public/images/experience/` (served at `/images/experience/...`).
 * If a file is missing, initials are shown until you add the asset.
 */
const experienceLogos = {
  juice: '/images/experience/juice-inc.jpg',
  ieee: '/images/experience/ieee.png',
  guelphengsoc: '/images/experience/guelphengsoc.jpg',
  uofg: '/images/experience/uofg.png'
} as const

const About = () => {
  const skills = {
    languages: [
      'Python', 'Java', 'C', 'C#', 'C++', 'JavaScript', 'MATLAB', 'TypeScript',
      'HTML', 'CSS', 'Tailwind CSS', 'SQL', 'MongoDB', 'VHDL', 'Verilog'
    ],
    tools: [
      'Git', 'Linux', 'Docker', 'Firebase', 'Office 365', 'KiCAD', 'SOLIDWORKS',
      'AutoCAD', 'Tableau', 'Power BI'
    ],
    networkingCloud: [
      'TCP/IP', 'DNS', 'VPN', 'Firewall', 'AWS (Lambda)'
    ],
    frameworks: [
      'React', 'React Native', 'Spring Boot', 'Node.js', 'Angular.js', 'Flask',
      'Django', 'Express.js'
    ],
    libraries: [
      'PyTorch', 'Scikit-Learn', 'NumPy', 'Matplotlib', 'Selenium', 'BeautifulSoup'
    ],
    embedded: [
      'PCB Design', 'Arduino', 'ESP32', 'STM32', 'Raspberry Pi', 'Soldering'
    ]
  }

  const education = {
    school: 'University of Guelph',
    dates: 'September 2023 – Present',
    degree: 'Bachelor of Engineering in Computer Engineering (Co-op)',
    details: [
      'GPA: 3.72/4',
      'Relevant coursework: Data Structures; Computer Organization and Architecture; Software Systems Development and Integration; Digital Design using Descriptive Languages (81%); Robotic Systems (89%)',
      "Awards: Dean's List Fall '23, Winter '24, Winter '25, Fall '25"
    ]
  }

  const experience = [
    {
      period: 'Jan 2026 – April 2026',
      title: 'Developer',
      company: 'Juice Inc. · Guelph, ON',
      logo: experienceLogos.juice,
      logoAlt: 'Juice Inc.',
      logoFallback: 'JI',
      description: [
        'Enhanced system reliability by implementing CI/CD pipelines with automated build verification and testing checks.',
        'Led a Firebase data remigration, reducing backend errors in a production React Native mobile application.',
        'Enhanced user retention by implementing UX improvements and AI-integrated features into an organizational learning platform.'
      ]
    },
    {
      period: 'May 2025 – Present',
      title: 'Co-Chair',
      company: 'Institute of Electrical and Electronics Engineers (IEEE) · Guelph, ON',
      logo: experienceLogos.ieee,
      logoAlt: 'IEEE Guelph Student Branch',
      logoFallback: 'IEEE',
      description: [
        'Spearheaded planning and execution of engineering events and workshops for 200 attendees, including Introduction to Autonomous Vehicles and Programming for Guelph Engineering Competition.',
        'Led an executive team of 20 people in managing budgets, securing sponsorships, and allocating resources.'
      ]
    },
    {
      period: 'Oct 2025 – Dec 2025',
      title: 'IT Coordinator',
      company: 'Guelph Engineering Society · Guelph, ON',
      logo: experienceLogos.guelphengsoc,
      logoAlt: 'Guelph Engineering Society',
      logoFallback: 'GES',
      description: [
        'Manage digital communications for over 3,000 engineering students and maintenance of the student body website.'
      ]
    },
    {
      period: 'Sep 2025 – Dec 2025',
      title: 'TA',
      subtitle: 'Introductory Programming for Engineers (ENGG 1410)',
      company: 'College of Engineering · Guelph, ON',
      logo: experienceLogos.uofg,
      logoAlt: 'University of Guelph',
      logoFallback: 'UofG',
      description: [
        'Accelerated comprehension of core C programming concepts for 120+ students by leading weekly hands-on labs.',
        'Improved coding practices by delivering structured feedback on lab work and mini-projects.'
      ]
    }
  ]

  const skillCategoryLabels: Record<string, string> = {
    languages: 'Languages',
    tools: 'Tools',
    networkingCloud: 'Networking & Cloud',
    frameworks: 'Frameworks',
    libraries: 'Libraries',
    embedded: 'Embedded Systems'
  }

  return (
    <div className="about-wrap">
      <section id="experiences" className="about-section">
        <h2 className="section-label">Experiences</h2>
        <ul className="experience-timeline">
          {experience.map((exp, index) => (
            <li key={index} className="experience-timeline-item">
              <div className="experience-timeline-marker" aria-hidden />
              <div className="experience-timeline-body">
                <p className="experience-timeline-period">{exp.period}</p>
                <div className="up-to-item-inner">
                  <div className="up-to-logo">
                    <ExperienceLogo
                      src={exp.logo}
                      alt={exp.logoAlt}
                      fallback={exp.logoFallback}
                    />
                  </div>
                  <div className="up-to-body">
                    <div className="up-to-head">
                      <span className="up-to-org">{exp.company}</span>
                      <span className="up-to-role">
                        {exp.title}
                        {exp.subtitle ? (
                          <span className="up-to-role-detail"> · {exp.subtitle}</span>
                        ) : null}
                      </span>
                    </div>
                    <ul className="up-to-bullets">
                      {exp.description.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="education" className="about-section">
        <h2 className="section-label">Education</h2>
        <div className="education-block">
          <div className="education-block-inner">
            <div className="up-to-logo education-logo">
              <ExperienceLogo
                src={experienceLogos.uofg}
                alt="University of Guelph"
                fallback="UofG"
              />
            </div>
            <div className="education-body">
              <p className="education-school">{education.school}</p>
              <p className="education-meta">{education.dates}</p>
              <p className="education-degree">{education.degree}</p>
              <ul className="education-details">
                {education.details.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="about-section">
        <h2 className="section-label">Skills</h2>
        <div className="skills-compact">
          {Object.entries(skills).map(([category, items]) => (
            <p key={category} className="skills-row">
              <span className="skills-cat">{skillCategoryLabels[category] ?? category}</span>
              <span className="skills-items">{items.join(' · ')}</span>
            </p>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
