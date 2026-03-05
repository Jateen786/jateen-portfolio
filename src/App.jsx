import StarsCanvas from './components/StarsCanvas'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'

const navLinks = ['about', 'skills', 'projects', 'experience', 'education', 'contact']

function App() {
  return (
    <div style={{ position: 'relative', backgroundColor: '#050a0f', color: '#d4eaf7' }}>

      <StarsCanvas />

      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1.1rem 3rem',
        background: 'rgba(5,10,15,0.8)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid #1a3248',
      }}>
        <a href="#hero" style={{
          fontFamily: "'Space Mono', monospace",
          color: '#00ffe7', letterSpacing: '4px',
          fontSize: '0.9rem', textDecoration: 'none',
          textShadow: '0 0 10px rgba(0,255,231,0.5)',
        }}>
          JR_
        </a>
        <ul style={{ display: 'flex', gap: '1.8rem', listStyle: 'none', flexWrap: 'wrap' }}>
          {navLinks.map(s => (
            <li key={s}>
              <a href={`#${s}`} style={{
                fontFamily: "'Space Mono', monospace",
                color: '#6a8fa8', fontSize: '0.7rem',
                letterSpacing: '2px', textDecoration: 'none',
                textTransform: 'uppercase', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = '#00ffe7'}
                onMouseLeave={e => e.target.style.color = '#6a8fa8'}
              >
                {s}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* All Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />

      {/* Footer */}
      <footer style={{
        position: 'relative', zIndex: 10,
        textAlign: 'center', padding: '2rem',
        borderTop: '1px solid #1a3248',
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.68rem', letterSpacing: '2px', color: '#6a8fa8',
      }}>
        © 2025 JATEEN RANA — AI ENGINEER &nbsp;|&nbsp; BUILT WITH 🤍
      </footer>

    </div>
  )
}

export default App
