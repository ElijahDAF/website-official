import { useState } from 'react'
import '../styles/Projects.css'
import { GITHUB_URL } from '../site'
import { IconGitHub } from './icons'

type Project = {
  title: string
  subtitle?: string
  bullets: string[]
  technologies: string[]
  image?: string
  liveLink?: string
  liveLabel?: string
  githubLink?: string
  videoLink?: string
  videoLabel?: string
  /** Default 'youtube' (red). Use 'accent' for other hosts (e.g. Drive). */
  videoLinkVariant?: 'youtube' | 'accent'
}

const LINE_SLOTH_REPORT =
  'https://drive.google.com/file/d/1g-mXCPLpTPqDv77_aDQuUWsFo7lO-rz4/view?usp=sharing'

function ProjectCardImage({ src }: { src: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return <div className="project-image-placeholder" aria-hidden />
  }
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'Everly',
      subtitle: 'GenAI Genesis',
      bullets: [
        'Architected a real-time voice pipeline by integrating the VAPI Web SDK with Anthropic Claude and ElevenLabs, enabling natural, low-latency AI conversations via in-browser audio and outbound telephony.',
        'Engineered an automated insight engine using asynchronous webhook processing to parse unstructured conversation transcripts, detecting health flags, sentiment shifts, and medication adherence status.',
        'Developed a dynamic personalization system with Next.js and Supabase to inject elder-specific metadata into LLM prompts for long-term context across sessions.'
      ],
      technologies: ['Next.js', 'Supabase', 'VAPI', 'Claude', 'ElevenLabs', 'TypeScript'],
      image: '/images/projects/everly.png',
      liveLink: 'https://everly-ai.vercel.app/',
      liveLabel: 'Live Site',
      videoLink: 'https://youtu.be/cgwziiyZDKI?si=VCYBnwJ2U3_ZaL-J',
      videoLabel: 'YouTube',
      githubLink: 'https://github.com/everlyai/everly'
    },
    {
      title: 'Line Sloth',
      subtitle: '1st Place — Nexans Innovation Design Contest ($30,000)',
      bullets: [
        'Designed an autonomous AI-powered vegetation monitoring robot for electrical grid maintenance using LiDAR and computer vision.',
        'Led AI system development using PyTorch and YOLOv5 to classify vegetation with high precision.'
      ],
      technologies: ['PyTorch', 'YOLOv5', 'LiDAR', 'Computer Vision', 'Python'],
      liveLink: LINE_SLOTH_REPORT,
      liveLabel: 'Report'
    },
    {
      title: 'StreetSense',
      subtitle: 'Hack Canada',
      bullets: [
        'Deployed an AI-powered mobility aid for visually impaired individuals for safe navigation.',
        'Developed a real-time object detection system using OpenCV and YOLOv3 to interpret street signs.'
      ],
      technologies: ['Flask', 'React', 'TypeScript', 'NumPy', 'PyTorch', 'OpenCV', 'YOLOv3'],
      videoLink: 'https://drive.google.com/file/d/1-2ALhFawbLCdg8kyPrQcVJu9xHMgsZDe/view',
      videoLabel: 'Video',
      videoLinkVariant: 'accent',
      githubLink: 'https://github.com/Jay0496/StreetSense'
    },
    {
      title: 'MyOnCall',
      subtitle: 'GDG Hackathon',
      bullets: [
        'Automated a complex medical on-call scheduling process with a Python algorithm, reducing admin workload by 80%.',
        'Replaced outdated manual scheduling, improving clarity and preventing conflicts.',
        'Designed a physician-informed rule engine that handled 100% of edge-case constraints in demo tests.'
      ],
      technologies: ['Tailwind CSS', 'React', 'Flask'],
      githubLink: 'https://github.com/shelesteven/MyOnCall'
    },
    {
      title: 'MIPS Single Cycle Processor',
      bullets: [
        'Designed and implemented a single-cycle MIPS processor in VHDL, supporting R-type, I-type, and memory operations.',
        'Optimized data path and control unit, verifying functionality through testbenches and waveform analysis of 30+ test cases.'
      ],
      technologies: ['VHDL'],
      githubLink: 'https://github.com/ElijahDAF/Single-Cycle-Processor'
    },
    {
      title: 'JustIn',
      subtitle: 'GDSC Hackathon',
      bullets: [
        'Designed a Chrome extension that provides AI insights into LinkedIn pages, including sector prediction and conversation starters.',
        'Reduced time for students and seekers to find connections with professors and hiring managers.'
      ],
      technologies: ['Flask', 'JavaScript', 'TensorFlow', 'Gemini API'],
      githubLink: 'https://github.com/ElijahDAF/JustIn'
    },
    {
      title: 'Travelling Salesman',
      bullets: [
        'Collaborated with a group of 6 to create a turn-based game using OOP concepts (inheritance, encapsulation, polymorphism).',
        'Features included a combat system, treasure collection, market trading, and custom assets.'
      ],
      technologies: ['LibGDX', 'Java'],
      githubLink: 'https://github.com/Ducvko/Traveling-Salesman'
    },
    {
      title: 'Quize',
      bullets: [
        'Executed back-end data using MySQL for storing a database of 50+ questions and player scores.',
        'Utilized mysql-connector and webview framework to bridge the front-end and back-end.',
        'Executed SQL operations to support database functionality and data retrieval.'
      ],
      technologies: ['Python', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      githubLink: 'https://github.com/ElijahDAF/Quize'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <h2 className="projects-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const hasLinks = Boolean(project.liveLink || project.githubLink || project.videoLink)
            const imgSrc = project.image ?? null
            return (
              <article key={index} className="project-card">
                <div className="project-image">
                  {imgSrc ? (
                    <ProjectCardImage src={imgSrc} />
                  ) : (
                    <div className="project-image-placeholder" aria-hidden />
                  )}
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  {project.subtitle && (
                    <p className="project-subtitle">{project.subtitle}</p>
                  )}
                  <ul className="project-bullets">
                    {project.bullets.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  <div className="project-tech">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  {hasLinks && (
                    <div className="project-links">
                      {project.liveLink ? (
                        <a
                          href={project.liveLink}
                          className="project-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="project-link-label">{project.liveLabel ?? 'Live Demo'}</span>
                        </a>
                      ) : null}
                      {project.videoLink ? (
                        <a
                          href={project.videoLink}
                          className={
                            project.videoLinkVariant === 'accent'
                              ? 'project-link'
                              : 'project-link project-link-youtube'
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="project-link-label">
                            {project.videoLabel ??
                              (project.videoLinkVariant === 'accent' ? 'Video' : 'YouTube')}
                          </span>
                        </a>
                      ) : null}
                      {project.githubLink ? (
                        <a
                          href={project.githubLink}
                          className="project-link project-link-github"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <IconGitHub className="project-link-icon" />
                          <span className="project-link-label">GitHub</span>
                        </a>
                      ) : null}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
        {GITHUB_URL && (
          <p className="projects-more">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <IconGitHub className="projects-more-icon" />
              View more on GitHub →
            </a>
          </p>
        )}
      </div>
    </section>
  )
}

export default Projects
