import { useEffect, useRef, useState } from 'react'

// ─── Scroll Animation Hook ──────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return [ref, inView]
}

// ─── Navbar ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Games', 'Movies', 'Arcade', 'Events', 'Contact']

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0b0b1f]/95 backdrop-blur-md shadow-xl shadow-black/40 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl">🕹️</span>
          <span className="font-display text-2xl">
            <span className="text-[#E91E8C]">Pixel</span>
            <span className="text-white"> Vault</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-gray-400 hover:text-[#00D4FF] text-sm font-medium transition-colors duration-200"
            >
              {l}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#E91E8C] hover:bg-[#ff2d9b] text-white font-bold text-sm rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-[#E91E8C]/30 hover:-translate-y-0.5"
        >
          🎉 Book a Party
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-200 origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-200 origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0b0b1f]/98 backdrop-blur-md border-t border-[#1e1e45] px-6 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-[#00D4FF] font-medium py-1 transition-colors"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-5 py-3 bg-[#E91E8C] text-white font-bold rounded-xl text-center"
          >
            🎉 Book a Party
          </a>
        </div>
      </div>
    </nav>
  )
}

// ─── Arcade Illustration ────────────────────────────────────────────────────
function ArcadeIllustration() {
  return (
    <div className="relative flex items-center justify-center select-none py-8">
      {/* Glow blobs */}
      <div className="absolute w-72 h-72 bg-[#E91E8C] rounded-full blur-[120px] opacity-15" />
      <div className="absolute w-52 h-52 bg-[#00D4FF] rounded-full blur-[100px] opacity-10 translate-x-16 translate-y-10" />

      {/* Cabinet */}
      <div className="relative animate-float z-10">
        <div className="w-60 bg-gradient-to-b from-[#1a0a30] to-[#0d051e] rounded-[2rem_2rem_1rem_1rem] border-4 border-[#2d1a50] shadow-2xl overflow-hidden">

          {/* Marquee */}
          <div className="bg-gradient-to-r from-[#E91E8C] via-[#FFD700] to-[#00D4FF] p-0.5">
            <div className="bg-[#0d051e] py-2.5 text-center">
              <span className="font-display text-sm tracking-[0.25em] bg-gradient-to-r from-[#E91E8C] to-[#00D4FF] bg-clip-text text-transparent">
                PIXEL VAULT
              </span>
            </div>
          </div>

          {/* Screen */}
          <div className="p-4">
            <div className="bg-black rounded-xl border-2 border-[#00D4FF]/40 p-3 relative overflow-hidden min-h-[130px] flex items-center justify-center">
              <div className="scanlines absolute inset-0 pointer-events-none" />
              <div className="relative text-center">
                <div className="text-4xl mb-2">👾</div>
                <div className="font-mono text-[#00D4FF] text-xs mb-2 animate-pulse">
                  HI-SCORE 99999
                </div>
                <div className="flex justify-center gap-3 mb-2">
                  {['👾', '🚀', '⭐', '👾'].map((e, i) => (
                    <span key={i} className="text-base">{e}</span>
                  ))}
                </div>
                <div className="font-mono text-[#FFD700] text-[11px] animate-pulse">
                  ▶ INSERT COIN ◀
                </div>
                <div className="font-mono text-[#E91E8C] text-[10px] mt-1">
                  PLAYER 1 UP
                </div>
              </div>
            </div>
          </div>

          {/* Speaker grille */}
          <div className="px-5 mb-3 flex justify-between">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col gap-1">
                {[0, 1, 2].map((j) => (
                  <div key={j} className="w-1 h-1 rounded-full bg-[#2d1a50]" />
                ))}
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="bg-[#13102a] px-6 py-4 flex items-center justify-between border-t border-[#1e1e45]">
            {/* D-pad */}
            <div className="relative w-10 h-10">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3 bg-[#2a1a4a] rounded-sm" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 bg-[#2a1a4a] rounded-sm" />
            </div>
            {/* Buttons */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#E91E8C] shadow-[0_0_10px_#E91E8C80]" />
              <div className="w-5 h-5 rounded-full bg-[#FFD700] shadow-[0_0_10px_#FFD70080] -translate-y-1.5" />
              <div className="w-5 h-5 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF80]" />
            </div>
          </div>

          {/* Coin slot */}
          <div className="flex justify-center pb-5 pt-1">
            <div className="w-14 h-1.5 bg-[#1e1e45] rounded-full border border-[#2d1a50]" />
          </div>
        </div>

        {/* Floating items */}
        <div
          className="absolute -right-10 top-8 bg-[#1a0a30] border border-[#E91E8C]/30 rounded-xl p-2.5 shadow-lg rotate-12 animate-float-slow"
          style={{ animationDelay: '0.5s' }}
        >
          <span className="text-2xl">📼</span>
        </div>
        <div
          className="absolute -left-12 bottom-24 bg-[#1a0a30] border border-[#00D4FF]/30 rounded-xl p-2.5 shadow-lg -rotate-6 animate-float-slower"
          style={{ animationDelay: '1s' }}
        >
          <span className="text-2xl">🎮</span>
        </div>
        <div
          className="absolute -right-8 bottom-8 bg-[#1a0a30] border border-[#FFD700]/30 rounded-xl p-2.5 shadow-lg rotate-6 animate-float"
          style={{ animationDelay: '0.25s' }}
        >
          <span className="text-2xl">🎬</span>
        </div>
      </div>
    </div>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="games" className="min-h-screen bg-[#0b0b1f] relative overflow-hidden flex items-center pt-20">
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#E91E8C33 1px, transparent 1px), linear-gradient(90deg, #E91E8C33 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Glow orbs */}
      <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-[#E91E8C] rounded-full blur-[200px] opacity-[0.08]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#00D4FF] rounded-full blur-[180px] opacity-[0.07]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#E91E8C]/10 border border-[#E91E8C]/30 rounded-full px-4 py-1.5 text-sm text-[#E91E8C] font-semibold mb-6">
              <span className="w-2 h-2 bg-[#E91E8C] rounded-full animate-pulse" />
              Now Open — Walk-ins Welcome
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] text-white leading-[1.1] mb-6">
              Your Retro{' '}
              <span className="bg-gradient-to-r from-[#E91E8C] to-[#00D4FF] bg-clip-text text-transparent">
                Gaming
              </span>{' '}
              HQ Awaits
            </h1>

            <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-xl">
              Thousands of classic games, VHS & DVD movies, and a full retro arcade — all under one roof.
              Shop, play, and party like it's 1985.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E91E8C] hover:bg-[#ff2d9b] text-white font-bold text-lg rounded-2xl transition-all duration-200 hover:shadow-2xl hover:shadow-[#E91E8C]/40 hover:-translate-y-1 active:translate-y-0"
              >
                🎉 Book a Party
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold text-lg rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-200"
              >
                Explore the Shop →
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { num: '5,000+', label: 'Retro Games' },
                { num: '10,000+', label: 'VHS & DVDs' },
                { num: '12', label: 'Arcade Units' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="font-display text-2xl text-white">{num}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Illustration */}
          <div className="flex justify-center lg:justify-end">
            <ArcadeIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Social Proof ────────────────────────────────────────────────────────────
function SocialProof() {
  const [ref, inView] = useInView()

  const brands = [
    { name: 'Nintendo', icon: '🎮' },
    { name: 'Sega', icon: '🕹️' },
    { name: 'Atari', icon: '👾' },
    { name: 'PlayStation', icon: '🎯' },
    { name: 'Neo·Geo', icon: '⚡' },
    { name: 'Bandai', icon: '🌟' },
  ]

  return (
    <section className="py-16 bg-[#0e0e24] border-y border-[#1e1e45]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <p className="text-center text-xs font-bold text-gray-600 uppercase tracking-[0.2em] mb-8">
          Systems & Brands We Buy, Sell &amp; Trade
        </p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {brands.map(({ name, icon }) => (
            <div
              key={name}
              className="flex items-center gap-2 px-5 py-3 bg-[#13132a] rounded-xl border border-[#1e1e45] hover:border-[#3a3a70] hover:-translate-y-0.5 transition-all duration-200 cursor-default"
            >
              <span className="text-xl">{icon}</span>
              <span className="font-display text-base text-gray-300">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Features ────────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, color, delay }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`group p-6 bg-[#13132a] rounded-2xl border border-[#1e1e45] hover:border-[#2d2d60] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl cursor-default ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${color}20`, boxShadow: `0 0 20px ${color}18` }}
      >
        {icon}
      </div>
      <h3 className="font-display text-xl text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}

function Features() {
  const [ref, inView] = useInView()

  const items = [
    {
      icon: '🕹️',
      title: 'Retro Arcade',
      desc: 'Play 12+ fully-restored stand-up arcade cabinets — from Pac-Man to Street Fighter II.',
      color: '#E91E8C',
    },
    {
      icon: '📼',
      title: '10,000+ Movies',
      desc: "Browse our massive VHS and DVD library. 80s cult classics, horror gems, and blockbusters you can't find on streaming.",
      color: '#00D4FF',
    },
    {
      icon: '🎮',
      title: '5,000+ Retro Games',
      desc: 'NES, SNES, N64, Sega Genesis, Game Boy, PlayStation, and more — we carry it all in one place.',
      color: '#FFD700',
    },
    {
      icon: '🎉',
      title: 'Party Packages',
      desc: 'Book the arcade for birthdays, corporate events, or a legendary game night with your crew.',
      color: '#00FF87',
    },
    {
      icon: '💰',
      title: 'Buy, Sell & Trade',
      desc: 'Got old games collecting dust? Bring them in for cash or store credit toward your next haul.',
      color: '#E91E8C',
    },
    {
      icon: '🏆',
      title: 'Tournaments & Events',
      desc: 'Weekly game nights, monthly tournaments, and special pop-up events. Everyone is welcome.',
      color: '#00D4FF',
    },
  ]

  return (
    <section id="features" className="py-28 bg-[#0b0b1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block text-[#E91E8C] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            What We Offer
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
            Everything a Gamer Could Want
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We're not just a store — we're your hometown retro gaming destination.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <FeatureCard key={item.title} {...item} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ────────────────────────────────────────────────────────────
function TestimonialCard({ quote, name, title, avatar, delay }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`p-6 bg-[#13132a] rounded-2xl border border-[#1e1e45] hover:border-[#E91E8C]/25 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#E91E8C]/8 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex text-[#FFD700] text-sm mb-4">{'★★★★★'}</div>
      <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{quote}"</p>
      <div className="flex items-center gap-3 pt-4 border-t border-[#1e1e45]">
        <div className="w-10 h-10 bg-[#1e1e45] rounded-full flex items-center justify-center text-xl flex-shrink-0">
          {avatar}
        </div>
        <div>
          <div className="text-white font-semibold text-sm">{name}</div>
          <div className="text-gray-500 text-xs">{title}</div>
        </div>
      </div>
    </div>
  )
}

function Testimonials() {
  const [ref, inView] = useInView()

  const testimonials = [
    {
      quote:
        "We booked the arcade for my son's 10th birthday and it was the most epic party we've ever thrown. The staff set everything up perfectly and the kids did not want to leave!",
      name: 'Sarah M.',
      title: 'Mom of 3 · Party Booking Customer',
      avatar: '👩‍👦',
    },
    {
      quote:
        "I've been collecting retro games for 15 years and this is hands down the best shop I've ever walked into. Their selection of Japanese imports is wild. I come in every weekend.",
      name: 'Marcus T.',
      title: 'Retro Game Collector · Regular Since 2019',
      avatar: '🧑‍🦱',
    },
    {
      quote:
        'Honestly the coolest date spot in the city. We spent two hours playing Mortal Kombat and left with a bag of VHS tapes. Already planning our next visit.',
      name: 'Jess & Ryan K.',
      title: 'Regulars Since 2022',
      avatar: '👫',
    },
  ]

  return (
    <section id="events" className="py-28 bg-[#0e0e24] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#E91E8C] rounded-full blur-[200px] opacity-[0.05]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block text-[#00D4FF] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Customer Love
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
            Don't Just Take Our Word For It
          </h2>
          <div className="flex justify-center text-[#FFD700] text-xl gap-1">
            {'★★★★★'}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} delay={i * 130} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA Banner ──────────────────────────────────────────────────────────────
function CTABanner() {
  const [ref, inView] = useInView()

  return (
    <section className="py-24 bg-[#0b0b1f] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#E91E8C]/8 via-transparent to-[#00D4FF]/8" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff11 1px, transparent 1px), linear-gradient(90deg, #ffffff11 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-4 sm:px-6 text-center transition-all duration-700 ${
          inView ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8'
        }`}
      >
        <div className="text-6xl mb-6">🎮</div>
        <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
          Ready to Level Up Your Next Event?
        </h2>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          Book our private arcade for your next birthday, corporate event, or game night.
          We handle everything — you just show up and play.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-10 py-5 bg-[#E91E8C] hover:bg-[#ff2d9b] text-white font-bold text-xl rounded-2xl transition-all duration-200 hover:shadow-2xl hover:shadow-[#E91E8C]/40 hover:-translate-y-1 active:translate-y-0 animate-pulse-glow"
        >
          🎉 Book a Party
        </a>
      </div>
    </section>
  )
}

// ─── Contact ─────────────────────────────────────────────────────────────────
function Contact() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const inputClass =
    'w-full px-4 py-3.5 bg-[#13132a] border border-[#1e1e45] rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:border-[#E91E8C] focus:ring-2 focus:ring-[#E91E8C]/20 transition-all duration-200'

  return (
    <section id="contact" className="py-28 bg-[#0e0e24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`max-w-2xl mx-auto transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-12">
            <span className="inline-block text-[#FFD700] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
              Let's Make Something Awesome
            </h2>
            <p className="text-gray-400">
              Questions about a party, looking for a specific game, or just want to say hi?
              Drop us a message and we'll get back to you fast.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Player One"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell us about your event, ask about a specific game or movie, or anything else on your mind..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#E91E8C] hover:bg-[#ff2d9b] text-white font-bold text-lg rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#E91E8C]/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              {sent ? '✅ Message Sent! We\'ll be in touch soon.' : 'Send Message →'}
            </button>
          </form>

          {/* Store info */}
          <div className="mt-10 grid sm:grid-cols-3 gap-4 pt-8 border-t border-[#1e1e45]">
            {[
              { icon: '📍', label: 'Find Us', value: '123 Pixel Lane, Arcade City, CA 90210' },
              { icon: '📞', label: 'Call Us', value: '(555) 428-GAME' },
              { icon: '🕐', label: 'Hours', value: 'Mon – Sun: 11am – 10pm' },
            ].map(({ icon, label, value }) => (
              <div
                key={label}
                className="text-center p-4 bg-[#13132a] rounded-xl border border-[#1e1e45] hover:border-[#2d2d60] transition-colors"
              >
                <div className="text-2xl mb-1">{icon}</div>
                <div className="text-[10px] text-gray-600 uppercase font-bold tracking-wider mb-1">{label}</div>
                <div className="text-sm text-gray-400">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const columns = [
    {
      heading: 'Shop',
      links: ['Retro Games', 'VHS Movies', 'DVD Movies', 'Consoles', 'Accessories'],
    },
    {
      heading: 'Experiences',
      links: ['Arcade', 'Party Packages', 'Tournaments', 'Game Nights', 'Gift Cards'],
    },
    {
      heading: 'Company',
      links: ['Our Story', 'Blog', 'Press', 'Careers', 'Contact'],
    },
  ]

  const socials = [
    { icon: '📘', label: 'Facebook' },
    { icon: '📸', label: 'Instagram' },
    { icon: '🐦', label: 'Twitter / X' },
    { icon: '▶️', label: 'YouTube' },
    { icon: '🎮', label: 'Discord' },
  ]

  return (
    <footer className="bg-[#070712] border-t border-[#1e1e45] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🕹️</span>
              <span className="font-display text-2xl">
                <span className="text-[#E91E8C]">Pixel</span>
                <span className="text-white"> Vault</span>
              </span>
            </a>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Your hometown retro gaming destination. Games, movies, and memories — since 2018.
            </p>
            <div className="flex gap-2 flex-wrap">
              {socials.map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-[#13132a] rounded-lg border border-[#1e1e45] flex items-center justify-center text-sm hover:border-[#E91E8C]/40 hover:bg-[#1e1e45] transition-all duration-200 hover:-translate-y-0.5"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {columns.map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="text-white text-xs font-bold uppercase tracking-[0.15em] mb-5">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 text-sm hover:text-gray-300 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[#1e1e45] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-sm">
            © 2025 Pixel Vault LLC. All rights reserved. Made with 🎮 and nostalgia.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-700 text-sm hover:text-gray-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-[#0b0b1f] min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
    </div>
  )
}
