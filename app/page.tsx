'use client'

import { useEffect, useRef, useState } from 'react'

// ─── Compass Rose SVG ───────────────────────────────────────────────────────
function CompassRose({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="8" stroke="currentColor" strokeWidth="0.5" />
      {/* Cardinal points */}
      <path d="M100 2 L106 94 L100 100 L94 94 Z" fill="currentColor" />
      <path d="M100 198 L106 106 L100 100 L94 106 Z" fill="currentColor" fillOpacity="0.5" />
      <path d="M2 100 L94 106 L100 100 L94 94 Z" fill="currentColor" fillOpacity="0.5" />
      <path d="M198 100 L106 94 L100 100 L106 106 Z" fill="currentColor" />
      {/* Intercardinal points */}
      <path d="M30 30 L96 97 L100 100 L97 96 Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M170 30 L104 97 L100 100 L103 96 Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M30 170 L96 103 L100 100 L97 104 Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M170 170 L104 103 L100 100 L103 104 Z" fill="currentColor" fillOpacity="0.3" />
      {/* Tick marks */}
      {Array.from({ length: 32 }).map((_, i) => {
        const angle = (i * 360) / 32
        const rad = (angle * Math.PI) / 180
        const isMajor = i % 4 === 0
        const r1 = isMajor ? 80 : 85
        const r2 = 98
        return (
          <line
            key={i}
            x1={100 + r1 * Math.sin(rad)}
            y1={100 - r1 * Math.cos(rad)}
            x2={100 + r2 * Math.sin(rad)}
            y2={100 - r2 * Math.cos(rad)}
            stroke="currentColor"
            strokeWidth={isMajor ? 0.8 : 0.4}
          />
        )
      })}
      {/* N S E W labels */}
      <text x="100" y="20" textAnchor="middle" fontSize="10" fontFamily="serif" fill="currentColor" fontWeight="600">N</text>
      <text x="100" y="188" textAnchor="middle" fontSize="10" fontFamily="serif" fill="currentColor">S</text>
      <text x="185" y="104" textAnchor="middle" fontSize="10" fontFamily="serif" fill="currentColor">E</text>
      <text x="15" y="104" textAnchor="middle" fontSize="10" fontFamily="serif" fill="currentColor">W</text>
    </svg>
  )
}

// ─── Small star / anchor ornament ───────────────────────────────────────────
function StarOrn() {
  return (
    <span className="font-mono text-xs" style={{ color: 'var(--gold)', letterSpacing: '0.1em' }}>
      ✦
    </span>
  )
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${solid ? 'nav-solid' : 'bg-transparent'}`}
      style={{ padding: '0 clamp(24px, 5vw, 80px)' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="font-display text-xl font-semibold tracking-wide" style={{ color: 'var(--cream)', letterSpacing: '0.02em' }}>
          Beckon Recruiting
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {['Services', 'Why Beckon', 'Industries', 'Contact'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="font-body text-sm font-medium transition-colors"
              style={{ color: 'rgba(245,240,232,0.7)', letterSpacing: '0.04em' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.7)')}
            >
              {link}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.82rem' }}>
            Find Top Talent
          </a>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden flex flex-col gap-1.5" onClick={() => setMenuOpen(!menuOpen)}>
          {[0, 1, 2].map(i => (
            <span key={i} className="block w-6 h-px" style={{ background: 'var(--cream)' }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden" style={{ background: 'var(--navy)', borderTop: '1px solid rgba(201,169,110,0.15)', padding: '24px clamp(24px, 5vw, 80px)' }}>
          {['Services', 'Why Beckon', 'Industries', 'Contact'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="block py-3 font-body font-medium"
              style={{ color: 'var(--cream)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a href="#contact" className="btn-primary mt-6 w-full justify-center">Find Top Talent</a>
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative grain overflow-hidden flex flex-col justify-center"
      style={{
        background: 'var(--navy)',
        minHeight: '100vh',
        paddingTop: '120px',
        paddingBottom: '80px',
        padding: '120px clamp(24px, 5vw, 80px) 80px',
      }}
    >
      {/* Compass watermark */}
      <div className="compass-watermark" style={{ color: 'var(--cream)' }}>
        <CompassRose />
      </div>

      {/* Radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(44,158,135,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Eyebrow */}
        <div className="animate-fade-up delay-100 flex items-center gap-3 mb-8">
          <StarOrn />
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--gold)', letterSpacing: '0.14em' }}>
            Clinical & Technical Faculty Placement
          </span>
          <StarOrn />
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up delay-200 font-display font-bold leading-none"
          style={{
            color: 'var(--cream)',
            fontSize: 'clamp(48px, 8vw, 108px)',
            maxWidth: '900px',
            lineHeight: '1.02',
            letterSpacing: '-0.01em',
          }}
        >
          Where Talent
          <br />
          <span style={{ color: 'var(--teal-light)', fontStyle: 'italic' }}>Meets Purpose</span>
          <br />
          in Education
        </h1>

        {/* Subhead */}
        <p
          className="animate-fade-up delay-400"
          style={{
            color: 'var(--text-on-dark)',
            fontSize: 'clamp(16px, 1.8vw, 20px)',
            maxWidth: '560px',
            lineHeight: '1.7',
            marginTop: '28px',
            fontFamily: 'var(--font-body)',
          }}
        >
          Specialized recruiting for clinical and technical faculty in vocational and higher education.
          We connect exceptional educators with institutions that shape the next generation.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-500 flex flex-wrap gap-4 mt-10">
          <a href="#contact" className="btn-primary" data-role="employer">
            Find Top Talent
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a href="#contact" className="btn-outline" data-role="candidate">
            I&apos;m Looking for Work
          </a>
        </div>

        {/* Divider + trust */}
        <div className="animate-fade-up delay-700 flex items-center gap-6 mt-16">
          <div className="gold-rule flex-1" style={{ maxWidth: '48px' }} />
          <div className="flex flex-wrap gap-8">
            {[
              { n: '500+', l: 'Successful Placements' },
              { n: '95%', l: 'Faculty Retention Rate' },
              { n: '100+', l: 'Partner Institutions' },
            ].map(({ n, l }) => (
              <div key={l} className="flex items-center gap-4">
                <span className="font-display font-bold text-2xl" style={{ color: 'var(--teal-light)' }}>{n}</span>
                <span className="font-body text-xs uppercase tracking-wider" style={{ color: 'rgba(245,240,232,0.5)', letterSpacing: '0.08em', maxWidth: '80px', lineHeight: '1.3' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Services ────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    icon: '⬡',
    title: 'Clinical Faculty Recruitment',
    body: 'Nursing instructors, allied health educators, and clinical coordinators with real-world expertise and current licensure.',
  },
  {
    icon: '⬡',
    title: 'Technical Program Staffing',
    body: 'Skilled trades, IT, and engineering technology instructors with current industry credentials and practitioner backgrounds.',
  },
  {
    icon: '⬡',
    title: 'Program Directors & Deans',
    body: 'Leadership placements that ensure program excellence, ABHES and CAAHEP accreditation compliance, and institutional growth.',
  },
  {
    icon: '⬡',
    title: 'Adjunct Faculty Networks',
    body: 'Building flexible, qualified part-time teaching teams drawn directly from local industry professionals.',
  },
  {
    icon: '⬡',
    title: 'Executive Leadership',
    body: 'Senior leadership roles in educational institutions and training centers — VPs, provosts, and academic officers.',
  },
  {
    icon: '⬡',
    title: 'Interim Staffing',
    body: 'Temporary solutions for program launches, expansions, or urgent coverage — credentialed and ready to contribute from day one.',
  },
]

function Services() {
  return (
    <section id="services" style={{ background: 'var(--cream)', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-16" style={{ maxWidth: '560px' }}>
          <div className="flex items-center gap-3 mb-5">
            <StarOrn />
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--teal)', letterSpacing: '0.14em' }}>Services</span>
          </div>
          <h2 className="font-display font-bold" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: 'var(--navy)', lineHeight: '1.1' }}>
            What We Place
          </h2>
          <p className="font-body mt-4" style={{ color: 'var(--muted)', lineHeight: '1.7', fontSize: '1rem' }}>
            We specialize in a focused set of roles. That focus is why we&apos;re better at them than anyone else.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'rgba(13,27,42,0.08)', border: '1px solid rgba(13,27,42,0.08)' }}>
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className={`service-card reveal`}
              style={{
                background: 'var(--cream)',
                padding: '40px 36px',
                borderLeft: i % 3 !== 0 ? '1px solid rgba(13,27,42,0.08)' : undefined,
                borderTop: i >= 3 ? '1px solid rgba(13,27,42,0.08)' : undefined,
                transitionDelay: `${(i % 3) * 80}ms`,
              }}
            >
              <div
                className="w-10 h-10 flex items-center justify-center mb-5"
                style={{ background: 'var(--teal-dim)', borderRadius: '3px' }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 1L11.5 6.5H17L12.5 10L14.5 16L9 12.5L3.5 16L5.5 10L1 6.5H6.5L9 1Z" stroke="var(--teal)" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-display font-semibold mb-3" style={{ fontSize: '1.35rem', color: 'var(--navy)', lineHeight: '1.2' }}>{s.title}</h3>
              <p className="font-body text-sm" style={{ color: 'var(--muted)', lineHeight: '1.7' }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Why Beckon ───────────────────────────────────────────────────────────────
function WhyBeckon() {
  return (
    <section
      id="why-beckon"
      className="grain relative overflow-hidden"
      style={{ background: 'var(--navy)', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)' }}
    >
      {/* Compass faint bg */}
      <div style={{ position: 'absolute', left: '-120px', top: '50%', transform: 'translateY(-50%)', width: '480px', height: '480px', opacity: 0.03, color: 'var(--cream)', pointerEvents: 'none' }}>
        <CompassRose />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal mb-16" style={{ maxWidth: '560px' }}>
          <div className="flex items-center gap-3 mb-5">
            <StarOrn />
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--gold)', letterSpacing: '0.14em' }}>Why Beckon</span>
          </div>
          <h2 className="font-display font-bold" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: 'var(--cream)', lineHeight: '1.1' }}>
            Built Different.<br />On Purpose.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              num: '01',
              title: 'Exclusive Focus',
              body: "We work exclusively on faculty and leadership roles in clinical and technical programs. No generalists. No job boards. Just deep expertise in the niche where your hire actually matters.",
            },
            {
              num: '02',
              title: 'Deep Domain Expertise',
              body: "Our recruiters have direct experience in credentialing, accreditation, and the regulatory landscape of allied health and technical education. We speak your language.",
            },
            {
              num: '03',
              title: 'Practitioner Perspective',
              body: "We've been on both sides of this process — as educators and as program leaders. We know what great actually looks like, not just on paper.",
            },
          ].map(({ num, title, body }, i) => (
            <div key={title} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="font-mono text-5xl font-bold mb-5" style={{ color: 'rgba(201,169,110,0.2)', lineHeight: 1 }}>{num}</div>
              <div className="gold-rule mb-5" style={{ width: '40px' }} />
              <h3 className="font-display font-semibold mb-4" style={{ fontSize: '1.5rem', color: 'var(--cream)', lineHeight: '1.2' }}>{title}</h3>
              <p className="font-body text-sm" style={{ color: 'var(--text-on-dark)', lineHeight: '1.8' }}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Two-Sided CTA ────────────────────────────────────────────────────────────
function TwoSided() {
  return (
    <section style={{ padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)', background: 'var(--cream-dark)' }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-px" style={{ background: 'rgba(13,27,42,0.1)' }}>
        {/* Employer */}
        <div className="reveal-left p-12 lg:p-16" style={{ background: 'var(--navy)' }}>
          <div className="flex items-center gap-3 mb-6">
            <StarOrn />
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--gold)', letterSpacing: '0.14em' }}>For Institutions</span>
          </div>
          <h3 className="font-display font-bold mb-5" style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', color: 'var(--cream)', lineHeight: '1.1' }}>
            Build the Faculty Your Programs Deserve
          </h3>
          <p className="font-body mb-8" style={{ color: 'var(--text-on-dark)', lineHeight: '1.75', fontSize: '1rem' }}>
            Whether you&apos;re filling a critical clinical role or building out an entire program, we bring you credentialed educators who can contribute from day one.
          </p>
          <a href="#contact" className="btn-primary" data-role="employer">
            Request a Search
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>

        {/* Candidate */}
        <div className="reveal-right p-12 lg:p-16" style={{ background: 'var(--cream)' }}>
          <div className="flex items-center gap-3 mb-6">
            <StarOrn />
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--teal)', letterSpacing: '0.14em' }}>For Educators</span>
          </div>
          <h3 className="font-display font-bold mb-5" style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', color: 'var(--navy)', lineHeight: '1.1' }}>
            Find a Role That Matches Your Expertise
          </h3>
          <p className="font-body mb-8" style={{ color: 'var(--muted)', lineHeight: '1.75', fontSize: '1rem' }}>
            Stop applying to generic job boards. We work with institutions that value your credentials, respect your clinical background, and offer roles worth making a move for.
          </p>
          <a href="#contact" className="btn-outline-dark" data-role="candidate">
            Submit Your Profile
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Industries ───────────────────────────────────────────────────────────────
const INDUSTRIES = [
  'Nursing & Allied Health',
  'Dental & Dental Hygiene',
  'Diagnostic Medical Sonography',
  'Surgical Technology',
  'Healthcare Administration',
  'Skilled Trades & Technology',
  'Culinary & Hospitality',
  'Medical Assisting',
]

function Industries() {
  return (
    <section id="industries" style={{ background: 'var(--cream)', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="reveal grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <StarOrn />
              <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--teal)', letterSpacing: '0.14em' }}>Specializations</span>
            </div>
            <h2 className="font-display font-bold mb-6" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: 'var(--navy)', lineHeight: '1.1' }}>
              Industries We Serve
            </h2>
            <p className="font-body" style={{ color: 'var(--muted)', lineHeight: '1.75', fontSize: '1rem', maxWidth: '420px' }}>
              Our placements span the full spectrum of clinical and technical education. If accreditation compliance, clinical hours, or industry credentials matter for the role — we know that space.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-0">
            {INDUSTRIES.map((ind, i) => (
              <div
                key={ind}
                className="reveal flex items-center gap-5 py-4"
                style={{
                  borderBottom: '1px solid rgba(13,27,42,0.1)',
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--teal)' }} />
                <span className="font-display font-semibold text-lg" style={{ color: 'var(--navy)' }}>{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Process ──────────────────────────────────────────────────────────────────
const STEPS = [
  {
    n: '1',
    title: 'Discovery',
    body: "We learn your institution's culture, accreditation requirements, and exactly what \"great\" looks like for your role. No assumptions.",
  },
  {
    n: '2',
    title: 'Search',
    body: 'We tap our exclusive network of credentialed educators — not public job boards. Every candidate is pre-vetted against your specific standards.',
  },
  {
    n: '3',
    title: 'Presentation',
    body: 'You receive a curated shortlist — never more than five candidates — each with our detailed written assessment of fit, credentials, and readiness.',
  },
  {
    n: '4',
    title: 'Placement & Support',
    body: 'We stay engaged through onboarding to ensure the hire sticks. Our 95% retention rate is not an accident.',
  },
]

function Process() {
  return (
    <section
      className="grain relative overflow-hidden"
      style={{ background: 'var(--navy-mid)', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="reveal mb-16 text-center" style={{ maxWidth: '560px', margin: '0 auto 64px' }}>
          <div className="flex items-center justify-center gap-3 mb-5">
            <StarOrn />
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--gold)', letterSpacing: '0.14em' }}>How We Work</span>
            <StarOrn />
          </div>
          <h2 className="font-display font-bold" style={{ fontSize: 'clamp(36px, 5vw, 60px)', color: 'var(--cream)', lineHeight: '1.1' }}>
            The Process
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {STEPS.map(({ n, title, body }, i) => (
            <div key={title} className="reveal relative" style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div
                  className="hidden md:block absolute top-5 right-0 w-1/2"
                  style={{ height: '1px', background: 'linear-gradient(90deg, rgba(201,169,110,0.3), transparent)', transform: 'translateX(50%)' }}
                />
              )}
              <div
                className="w-10 h-10 flex items-center justify-center mb-5 font-display font-bold text-lg"
                style={{ background: 'var(--gold-dim)', border: '1px solid rgba(201,169,110,0.3)', borderRadius: '50%', color: 'var(--gold)' }}
              >
                {n}
              </div>
              <h3 className="font-display font-semibold mb-3" style={{ fontSize: '1.35rem', color: 'var(--cream)', lineHeight: '1.2' }}>{title}</h3>
              <p className="font-body text-sm" style={{ color: 'var(--text-on-dark)', lineHeight: '1.8' }}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [role, setRole] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = role === 'institution' ? 'Search Request from Institution' : 'Candidate Profile Submission'
    const body = `Name: ${form.name}\nEmail: ${form.email}\nRole: ${role}\n\nMessage:\n${form.message}`
    window.location.href = `mailto:contact@beckonrecruiting.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <section id="contact" style={{ background: 'var(--cream)', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="reveal">
            <div className="flex items-center gap-3 mb-5">
              <StarOrn />
              <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--teal)', letterSpacing: '0.14em' }}>Contact</span>
            </div>
            <h2 className="font-display font-bold mb-6" style={{ fontSize: 'clamp(36px, 5vw, 56px)', color: 'var(--navy)', lineHeight: '1.1' }}>
              Let&apos;s Find<br />the Right Fit
            </h2>
            <p className="font-body mb-10" style={{ color: 'var(--muted)', lineHeight: '1.75', fontSize: '1rem' }}>
              Tell us about your search or your background. We&apos;ll be in touch within one business day.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded flex-shrink-0" style={{ background: 'var(--teal-dim)' }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4l6 5 6-5M2 4h12v9H2V4z" stroke="var(--teal)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <a href="mailto:contact@beckonrecruiting.com" className="font-body text-sm" style={{ color: 'var(--navy)' }}>contact@beckonrecruiting.com</a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded flex-shrink-0" style={{ background: 'var(--teal-dim)' }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.5-2-4.5-4.5-4.5zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" stroke="var(--teal)" strokeWidth="1.2" /></svg>
                </div>
                <span className="font-body text-sm" style={{ color: 'var(--navy)' }}>Austin, TX · Serving institutions nationwide</span>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="reveal-right">
            {submitted ? (
              <div
                className="p-10 text-center"
                style={{ background: 'var(--navy)', borderRadius: '6px' }}
              >
                <div className="font-display text-4xl mb-4" style={{ color: 'var(--teal-light)' }}>✓</div>
                <h3 className="font-display font-semibold text-2xl mb-3" style={{ color: 'var(--cream)' }}>Message Sent</h3>
                <p className="font-body text-sm" style={{ color: 'var(--text-on-dark)' }}>We&apos;ll be in touch within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)', letterSpacing: '0.1em' }}>Name</label>
                    <input
                      required
                      type="text"
                      className="form-input"
                      placeholder="Your name"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)', letterSpacing: '0.1em' }}>Email</label>
                    <input
                      required
                      type="email"
                      className="form-input"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)', letterSpacing: '0.1em' }}>I am</label>
                  <select
                    required
                    className="form-input"
                    value={role}
                    onChange={e => setRole(e.target.value)}
                  >
                    <option value="">Select one</option>
                    <option value="institution">An Institution — looking to hire</option>
                    <option value="educator">An Educator — looking for a role</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)', letterSpacing: '0.1em' }}>Message</label>
                  <textarea
                    required
                    rows={5}
                    className="form-input"
                    placeholder={role === 'institution' ? 'Tell us about the role and what great looks like for your program...' : 'Tell us about your background, credentials, and what you\'re looking for...'}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      className="grain relative overflow-hidden"
      style={{ background: 'var(--navy)', padding: 'clamp(48px, 6vw, 80px) clamp(24px, 5vw, 80px)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="gold-rule mb-12" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="font-display font-semibold text-xl mb-2" style={{ color: 'var(--cream)' }}>Beckon Recruiting</div>
            <div className="font-body text-sm" style={{ color: 'rgba(245,240,232,0.4)' }}>Based in Austin, TX · Serving institutions nationwide</div>
          </div>

          <div className="flex flex-wrap gap-8">
            {['Services', 'Why Beckon', 'Industries', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="font-body text-sm transition-colors" style={{ color: 'rgba(245,240,232,0.5)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--cream)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.5)')}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-12">
          <div className="font-mono text-xs" style={{ color: 'rgba(245,240,232,0.3)' }}>
            © {new Date().getFullYear()} Beckon Recruiting. All rights reserved.
          </div>
          <a href="mailto:contact@beckonrecruiting.com" className="font-mono text-xs" style={{ color: 'rgba(245,240,232,0.3)' }}>
            contact@beckonrecruiting.com
          </a>
        </div>
      </div>
    </footer>
  )
}

// ─── Intersection Observer Hook ───────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  useReveal()

  return (
    <main>
      <Nav />
      <Hero />
      <Services />
      <WhyBeckon />
      <TwoSided />
      <Industries />
      <Process />
      <Contact />
      <Footer />
    </main>
  )
}
