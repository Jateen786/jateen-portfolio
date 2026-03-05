import { useEffect, useRef } from 'react'

const achievements = [
  'Completed multiple AI and Machine Learning projects',
  'Experience in data science and analytics workflows',
  'Developed intelligent AI prototypes and LLM systems',
  'Built end-to-end ML pipelines from data to deployment',
]

export default function Education() {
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
    <section id="education" ref={ref} style={{ position: 'relative', zIndex: 10, minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1100px', width: '100%' }}>

        <div className="reveal" style={{ marginBottom: '3rem' }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#8b5cf6', letterSpacing: '4px', marginBottom: '0.8rem' }}>06 — EDUCATION & ACHIEVEMENTS</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>Background</h2>
          <div style={{ width: '50px', height: '3px', background: '#8b5cf6' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

          {/* Degree */}
          <div className="reveal" style={card}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#8b5cf6'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎓</div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#8b5cf6', letterSpacing: '3px', marginBottom: '0.6rem' }}>DEGREE</p>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.4rem' }}>Bachelor's in CS</h3>
            <p style={{ color: '#6a8fa8', fontSize: '0.9rem' }}>Specialization: Big Data Analytics</p>
          </div>

          {/* Certification */}
          <div className="reveal" style={card}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#00ffe7'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📊</div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#00ffe7', letterSpacing: '3px', marginBottom: '0.6rem' }}>CERTIFICATION</p>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.4rem' }}>Data Visualization</h3>
            <p style={{ color: '#6a8fa8', fontSize: '0.9rem' }}>Professional Certification</p>
          </div>

          {/* Achievements */}
          <div className="reveal" style={card}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#8b5cf6'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏆</div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#8b5cf6', letterSpacing: '3px', marginBottom: '0.8rem' }}>ACHIEVEMENTS</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {achievements.map(a => (
                <li key={a} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.83rem', color: '#8fa8bf' }}>
                  <span style={{ color: '#8b5cf6', flexShrink: 0, marginTop: '2px' }}>▸</span> {a}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

const card = {
  background: 'rgba(13,30,46,0.75)', backdropFilter: 'blur(12px)',
  border: '1px solid #1a3248', borderRadius: '8px', padding: '2rem',
  transition: 'border-color 0.3s, transform 0.3s', cursor: 'default',
}
