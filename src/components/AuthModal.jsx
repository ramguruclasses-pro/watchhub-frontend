import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// ─── Field Component ──────────────────────────────────────────────────
function Field({ label, type = 'text', placeholder, value, onChange, required = true }) {
  const [focused,  setFocused]  = useState(false)
  const [showPass, setShowPass] = useState(false)
  const isPassword = type === 'password'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{
        fontSize: '0.72rem', letterSpacing: '0.12em',
        textTransform: 'uppercase', color: 'var(--text-muted)',
        fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
      }}>
        {label}{required && <span style={{ color: 'var(--gold-primary)', marginLeft: '3px' }}>*</span>}
      </label>
      <div style={{ position: 'relative' }}>
        <input
          type={isPassword ? (showPass ? 'text' : 'password') : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          style={{
            width: '100%',
            padding: isPassword ? '12px 44px 12px 14px' : '12px 14px',
            background: 'var(--bg-input)',
            border: `1px solid ${focused ? 'var(--border-gold)' : 'var(--border-default)'}`,
            borderRadius: '8px',
            color: 'var(--text-primary)',
            fontSize: '0.88rem',
            fontFamily: 'DM Sans, sans-serif',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            boxShadow: focused ? '0 0 0 3px rgba(212,175,55,0.08)' : 'none',
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPass(p => !p)}
            style={{
              position: 'absolute', right: '12px', top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent', border: 'none',
              cursor: 'pointer', color: 'var(--text-muted)',
              padding: '2px',
              display: 'flex', alignItems: 'center',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--gold-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            {showPass ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  )
}

// ─── Auth Modal ───────────────────────────────────────────────────────
function AuthModal({ onClose }) {
  const navigate             = useNavigate()
  const { login, register }  = useAuth() // ✅ real AuthContext

  const [tab,        setTab]        = useState('login')
  const [loading,    setLoading]    = useState(false)
  const [error,      setError]      = useState('')
  const [success,    setSuccess]    = useState('')

  // Login form state
  const [loginForm, setLoginForm] = useState({ email: '', password: '', remember: false })

  // Register form state
  const [regForm, setRegForm] = useState({
    name: '', email: '', password: '', confirm: '',
  })

  const updLogin = field => e => setLoginForm(p => ({ ...p, [field]: e.target.value }))
  const updReg   = field => e => setRegForm(p  => ({ ...p, [field]: e.target.value }))

  // ── Handle Login ── ✅ Real API call
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(loginForm.email, loginForm.password) // ✅ real API
      onClose()
      if (user.isAdmin) navigate('/admin')
      else navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  // ── Handle Register ── ✅ Real API call
  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')

    if (regForm.password !== regForm.confirm) {
      setError('Passwords do not match.')
      return
    }
    if (regForm.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    try {
      await register(regForm.name, regForm.email, regForm.password) // ✅ real API
      setSuccess('Account created successfully!')
      setTimeout(() => { onClose(); navigate('/') }, 1000)
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const switchTab = (t) => {
    setTab(t)
    setError('')
    setSuccess('')
  }

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* ── Modal Box ── */}
      <div style={{
        position: 'fixed',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 2001,
        width: '100%', maxWidth: '420px',
        margin: '0 16px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-gold)',
        borderRadius: '20px',
        overflow: 'hidden',
        animation: 'slideUp 0.3s ease',
        boxShadow: '0 24px 80px rgba(0,0,0,0.8)',
      }}>

        {/* Gold top strip */}
        <div style={{ height: '3px', background: 'linear-gradient(90deg, transparent, var(--gold-primary), var(--gold-light), var(--gold-primary), transparent)' }}/>

        {/* Header */}
        <div style={{ padding: '28px 28px 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            {/* Logo small */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1.5px solid var(--gold-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gold-subtle)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8"/><polyline points="12 8 12 12 14.5 14.5"/>
                  <line x1="10" y1="4" x2="14" y2="4"/><line x1="10" y1="20" x2="14" y2="20"/>
                </svg>
              </div>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Watch<span style={{ color: 'var(--gold-primary)' }}>Hub</span>
              </span>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px', borderRadius: '6px', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-section)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Tab switcher */}
        <div style={{ padding: '0 28px', display: 'flex', gap: '0', borderBottom: '1px solid var(--border-default)', marginTop: '4px' }}>
          {[['login', 'Login'], ['register', 'Register']].map(([t, label]) => (
            <button
              key={t}
              onClick={() => switchTab(t)}
              style={{
                flex: 1, padding: '12px 0',
                background: 'transparent', border: 'none',
                borderBottom: `2px solid ${tab === t ? 'var(--gold-primary)' : 'transparent'}`,
                color: tab === t ? 'var(--gold-primary)' : 'var(--text-muted)',
                fontSize: '0.9rem', fontWeight: tab === t ? 600 : 400,
                fontFamily: 'DM Sans, sans-serif',
                cursor: 'pointer', transition: 'all 0.2s',
                marginBottom: '-1px',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Form area */}
        <div style={{ padding: '24px 28px 28px' }}>

          {/* Error / Success */}
          {error && (
            <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', fontSize: '0.82rem', fontFamily: 'DM Sans, sans-serif', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {error}
            </div>
          )}
          {success && (
            <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(212,175,55,0.1)', border: '1px solid var(--border-gold)', color: 'var(--gold-primary)', fontSize: '0.82rem', fontFamily: 'DM Sans, sans-serif', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {success}
            </div>
          )}

          {/* ── LOGIN FORM ── */}
          {tab === 'login' && (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Field
                label="Email Address"
                type="email"
                placeholder="your@email.com"
                value={loginForm.email}
                onChange={updLogin('email')}
              />
              <Field
                label="Password"
                type="password"
                placeholder="Your password"
                value={loginForm.password}
                onChange={updLogin('password')}
              />

              {/* Remember + Forgot */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer', fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
                  <input
                    type="checkbox"
                    checked={loginForm.remember}
                    onChange={e => setLoginForm(p => ({ ...p, remember: e.target.checked }))}
                    style={{ accentColor: 'var(--gold-primary)', width: '14px', height: '14px' }}
                  />
                  Remember me
                </label>
                <button type="button" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.82rem', color: 'var(--gold-primary)', fontFamily: 'DM Sans, sans-serif', padding: '0' }}>
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-gold"
                style={{ width: '100%', padding: '13px', justifyContent: 'center', fontSize: '0.92rem', marginTop: '4px', opacity: loading ? 0.8 : 1 }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '16px', height: '16px', border: '2px solid rgba(0,0,0,0.2)', borderTopColor: '#0a0a0a', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }}/>
                    Signing in...
                  </span>
                ) : 'Login'}
              </button>

              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
                  Don't have an account?{' '}
                  <button type="button" onClick={() => switchTab('register')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--gold-primary)', fontSize: '0.84rem', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, padding: 0 }}>
                    Register
                  </button>
                </span>
              </div>
            </form>
          )}

          {/* ── REGISTER FORM ── */}
          {tab === 'register' && (
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <Field
                label="Full Name"
                placeholder="Your full name"
                value={regForm.name}
                onChange={updReg('name')}
              />
              <Field
                label="Email Address"
                type="email"
                placeholder="your@email.com"
                value={regForm.email}
                onChange={updReg('email')}
              />
              <Field
                label="Password"
                type="password"
                placeholder="Min. 6 characters"
                value={regForm.password}
                onChange={updReg('password')}
              />
              <Field
                label="Confirm Password"
                type="password"
                placeholder="Re-enter password"
                value={regForm.confirm}
                onChange={updReg('confirm')}
              />

              {/* Password strength */}
              {regForm.password.length > 0 && (
                <div>
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                    {[1, 2, 3, 4].map(level => {
                      const strength =
                        regForm.password.length >= 10 && /[A-Z]/.test(regForm.password) && /[0-9]/.test(regForm.password) && /[^a-zA-Z0-9]/.test(regForm.password) ? 4
                        : regForm.password.length >= 8 && /[A-Z]/.test(regForm.password) && /[0-9]/.test(regForm.password) ? 3
                        : regForm.password.length >= 6 ? 2
                        : 1
                      const color = strength >= 3 ? '#4ade80' : strength === 2 ? 'var(--gold-primary)' : '#f87171'
                      return (
                        <div key={level} style={{ flex: 1, height: '3px', borderRadius: '2px', background: level <= strength ? color : 'var(--border-default)', transition: 'background 0.3s' }}/>
                      )
                    })}
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
                    {regForm.password.length < 6 ? 'Too short' : regForm.password.length < 8 ? 'Weak' : /[A-Z]/.test(regForm.password) && /[0-9]/.test(regForm.password) ? 'Strong' : 'Medium'}
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-gold"
                style={{ width: '100%', padding: '13px', justifyContent: 'center', fontSize: '0.92rem', marginTop: '4px', opacity: loading ? 0.8 : 1 }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '16px', height: '16px', border: '2px solid rgba(0,0,0,0.2)', borderTopColor: '#0a0a0a', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }}/>
                    Creating account...
                  </span>
                ) : 'Create Account'}
              </button>

              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif', textAlign: 'center', lineHeight: 1.6 }}>
                By registering you agree to our{' '}
                <span style={{ color: 'var(--gold-primary)', cursor: 'pointer' }}>Terms of Service</span>
                {' '}and{' '}
                <span style={{ color: 'var(--gold-primary)', cursor: 'pointer' }}>Privacy Policy</span>
              </p>

              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
                  Already have an account?{' '}
                  <button type="button" onClick={() => switchTab('login')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--gold-primary)', fontSize: '0.84rem', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, padding: 0 }}>Login</button>
                </span>
              </div>
            </form>
          )}

        </div>
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0; }                               to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translate(-50%,-44%); } to { opacity: 1; transform: translate(-50%,-50%); } }
        @keyframes spin    { to   { transform: rotate(360deg); } }
      `}</style>
    </>
  )
}

export default AuthModal