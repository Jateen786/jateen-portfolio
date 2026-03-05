import { useEffect, useRef } from 'react'

const categories = [
  {
    title: 'PROGRAMMING',
    color: '#00ffe7',
    skills: [
      { name: 'Python', pct: 92 },
      { name: 'SQL', pct: 85 },
      { name: 'JavaScript', pct: 65 },
    ],
  },
  {
    title: 'MACHINE LEARNING',
    color: '#8b5cf6',
    skills: [
      { name: 'Scikit-learn', pct: 90 },
      { name: 'TensorFlow', pct: 82 },
      { name: 'XGBoost', pct: 85 },
      { name: 'PyTorch (basic)', pct: 60 },
    ],
  },
  {
    title: 'AI / LLM',
    color: '#00ffe7',
    skills: [
      { name: 'LangChain', pct: 80 },
      { name: 'RAG Systems', pct: 78 },
      { name: 'Prompt Engineering', pct: 88 },
      { name: 'Vector Databases', pct: 72 },
      { name: 'LLM Security', pct: 75 },
    ],
  },
  {
    title: 'DATA ENGINEERING',
    color: '#8b5cf6',
    skills: [
      { name: 'ETL Pipelines', pct: 83 },
      { name: 'Feature Engineering', pct: 88 },
      { name: 'Data Cleaning', pct: 92 },
      { name: 'BigQuery', pct: 70 },
    ],
  },
  {
    title: 'TOOLS',
    color: '#00ffe7',
    skills: [
      { name: 'Git', pct: 88 },
      { name: 'Jupyter Notebook', pct: 92 },
      { name: 'VS Code', pct: 90 },
      { name: 'Docker (basic)', pct: 55 },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          e.target.querySelectorAll('.skill-fill').forEach(b => {
            b.style.width = b.dataset.width + '%'
          })
        }
      }),
      { threshold: 0.12 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} style={{ position: 'relative', zIndex: 10, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1100px', width: '100%' }}>

        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#00ffe7', letterSpacing: '4px', marginBottom: '0.8rem' }}>03 — EXPERTISE</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>Skills & Technologies</h2>
          <div style={{ width: '50px', height: '3px', background: '#00ffe7', margin: '0 auto' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {categories.map(cat => (
            <div key={cat.title} className="reveal" style={{
              background: 'rgba(13,30,46,0.7)', backdropFilter: 'blur(12px)',
              border: `1px solid #1a3248`, borderRadius: '8px', padding: '2rem',
              transition: 'border-color 0.3s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = cat.color + '60'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1a3248'}
            >
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.68rem', color: cat.color, letterSpacing: '3px', marginBottom: '1.5rem', paddingBottom: '0.8rem', borderBottom: '1px solid #1a3248' }}>
                {cat.title}
              </p>
              {cat.skills.map(sk => (
                <div key={sk.name} style={{ marginBottom: '1.1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.875rem' }}>{sk.name}</span>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#6a8fa8' }}>{sk.pct}%</span>
                  </div>
                  <div style={{ height: '3px', background: '#1a3248', borderRadius: '2px', overflow: 'hidden' }}>
                    <div className="skill-fill" data-width={sk.pct} style={{
                      height: '100%',
                      background: cat.color === '#00ffe7'
                        ? 'linear-gradient(90deg, #00ffe7, #00b8ff)'
                        : 'linear-gradient(90deg, #8b5cf6, #c084fc)',
                      borderRadius: '2px', width: 0,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
