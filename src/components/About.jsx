import { useEffect, useRef } from 'react'

const interests = [
  'Artificial Intelligence', 'Machine Learning',
  'LLM Systems', 'Data Engineering', 'Automation',
]

export default function About() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} style={sectionStyle}>
      <div style={{ maxWidth: '1100px', width: '100%' }}>

        {/* Header */}
        <div className="reveal" style={{ marginBottom: '3.5rem' }}>
          <p style={labelStyle}>02 — ABOUT ME</p>
          <h2 style={titleStyle}>Who I Am</h2>
          <div style={lineStyle} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>

          {/* Bio */}
          <div className="reveal">
            <p style={{ color: '#6a8fa8', lineHeight: 1.9, marginBottom: '1rem' }}>
              I am an AI and Machine Learning enthusiast with a background in Computer Science
              and Big Data Analytics. I have experience building intelligent systems using Python,
              machine learning models, data pipelines, and large language models.
            </p>
            <p style={{ color: '#6a8fa8', lineHeight: 1.9, marginBottom: '1.8rem' }}>
              My work focuses on solving real-world problems using AI-driven solutions, including
              predictive modeling, NLP systems, and data engineering pipelines.
            </p>

            {/* Interests */}
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#00ffe7', letterSpacing: '3px', marginBottom: '1rem' }}>
              INTERESTS
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {interests.map(i => (
                <span key={i} style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.68rem', padding: '0.3rem 0.8rem',
                  border: '1px solid #1a3248', borderRadius: '2px',
                  color: '#8b5cf6', letterSpacing: '1px',
                }}>{i}</span>
              ))}
            </div>
          </div>

          {/* Info cards */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>

            {/* Current Role */}
            <div style={infoCard}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#00ffe7'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#00ffe7', letterSpacing: '3px', marginBottom: '0.6rem' }}>
                CURRENT ROLE
              </p>
              <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.2rem' }}>Data Analyst / Python Developer</p>
              <p style={{ color: '#6a8fa8', fontSize: '0.9rem' }}>Satluj Web Solution</p>
            </div>

            {/* Education */}
            <div style={infoCard}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#8b5cf6'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#8b5cf6', letterSpacing: '3px', marginBottom: '0.6rem' }}>
                EDUCATION
              </p>
              <p style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.2rem' }}>Bachelor's in CS </p>
              <p style={{ color: '#6a8fa8', fontSize: '0.9rem' }}>Specialization: Big Data Analytics</p>
            </div>

            {/* Certification */}
            <div style={infoCard}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#00ffe7'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#00ffe7', letterSpacing: '3px', marginBottom: '0.6rem' }}>
                CERTIFICATION
              </p>
              <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>Data Visualization</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

const sectionStyle = { position: 'relative', zIndex: 10, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem' }
const labelStyle = { fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#00ffe7', letterSpacing: '4px', marginBottom: '0.8rem' }
const titleStyle = { fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem' }
const lineStyle = { width: '50px', height: '3px', background: '#00ffe7', marginBottom: '0' }
const infoCard = { background: '#0d1e2e', border: '1px solid #1a3248', borderRadius: '6px', padding: '1.4rem 1.6rem', transition: 'border-color 0.3s, transform 0.3s', cursor: 'default' }
