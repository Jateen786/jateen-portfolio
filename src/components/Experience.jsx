import { useEffect, useRef } from 'react'

const responsibilities = [
  'Developed data processing scripts using Python',
  'Automated data workflows to reduce manual effort',
  'Built analytics pipelines for business insights',
  'Handled data cleaning and preprocessing tasks',
  'Supported internal data-driven decision making',
]

export default function Experience() {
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
    <section id="experience" ref={ref} style={{ position: 'relative', zIndex: 10, minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '900px', width: '100%' }}>

        <div className="reveal" style={{ marginBottom: '3rem' }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#00ffe7', letterSpacing: '4px', marginBottom: '0.8rem' }}>05 — EXPERIENCE</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>Work Experience</h2>
          <div style={{ width: '50px', height: '3px', background: '#00ffe7' }} />
        </div>

        <div className="reveal" style={{
          background: 'rgba(13,30,46,0.75)', backdropFilter: 'blur(12px)',
          border: '1px solid #1a3248', borderRadius: '8px', padding: '2.5rem',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem',
          transition: 'border-color 0.3s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = '#00ffe760'}
          onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}
        >
          {/* Left */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00ffe7', boxShadow: '0 0 10px #00ffe7' }} />
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#00ffe7', letterSpacing: '3px' }}>CURRENT</p>
            </div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.3rem' }}>
              Data Analyst / Python Developer
            </h3>
            <p style={{ color: '#8b5cf6', fontWeight: 600, marginBottom: '0.8rem', fontSize: '1rem' }}>Satluj Web Solution</p>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.68rem', color: '#6a8fa8', border: '1px solid #1a3248', display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '2px' }}>
              Current Position
            </div>
          </div>

          {/* Right — responsibilities */}
          <div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.65rem', color: '#6a8fa8', letterSpacing: '2px', marginBottom: '1rem' }}>
              RESPONSIBILITIES
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {responsibilities.map(r => (
                <li key={r} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.875rem', color: '#8fa8bf' }}>
                  <span style={{ color: '#00ffe7', marginTop: '3px', flexShrink: 0 }}>▸</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  )
}
