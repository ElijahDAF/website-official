import { useMemo } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import CommandPalette, { buildExternalCommands, type PaletteCommand } from './components/CommandPalette'

const scrollToId = (id: string) => () => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function App() {
  const commands: PaletteCommand[] = useMemo(
    () => [
      { id: 'home', label: 'Home', action: scrollToId('home') },
      { id: 'experiences', label: 'Experiences', action: scrollToId('experiences') },
      { id: 'education', label: 'Education', action: scrollToId('education') },
      { id: 'skills', label: 'Skills', action: scrollToId('skills') },
      { id: 'projects', label: 'Projects', action: scrollToId('projects') },
      { id: 'contact', label: 'Contact', action: scrollToId('contact') },
      ...buildExternalCommands()
    ],
    []
  )

  return (
    <div className="app">
      <CommandPalette commands={commands} />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App
