'use client'
import { siteConfig } from '@/config/site-config'

export default function Home() {
  return (
    <main style={{ fontFamily: 'var(--body-font)', minHeight: '100vh' }}>
      <HeroFullbleedSection />
      <ServicesSection />
      <PortfolioGridSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterSection />
    </main>
  )
}

function HeroFullbleedSection() {
  return (
    <section style={{ background: '#000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, var(--primary) 0%, #000 70%)', opacity: 0.85 }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at top right, rgba(255,255,255,0.05) 0%, transparent 60%)' }} />
      <div style={{ position: 'relative', textAlign: 'center', maxWidth: 900 }}>
        {siteConfig.logoUrl && <img src={siteConfig.logoUrl} alt={siteConfig.businessName} style={{ height: 80, marginBottom: 40, display: 'inline-block', filter: 'brightness(0) invert(1)' }} />}
        <p style={{ color: 'var(--accent)', letterSpacing: 8, textTransform: 'uppercase', fontSize: 11, marginBottom: 32, fontWeight: 500 }}>
          Est. · {siteConfig.city}, {siteConfig.state}
        </p>
        <h1 style={{ fontSize: 'clamp(48px, 10vw, 96px)', fontWeight: 800, color: '#fff', marginBottom: 32, letterSpacing: '-2px', lineHeight: 1 }}>
          {siteConfig.businessName}
        </h1>
        <p style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', color: 'rgba(255,255,255,0.65)', marginBottom: 56, fontStyle: 'italic', lineHeight: 1.7 }}>
          {siteConfig.tagline}
        </p>
        <a href={'tel:' + siteConfig.phone} style={{ border: '1px solid var(--accent)', color: 'var(--accent)', padding: '18px 56px', borderRadius: 0, fontWeight: 700, textDecoration: 'none', letterSpacing: 4, textTransform: 'uppercase', fontSize: 13, display: 'inline-block' }}>
          Book Consultation
        </a>
      </div>
    </section>
  )
}

function ServicesSection() {
  const services = ["Roof Replacement","Storm Damage Repair","Gutter Installation"]
  const icons = ["🔧","⚡","🏠","✓","📋","🎯"]
  return (
    <section id="services" style={{ padding: '100px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p style={{ textAlign: 'center', color: 'var(--primary)', fontSize: 13, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>What We Do</p>
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, textAlign: 'center', color: '#0f172a', marginBottom: 16 }}>Our Services</h2>
        <p style={{ textAlign: 'center', color: '#64748b', fontSize: 18, marginBottom: 64, maxWidth: 560, margin: '0 auto 64px' }}>
          Expert contractor_roofing services in Denver, CO
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
          {services.map((service: string, i: number) => (
            <div key={service} style={{ padding: '40px 32px', background: '#f8fafc', borderRadius: 16, borderTop: '4px solid var(--primary)', transition: 'transform 0.2s' }}>
              <div style={{ fontSize: 40, marginBottom: 20 }}>{icons[i % icons.length]}</div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 12 }}>{service}</h3>
              <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.7 }}>Professional {service.toLowerCase()} with guaranteed quality and satisfaction.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PortfolioGridSection() {
  const images = ["https://picsum.photos/seed/contractor_roofing1/600/400","https://picsum.photos/seed/contractor_roofing2/600/400","https://picsum.photos/seed/contractor_roofing3/600/400","https://picsum.photos/seed/contractor_roofing4/600/400","https://picsum.photos/seed/contractor_roofing5/600/400","https://picsum.photos/seed/contractor_roofing6/600/400"]
  return (
    <section id="portfolio" style={{ padding: '100px 24px', background: '#0f172a' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ textAlign: 'center', color: 'var(--accent)', fontSize: 13, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>Our Work</p>
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, textAlign: 'center', color: '#fff', marginBottom: 64 }}>Portfolio</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
          {images.map((src: string, i: number) => (
            <div key={i} style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: 12, position: 'relative' }}>
              <img src={src} alt={'Project ' + (i + 1)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const reviews = [
    { name: 'Sarah M.', location: 'Denver', text: 'Summit Roofing Co exceeded every expectation. Professional, timely, and the results were outstanding. Highly recommend!', stars: 5 },
    { name: 'James D.', location: 'Denver', text: 'Best in the business. Quick response, fair pricing, and top-quality work. We will definitely use them again.', stars: 5 },
    { name: 'Maria L.', location: 'Denver', text: 'Incredible service from start to finish. The team was professional and the final result was exactly what we wanted.', stars: 5 },
  ]
  return (
    <section style={{ padding: '100px 24px', background: 'var(--primary)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p style={{ textAlign: 'center', color: 'var(--accent)', fontSize: 13, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>Testimonials</p>
        <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, textAlign: 'center', color: '#fff', marginBottom: 64 }}>What Our Clients Say</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
          {reviews.map((review, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 20, padding: '40px 36px', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}>
              <div style={{ fontSize: 20, marginBottom: 20, letterSpacing: 2 }}>{'⭐'.repeat(review.stars)}</div>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, lineHeight: 1.8, fontStyle: 'italic', marginBottom: 28 }}>"{review.text}"</p>
              <div>
                <p style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 15 }}>{review.name}</p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" style={{ padding: '100px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 80 }}>
        <div>
          <p style={{ color: 'var(--primary)', fontSize: 13, fontWeight: 600, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 16 }}>Contact</p>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 700, color: '#0f172a', marginBottom: 24, lineHeight: 1.2 }}>Get In Touch</h2>
          <p style={{ color: '#64748b', fontSize: 18, lineHeight: 1.7, marginBottom: 48 }}>Ready to get started? Reach out today for your free consultation.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <a href={'tel:' + siteConfig.phone} style={{ color: '#0f172a', fontSize: 20, fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ background: 'var(--primary)', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📞</span>
              {siteConfig.phone}
            </a>
            <a href={'mailto:' + siteConfig.email} style={{ color: '#0f172a', fontSize: 18, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ background: 'var(--secondary)', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>✉️</span>
              {siteConfig.email}
            </a>
            <p style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 12, fontSize: 16 }}>
              <span style={{ background: '#f1f5f9', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📍</span>
              {siteConfig.city}, {siteConfig.state}
            </p>
          </div>
        </div>
        <div>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 16 }} onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" style={{ padding: '16px 20px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 16, outline: 'none', fontFamily: 'inherit' }} />
            <input type="email" placeholder="Email Address" style={{ padding: '16px 20px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 16, outline: 'none', fontFamily: 'inherit' }} />
            <input type="tel" placeholder="Phone Number" style={{ padding: '16px 20px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 16, outline: 'none', fontFamily: 'inherit' }} />
            <textarea placeholder="Tell us about your project..." rows={4} style={{ padding: '16px 20px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 16, resize: 'vertical', outline: 'none', fontFamily: 'inherit' }} />
            <button type="submit" style={{ background: 'var(--primary)', color: '#fff', padding: '18px 32px', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 18, cursor: 'pointer' }}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function FooterSection() {
  const services = ["Roof Replacement","Storm Damage Repair","Gutter Installation"]
  return (
    <footer style={{ background: '#020617', padding: '72px 24px 40px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 56, marginBottom: 56 }}>
          <div>
            {siteConfig.logoUrl && <img src={siteConfig.logoUrl} alt={siteConfig.businessName} style={{ height: 40, marginBottom: 16, display: 'block', filter: 'brightness(0) invert(1)', opacity: 0.9 }} />}
            <h3 style={{ color: '#fff', fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{siteConfig.businessName}</h3>
            <p style={{ color: '#64748b', lineHeight: 1.7, fontSize: 15 }}>{siteConfig.tagline}</p>
            <p style={{ color: '#475569', marginTop: 16, fontSize: 14 }}>{siteConfig.city}, {siteConfig.state}</p>
          </div>
          <div>
            <h4 style={{ color: '#94a3b8', fontWeight: 600, marginBottom: 20, textTransform: 'uppercase', letterSpacing: 2, fontSize: 11 }}>Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {services.map((s: string) => (
                <li key={s}><a href="#services" style={{ color: '#64748b', textDecoration: 'none', fontSize: 15, transition: 'color 0.2s' }}>{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#94a3b8', fontWeight: 600, marginBottom: 20, textTransform: 'uppercase', letterSpacing: 2, fontSize: 11 }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href={'tel:' + siteConfig.phone} style={{ color: '#64748b', textDecoration: 'none', fontSize: 15 }}>{siteConfig.phone}</a>
              <a href={'mailto:' + siteConfig.email} style={{ color: '#64748b', textDecoration: 'none', fontSize: 15 }}>{siteConfig.email}</a>
              <p style={{ color: '#64748b', fontSize: 15 }}>{siteConfig.city}, {siteConfig.state}</p>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: 32, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ color: '#334155', fontSize: 14 }}>© {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.</p>
          <p style={{ color: '#334155', fontSize: 14 }}>{siteConfig.city}, {siteConfig.state}</p>
        </div>
      </div>
    </footer>
  )
}
