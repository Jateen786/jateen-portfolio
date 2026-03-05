import { useEffect, useRef } from 'react'

const contacts = [
  { icon: '✉', label: 'Email', value: 'ranajateen143@gmail.com', href: 'mailto:ranajateen143@gmail.com', color: '#00ffe7' },
  { icon: 'in', label: 'LinkedIn', value: 'https://www.linkedin.com/in/jateen-rana-95141b20a/', href: 'https://www.linkedin.com/in/jateen-rana-95141b20a/', color: '#8b5cf6' },
  { icon: '⌥', label: 'GitHub', value: 'https://github.com/Jateen786', href: 'https://github.com/Jateen786', color: '#00ffe7' },
]

export default function Contact() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="contact" ref={ref} style={{ position: 'relative', zIndex: 10, minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '6rem 2rem' }}>

      <div className="reveal" style={{ marginBottom: '1.5rem' }}>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#00ffe7', letterSpacing: '4px', marginBottom: '0.8rem' }}>07 — CONTACT</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>Let's Work Together</h2>
        <div style={{ width: '50px', height: '3px', background: '#00ffe7', margin: '0 auto' }} />
      </div>

      <p className="reveal" style={{ maxWidth: '500px', color: '#6a8fa8', lineHeight: 1.85, marginBottom: '3rem' }}>
        I'm always open to new AI opportunities, interesting ML projects,
        or just a conversation about data science and intelligent systems.
      </p>

      <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', justifyContent: 'center' }}>
        {contacts.map(c => (
          <a key={c.label} href={c.href} target="_blank" rel="noreferrer" style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            background: 'rgba(13,30,46,0.75)', backdropFilter: 'blur(12px)',
            border: '1px solid #1a3248', borderRadius: '6px',
            padding: '1.4rem 2rem',
            textDecoration: 'none', color: '#d4eaf7',
            transition: 'border-color 0.3s, transform 0.3s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.transform = 'translateY(-4px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#1a3248'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <span style={{ fontSize: '1.4rem', color: c.color }}>{c.icon}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{c.label}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: '#6a8fa8' }}>{c.value}</div>
            </div>
          </a>
        ))}
      </div>

    </section>
  )
}
