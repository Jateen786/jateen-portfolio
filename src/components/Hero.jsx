import { useState, useEffect } from 'react'

const ROLES = [
  'Machine Learning Engineer',
  'LLM Developer',
  'Data Scientist',
  'AI Systems Builder',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIndex]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((roleIndex + 1) % ROLES.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section id="hero" style={{
      position: 'relative', zIndex: 10,
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '7rem 1.5rem 4rem',
    }}>

      {/* Badge */}
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.7rem', letterSpacing: '4px', color: '#00ffe7',
        border: '1px solid rgba(0,255,231,0.25)',
        padding: '0.4rem 1.3rem', borderRadius: '2px',
        marginBottom: '2rem',
        opacity: 0, animation: 'fadeUp 0.6s 0.2s forwards',
      }}>
        OPEN TO OPPORTUNITIES
      </div>

      {/* Name */}
      <h1 style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800, lineHeight: 1,
        fontSize: 'clamp(3rem, 9vw, 6.5rem)',
        background: 'linear-gradient(135deg, #ffffff 20%, #00ffe7 60%, #8b5cf6 100%)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        opacity: 0, animation: 'fadeUp 0.7s 0.4s forwards',
      }}>
        Jateen Rana
      </h1>

      {/* Static subtitle */}
      <p style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 'clamp(0.65rem, 1.5vw, 0.82rem)',
        color: '#6a8fa8', letterSpacing: '3px',
        marginTop: '1rem',
        opacity: 0, animation: 'fadeUp 0.6s 0.6s forwards',
      }}>
        AI ENGINEER &nbsp;|&nbsp; MACHINE LEARNING &nbsp;|&nbsp; DATA SCIENCE
      </p>

      {/* Typewriter */}
      <div style={{
        marginTop: '1.2rem', height: '2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
        opacity: 0, animation: 'fadeUp 0.6s 0.8s forwards',
      }}>
        <span style={{ color: '#00ffe7', fontSize: '1.1rem', fontWeight: 600 }}>{displayed}</span>
        <span style={{ color: '#00ffe7', animation: 'scrollPulse 0.8s infinite' }}>|</span>
      </div>

      {/* Tagline */}
      <p style={{
        maxWidth: '600px', margin: '1.6rem auto 0',
        color: '#6a8fa8', lineHeight: 1.85, fontSize: '1rem',
        opacity: 0, animation: 'fadeUp 0.6s 1s forwards',
      }}>
        Building intelligent AI systems using Machine Learning, LLMs, and Data Engineering
        to solve real-world problems.
      </p>

      {/* Buttons */}
      <div style={{
        display: 'flex', gap: '1rem', marginTop: '2.5rem',
        flexWrap: 'wrap', justifyContent: 'center',
        opacity: 0, animation: 'fadeUp 0.6s 1.2s forwards',
      }}>
        <a href="#projects" style={btnPrimary}
          onMouseEnter={e => Object.assign(e.currentTarget.style, btnPrimaryHover)}
          onMouseLeave={e => Object.assign(e.currentTarget.style, btnPrimary)}>
          VIEW PROJECTS
        </a>
        <a href="/Jateen__CV.pdf" download style={btnGhost}
          onMouseEnter={e => Object.assign(e.currentTarget.style, btnGhostHover)}
          onMouseLeave={e => Object.assign(e.currentTarget.style, btnGhost)}>
          DOWNLOAD CV
        </a>
        <a href="#contact" style={btnPurple}
          onMouseEnter={e => Object.assign(e.currentTarget.style, btnPurpleHover)}
          onMouseLeave={e => Object.assign(e.currentTarget.style, btnPurple)}>
          CONTACT ME
        </a>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '2.5rem',
        left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        opacity: 0, animation: 'fadeUp 1s 1.8s forwards',
      }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.6rem', color: '#6a8fa8', letterSpacing: '3px' }}>SCROLL</span>
        <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, #00ffe7, transparent)', animation: 'scrollPulse 1.8s infinite' }} />
      </div>

    </section>
  )
}

const base = {
  fontFamily: "'Space Mono', monospace",
  fontSize: '0.76rem', letterSpacing: '2px',
  padding: '0.85rem 1.8rem',
  textDecoration: 'none', cursor: 'pointer',
  transition: 'all 0.25s', borderRadius: '2px',
  display: 'inline-block',
}
const btnPrimary = { ...base, background: '#00ffe7', color: '#050a0f', border: '2px solid #00ffe7', fontWeight: 700 }
const btnPrimaryHover = { ...base, background: 'transparent', color: '#00ffe7', border: '2px solid #00ffe7', fontWeight: 700 }
const btnGhost = { ...base, background: 'transparent', color: '#d4eaf7', border: '2px solid #1a3248' }
const btnGhostHover = { ...base, background: 'transparent', color: '#00ffe7', border: '2px solid #00ffe7' }
const btnPurple = { ...base, background: 'transparent', color: '#8b5cf6', border: '2px solid #8b5cf6' }
const btnPurpleHover = { ...base, background: '#8b5cf6', color: '#fff', border: '2px solid #8b5cf6' }
