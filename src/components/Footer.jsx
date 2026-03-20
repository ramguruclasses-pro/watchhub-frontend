import { Link } from 'react-router-dom'
import { useState } from 'react'

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  const footerLinks = {
    Shop: [
      { label: 'Smart Watches',   path: '/shop?category=smart' },
      { label: 'Analog Watches',  path: '/shop?category=analog' },
      { label: 'Luxury Watches',  path: '/shop?category=luxury' },
      { label: 'Sport Watches',   path: '/shop?category=sport' },
      { label: 'Wall Clocks',     path: '/shop?category=wall' },
    ],
    Account: [
      { label: 'My Orders',    path: '/user/dashboard' },
      { label: 'My Wishlist',  path: '/user/dashboard' },
      { label: 'My Account',   path: '/user/dashboard' },
      { label: 'Track Order',  path: '/user/dashboard' },
    ],
    Company: [
      { label: 'About Us',     path: '/about' },
      { label: 'Contact Us',   path: '/contact' },
      { label: 'Blog',         path: '/blog' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms of Use', path: '/terms' },
    ],
  }

  const socialLinks = [
    {
      label: 'Facebook',
      href: '#',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: '#',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
        </svg>
      ),
    },
    {
      label: 'Twitter / X',
      href: '#',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: '#',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
        </svg>
      ),
    },
  ]

  return (
    <footer style={{
      background: '#0d0d0d',
      borderTop: '1px solid rgba(212,175,55,0.15)',
      marginTop: 'auto',
    }}>

      {/* ── Top Gold Strip ── */}
      <div style={{
        height: '3px',
        background: 'linear-gradient(90deg, transparent, var(--gold-primary), var(--gold-light), var(--gold-primary), transparent)',
      }} />

      {/* ── Main Footer Content ── */}
      <div className="container-watch py-16">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '3rem',
        }}>

          {/* ── Brand Column ── */}
          <div style={{ gridColumn: 'span 1' }}>
            {/* Logo */}
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '20px', textDecoration: 'none' }}>
              <div style={{
                width: '40px', height: '40px',
                border: '2px solid var(--gold-primary)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--gold-subtle)',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="var(--gold-primary)" strokeWidth="1.8"
                  strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8"/>
                  <polyline points="12 8 12 12 14.5 14.5"/>
                  <line x1="10" y1="4" x2="14" y2="4"/>
                  <line x1="10" y1="20" x2="14" y2="20"/>
                </svg>
              </div>
              <div>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: '0.04em',
                  lineHeight: 1,
                }}>
                  Watch<span style={{ color: 'var(--gold-primary)' }}>Hub</span>
                </div>
                <div style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  marginTop: '2px',
                }}>
                  Luxury Timepieces
                </div>
              </div>
            </Link>

            {/* Tagline */}
            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              lineHeight: 1.7,
              marginBottom: '20px',
              maxWidth: '220px',
            }}>
              Crafting timeless elegance since 2020. Your destination for premium watches worldwide.
            </p>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: '36px', height: '36px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-default)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-muted)',
                    transition: 'all 0.2s ease',
                    background: 'transparent',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--gold-primary)'
                    e.currentTarget.style.borderColor = 'var(--border-gold)'
                    e.currentTarget.style.background = 'var(--gold-subtle)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--text-muted)'
                    e.currentTarget.style.borderColor = 'var(--border-default)'
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Link Columns ── */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold-primary)',
                marginBottom: '16px',
              }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--gold-primary)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                    >
                      <span style={{
                        width: '4px', height: '4px',
                        borderRadius: '50%',
                        background: 'var(--gold-dark)',
                        display: 'inline-block',
                        flexShrink: 0,
                      }}/>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ── Newsletter Column ── */}
          <div>
            <h4 style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--gold-primary)',
              marginBottom: '16px',
            }}>
              Newsletter
            </h4>
            <p style={{
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
              marginBottom: '16px',
            }}>
              Get exclusive deals and new arrivals straight to your inbox.
            </p>

            {subscribed ? (
              <div style={{
                padding: '12px 16px',
                borderRadius: '8px',
                background: 'rgba(212,175,55,0.1)',
                border: '1px solid var(--border-gold)',
                fontSize: '0.82rem',
                color: 'var(--gold-primary)',
              }}>
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="input-field"
                  style={{ fontSize: '0.82rem' }}
                />
                <button type="submit" className="btn-gold" style={{ fontSize: '0.82rem', padding: '10px' }}>
                  Subscribe
                </button>
              </form>
            )}

            {/* Trust badges */}
            <div style={{
              marginTop: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}>
              {[
                { icon: '🔒', text: 'Secure Payments' },
                { icon: '🚚', text: 'Free Shipping over $100' },
                { icon: '↩', text: '30-Day Returns' },
              ].map(({ icon, text }) => (
                <div key={text} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                }}>
                  <span style={{ fontSize: '14px' }}>{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div style={{
        borderTop: '1px solid var(--border-default)',
        padding: '16px 0',
      }}>
        <div className="container-watch" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} WatchHub. All rights reserved.
          </p>

          {/* Payment icons text */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            fontSize: '0.72rem', color: 'var(--text-muted)',
          }}>
            <span>We accept:</span>
            {['VISA', 'MC', 'AMEX', 'UPI'].map(p => (
              <span key={p} style={{
                padding: '2px 6px',
                borderRadius: '4px',
                border: '1px solid var(--border-default)',
                fontSize: '0.68rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.05em',
              }}>
                {p}
              </span>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--gold-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
          </button>
        </div>
      </div>

    </footer>
  )
}

export default Footer