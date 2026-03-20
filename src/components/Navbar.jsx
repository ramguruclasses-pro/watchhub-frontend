import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

function Navbar({ onLoginClick }) {
  const { isLoggedIn, isAdmin, user, logout } = useAuth()
  const { cartCount } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  const [scrolled,       setScrolled]       = useState(false)
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [userMenuOpen,   setUserMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setUserMenuOpen(false)
  }, [location.pathname])

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/')
    setUserMenuOpen(false)
  }

  // ✅ FIX: admin -> /admin, user -> /user/dashboard
  const handleDashboard = () => {
    navigate(isAdmin ? '/admin' : '/user/dashboard')
    setUserMenuOpen(false)
  }

  return (
    <>
      <nav
        style={{
          background: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.85)',
          borderBottom: '1px solid',
          borderColor: scrolled ? 'rgba(212,175,55,0.25)' : 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          transition: 'all 0.3s ease',
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          height: scrolled ? '64px' : '72px',
        }}
      >
        <div className="container-watch h-full flex items-center justify-between">

          {/* ── LEFT: Logo ── */}
          <Link to="/" className="flex items-center gap-3 group" style={{ textDecoration: 'none' }}>
            <div style={{
              width: '36px', height: '36px',
              border: '2px solid var(--gold-primary)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s ease',
              background: 'var(--gold-subtle)',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="var(--gold-primary)" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8"/>
                <polyline points="12 8 12 12 14.5 14.5"/>
                <line x1="10" y1="4" x2="14" y2="4"/>
                <line x1="10" y1="20" x2="14" y2="20"/>
              </svg>
            </div>
            <div>
              <span style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}>
                Watch<span style={{ color: 'var(--gold-primary)' }}>Hub</span>
              </span>
              <div style={{
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginTop: '1px',
              }}>
                Luxury Timepieces
              </div>
            </div>
          </Link>

          {/* ── CENTER: Nav Links (desktop) ── */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { label: 'Home',       path: '/' },
              { label: 'Shop',       path: '/shop' },
              { label: 'Contact Us', path: '/contact' },
            ].map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.875rem',
                  fontWeight: isActive(path) ? 500 : 400,
                  color: isActive(path) ? 'var(--gold-primary)' : 'var(--text-secondary)',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                  textDecoration: 'none',
                  background: isActive(path) ? 'var(--gold-subtle)' : 'transparent',
                }}
                onMouseEnter={e => {
                  if (!isActive(path)) {
                    e.currentTarget.style.color = 'var(--gold-primary)'
                    e.currentTarget.style.background = 'var(--gold-subtle)'
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive(path)) {
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                {label}
                {isActive(path) && (
                  <span style={{
                    position: 'absolute',
                    bottom: '4px', left: '50%',
                    transform: 'translateX(-50%)',
                    width: '16px', height: '2px',
                    background: 'var(--gold-primary)',
                    borderRadius: '1px',
                  }} />
                )}
              </Link>
            ))}

            {/* ✅ NEW: Admin Panel link — sirf admin ke liye */}
            {isLoggedIn && isAdmin && (
              <Link
                to="/admin"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: location.pathname.startsWith('/admin') ? '#0a0a0a' : 'var(--gold-primary)',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                  background: location.pathname.startsWith('/admin') ? 'var(--gold-primary)' : 'var(--gold-subtle)',
                  border: '1px solid var(--border-gold)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--gold-primary)'
                  e.currentTarget.style.color = '#0a0a0a'
                }}
                onMouseLeave={e => {
                  if (!location.pathname.startsWith('/admin')) {
                    e.currentTarget.style.background = 'var(--gold-subtle)'
                    e.currentTarget.style.color = 'var(--gold-primary)'
                  }
                }}
              >
                ▣ Admin Panel
              </Link>
            )}
          </div>

          {/* ── RIGHT: Cart + Auth ── */}
          <div className="flex items-center gap-2">

            {/* Cart icon */}
            <Link to="/cart" style={{ position: 'relative', display: 'inline-flex', padding: '8px' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke={isActive('/cart') ? 'var(--gold-primary)' : 'var(--text-secondary)'}
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                style={{ transition: 'stroke 0.2s' }}>
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '2px', right: '2px',
                  minWidth: '18px', height: '18px',
                  background: 'var(--gold-primary)',
                  color: '#0a0a0a',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  borderRadius: '9px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '0 4px',
                }}>
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* Wishlist icon */}
            {isLoggedIn && (
              <Link to="/user/dashboard" style={{ display: 'inline-flex', padding: '8px' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke="var(--text-secondary)" strokeWidth="1.8"
                  strokeLinecap="round" strokeLinejoin="round"
                  style={{ transition: 'stroke 0.2s' }}
                  onMouseEnter={e => e.currentTarget.setAttribute('stroke','var(--gold-primary)')}
                  onMouseLeave={e => e.currentTarget.setAttribute('stroke','var(--text-secondary)')}>
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                </svg>
              </Link>
            )}

            {/* Auth: not logged in */}
            {!isLoggedIn && (
              <button
                onClick={onLoginClick}
                className="btn-outline"
                style={{ padding: '8px 20px', fontSize: '0.8rem' }}
              >
                Login / Register
              </button>
            )}

            {/* Auth: logged in — user menu */}
            {isLoggedIn && (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setUserMenuOpen(p => !p)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-gold)',
                    background: 'var(--gold-subtle)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    width: '28px', height: '28px',
                    borderRadius: '50%',
                    background: 'var(--gold-primary)',
                    color: '#0a0a0a',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700,
                  }}>
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-primary)',
                    maxWidth: '80px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {user?.name?.split(' ')[0]}
                  </span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                    stroke="var(--text-muted)" strokeWidth="2"
                    style={{ transform: userMenuOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>

                {/* Dropdown */}
                {userMenuOpen && (
                  <div style={{
                    position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                    width: '200px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-gold)',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-gold)',
                    zIndex: 100,
                  }}>
                    {/* User info */}
                    <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-default)' }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                        {user?.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {isAdmin ? '⚙ Admin' : '👤 Customer'}
                      </div>
                    </div>

                    {/* Menu items */}
                    {[
                      { label: isAdmin ? '▣ Admin Dashboard' : 'My Dashboard', action: handleDashboard },
                      { label: 'My Orders',   action: () => { navigate('/user/dashboard'); setUserMenuOpen(false) } },
                      { label: 'My Wishlist', action: () => { navigate('/user/dashboard'); setUserMenuOpen(false) } },
                    ].map(({ label, action }) => (
                      <button
                        key={label}
                        onClick={action}
                        style={{
                          width: '100%', textAlign: 'left',
                          padding: '10px 16px',
                          fontSize: '0.82rem',
                          color: label.includes('Admin') ? 'var(--gold-primary)' : 'var(--text-secondary)',
                          background: label.includes('Admin') ? 'var(--gold-subtle)' : 'transparent',
                          border: 'none', cursor: 'pointer',
                          transition: 'all 0.15s',
                          display: 'block',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = 'var(--gold-subtle)'
                          e.currentTarget.style.color = 'var(--gold-primary)'
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = label.includes('Admin') ? 'var(--gold-subtle)' : 'transparent'
                          e.currentTarget.style.color = label.includes('Admin') ? 'var(--gold-primary)' : 'var(--text-secondary)'
                        }}
                      >
                        {label}
                      </button>
                    ))}

                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      style={{
                        width: '100%', textAlign: 'left',
                        padding: '10px 16px',
                        fontSize: '0.82rem',
                        color: '#f87171',
                        background: 'transparent',
                        border: 'none',
                        borderTop: '1px solid var(--border-default)',
                        cursor: 'pointer',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(248,113,113,0.08)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(p => !p)}
              className="md:hidden"
              style={{
                padding: '8px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
              }}
            >
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  display: 'block',
                  width: '22px', height: '2px',
                  background: 'var(--gold-primary)',
                  borderRadius: '1px',
                  transition: 'all 0.3s',
                  transform: mobileOpen
                    ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                    : i === 1 ? 'scaleX(0)'
                    : 'rotate(-45deg) translate(5px, -5px)'
                    : 'none',
                  opacity: mobileOpen && i === 1 ? 0 : 1,
                }}/>
              ))}
            </button>

          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <div style={{
          background: 'rgba(10,10,10,0.98)',
          borderTop: '1px solid var(--border-gold)',
          overflow: 'hidden',
          maxHeight: mobileOpen ? '350px' : '0',
          transition: 'max-height 0.35s ease',
        }}>
          <div className="container-watch py-4 flex flex-col gap-1">
            {[
              { label: 'Home',       path: '/' },
              { label: 'Shop',       path: '/shop' },
              { label: 'Cart',       path: '/cart' },
              { label: 'Contact Us', path: '/contact' },
            ].map(({ label, path }) => (
              <Link
                key={path}
                to={path}
                style={{
                  padding: '10px 14px',
                  borderRadius: '6px',
                  fontSize: '0.9rem',
                  color: isActive(path) ? 'var(--gold-primary)' : 'var(--text-secondary)',
                  background: isActive(path) ? 'var(--gold-subtle)' : 'transparent',
                  textDecoration: 'none',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {label}
              </Link>
            ))}

            {/* ✅ NEW: Admin Panel in mobile menu */}
            {isLoggedIn && isAdmin && (
              <Link
                to="/admin"
                style={{
                  padding: '10px 14px',
                  borderRadius: '6px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--gold-primary)',
                  background: 'var(--gold-subtle)',
                  textDecoration: 'none',
                  fontFamily: 'DM Sans, sans-serif',
                  border: '1px solid var(--border-gold)',
                }}
              >
                ▣ Admin Panel
              </Link>
            )}

            {!isLoggedIn && (
              <button
                onClick={() => { setMobileOpen(false); onLoginClick() }}
                className="btn-gold mt-2"
                style={{ width: '100%' }}
              >
                Login / Register
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div style={{ height: scrolled ? '64px' : '72px', transition: 'height 0.3s' }} />

      {/* Overlay to close user menu */}
      {userMenuOpen && (
        <div
          onClick={() => setUserMenuOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 999 }}
        />
      )}
    </>
  )
}

export default Navbar