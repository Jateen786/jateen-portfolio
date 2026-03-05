import { useEffect, useRef } from 'react'

const projects = [
  {
    tag: 'MACHINE LEARNING',
    color: '#00ffe7',
    title: 'Customer Churn Prediction',
    problem: 'Companies lose customers without understanding why — leading to massive revenue loss.',
    solution: 'Built an ML pipeline that predicts high-risk customers using historical behavioral data.',
    what: ['Data cleaning & preprocessing', 'Feature engineering', 'Model training & evaluation', 'Risk scoring output'],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Logistic Regression', 'Random Forest'],
    impact: 'Identifies high-risk customers early, helping companies reduce churn and improve retention.',
    github: '#',
    demo: null,
  },
  {
    tag: 'AI SECURITY',
    color: '#8b5cf6',
    title: 'LLM Security & Threat Detection',
    problem: 'LLM systems are vulnerable to prompt injection, data leakage, and malicious queries.',
    solution: 'Designed a secure LLM architecture with multi-layer protection and output validation.',
    what: ['Prompt injection detection', 'Sensitive data filtering', 'Output validation layer', 'Security monitoring dashboard'],
    tech: ['Python', 'LLM APIs', 'Prompt Engineering', 'AI Security Design'],
    impact: 'Prevents malicious inputs from reaching the model and validates all LLM outputs before delivery.',
    github: '#',
    demo: null,
  },
  {
    tag: 'AI STARTUP PROJECT',
    color: '#00ffe7',
    title: 'Welknit AI',
    problem: 'Businesses need intelligent, personalized customer interaction at scale.',
    solution: 'AI-powered assistant platform for premium customer engagement and support automation.',
    what: ['Data collection pipeline', 'AI model training', 'Chatbot development', 'AI integration layer'],
    tech: ['Python', 'LLMs', 'Chatbot Framework', 'Data Pipelines'],
    impact: 'Enables automated, personalized AI customer support with recommendation capabilities.',
    github: '#',
    demo: '#',
  },
  {
    tag: 'COMPUTER VISION',
    color: '#8b5cf6',
    title: 'Emotion-Based Music Recommendation',
    problem: 'Current music apps recommend based on history — not how you feel right now.',
    solution: 'System that reads your facial emotion in real time and recommends matching music.',
    what: ['Face detection via camera', 'Emotion recognition model', 'Music mapping logic', 'Real-time interface'],
    tech: ['Python', 'OpenCV', 'Machine Learning', 'Emotion Detection'],
    impact: 'Delivers real-time, mood-aware music suggestions using computer vision.',
    github: '#',
    demo: null,
  },
]

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} style={{ position: 'relative', zIndex: 10, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1100px', width: '100%' }}>

        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#00ffe7', letterSpacing: '4px', marginBottom: '0.8rem' }}>04 — WORK</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>Featured Projects</h2>
          <div style={{ width: '50px', height: '3px', background: '#00ffe7', margin: '0 auto' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(490px, 1fr))', gap: '1.8rem' }}>
          {projects.map(p => (
            <div key={p.title} className="reveal project-card" style={{
              position: 'relative',
              background: 'rgba(13,30,46,0.75)', backdropFilter: 'blur(12px)',
              border: '1px solid #1a3248', borderRadius: '8px', padding: '2rem',
              transition: 'border-color 0.3s, transform 0.35s',
              overflow: 'hidden',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = p.color + '50'; e.currentTarget.style.transform = 'translateY(-5px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1a3248'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {/* Tag */}
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.63rem', color: p.color, letterSpacing: '2px', marginBottom: '0.7rem' }}>
                {p.tag}
              </p>

              {/* Title */}
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.2rem' }}>
                {p.title}
              </h3>

              {/* Problem / Solution */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.2rem' }}>
                <div style={{ background: 'rgba(255,94,120,0.07)', borderLeft: '2px solid #ff5e78', padding: '0.8rem', borderRadius: '0 4px 4px 0' }}>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.6rem', color: '#ff5e78', letterSpacing: '2px', marginBottom: '0.4rem' }}>PROBLEM</p>
                  <p style={{ fontSize: '0.83rem', color: '#6a8fa8', lineHeight: 1.6 }}>{p.problem}</p>
                </div>
                <div style={{ background: 'rgba(0,255,231,0.06)', borderLeft: `2px solid ${p.color}`, padding: '0.8rem', borderRadius: '0 4px 4px 0' }}>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.6rem', color: p.color, letterSpacing: '2px', marginBottom: '0.4rem' }}>SOLUTION</p>
                  <p style={{ fontSize: '0.83rem', color: '#6a8fa8', lineHeight: 1.6 }}>{p.solution}</p>
                </div>
              </div>

              {/* What I did */}
              <div style={{ marginBottom: '1.2rem' }}>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.62rem', color: '#6a8fa8', letterSpacing: '2px', marginBottom: '0.6rem' }}>WHAT I BUILT</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {p.what.map(w => (
                    <li key={w} style={{ fontSize: '0.84rem', color: '#8fa8bf', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <span style={{ color: p.color, marginTop: '2px' }}>▸</span> {w}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Impact */}
              <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '4px', padding: '0.75rem 1rem', marginBottom: '1.2rem' }}>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.6rem', color: '#8b5cf6', letterSpacing: '2px', marginBottom: '0.3rem' }}>IMPACT</p>
                <p style={{ fontSize: '0.83rem', color: '#6a8fa8', lineHeight: 1.6 }}>{p.impact}</p>
              </div>

              {/* Tech pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.2rem' }}>
                {p.tech.map(t => (
                  <span key={t} style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.63rem', padding: '0.2rem 0.65rem', border: '1px solid #1a3248', borderRadius: '2px', color: '#6a8fa8' }}>{t}</span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: 'flex', gap: '1.2rem' }}>
                {p.github && (
                  <a href={p.github} style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.72rem', color: p.color, textDecoration: 'none', borderBottom: '1px solid transparent', transition: 'border-color 0.2s' }}
                    onMouseEnter={e => e.target.style.borderBottomColor = p.color}
                    onMouseLeave={e => e.target.style.borderBottomColor = 'transparent'}>
                    GitHub →
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.72rem', color: '#8b5cf6', textDecoration: 'none', borderBottom: '1px solid transparent', transition: 'border-color 0.2s' }}
                    onMouseEnter={e => e.target.style.borderBottomColor = '#8b5cf6'}
                    onMouseLeave={e => e.target.style.borderBottomColor = 'transparent'}>
                    Live Demo →
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
