import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { useLoginModal } from '../utils/useLoginModal.jsx'
import API from '../services/api.js'

// ─── Contact Info Items ───────────────────────────────────────────────
const INFO = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Our Store',
    value: '42 Luxury Lane, Jodhpur\nRajasthan — 342001, India',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.74a16 16 0 006.29 6.29l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '+91 98765 43210\n+91 87654 32109',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'support@watchhub.com\nadmin@watchhub.com',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Business Hours',
    value: 'Mon – Sat: 10am – 8pm\nSunday: 12pm – 6pm',
  },
]

function ContactUs() {
  const { openModal, ModalComponent } = useLoginModal()

  const [form,    setForm]    = useState({ name:'', email:'', subject:'', message:'' })
  const [sending, setSending] = useState(false)
  const [sent,    setSent]    = useState(false)
  const [error,   setError]   = useState('')
  const [focused, setFocused] = useState('')

  const upd = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      await API.post('/contact', form)
      setSent(true)
      setForm({ name:'', email:'', subject:'', message:'' })
      setTimeout(() => setSent(false), 4000)
    } catch (err) {
      setError('Message send nahi hua. Dobara try karo.')
    } finally {
      setSending(false)
    }
  }

  const inputBase = (field) => ({
    width: '100%', padding: '12px 14px',
    background: 'var(--bg-input)',
    border: `1px solid ${focused === field ? 'var(--border-gold)' : 'var(--border-default)'}`,
    borderRadius: '8px', color: 'var(--text-primary)',
    fontSize: '0.88rem', fontFamily: 'DM Sans, sans-serif',
    outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
    boxShadow: focused === field ? '0 0 0 3px rgba(212,175,55,0.08)' : 'none',
  })

  return (
    <div className="page-wrapper">
      <Navbar onLoginClick={openModal}/>

      {/* ── Page Header ── */}
      <div style={{ background:'var(--bg-section)', padding:'56px 0 44px', borderBottom:'1px solid var(--border-default)' }}>
        <div className="container-watch" style={{ textAlign:'center' }}>
          <p style={{ fontSize:'0.7rem', letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', fontWeight:600, marginBottom:'12px' }}>
            Get in Touch
          </p>
          <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(2rem, 4vw, 3rem)', fontWeight:700, color:'var(--text-primary)', marginBottom:'14px' }}>
            Contact Us
          </h1>
          <p style={{ fontSize:'0.95rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', maxWidth:'480px', margin:'0 auto', lineHeight:1.7 }}>
            Have a question about a watch, an order, or just want to say hello? We'd love to hear from you.
          </p>
          <div style={{ width:'48px', height:'2px', background:'var(--gold-primary)', margin:'20px auto 0', borderRadius:'1px' }}/>
        </div>
      </div>

      <div style={{ background:'var(--bg-page)', padding:'72px 0 80px' }}>
        <div className="container-watch">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:'56px', alignItems:'start' }}>

            {/* ── Left: Info ── */}
            <div>
              <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.4rem', color:'var(--text-primary)', marginBottom:'8px' }}>
                We're here for you
              </h2>
              <p style={{ fontSize:'0.88rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', lineHeight:1.7, marginBottom:'32px' }}>
                Our team of watch specialists is ready to assist you with any inquiry — from product questions to order support.
              </p>

              {/* Info cards */}
              <div style={{ display:'flex', flexDirection:'column', gap:'16px', marginBottom:'36px' }}>
                {INFO.map(({ icon, label, value }) => (
                  <div key={label} style={{
                    display: 'flex', gap: '16px', alignItems: 'flex-start',
                    padding: '18px 20px', borderRadius: '12px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-default)',
                    transition: 'border-color 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-gold)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-default)'}
                  >
                    <div style={{
                      width: '44px', height: '44px', flexShrink: 0,
                      borderRadius: '10px',
                      background: 'var(--gold-subtle)',
                      border: '1px solid var(--border-gold)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {icon}
                    </div>
                    <div>
                      <div style={{ fontSize:'0.7rem', letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', fontWeight:600, marginBottom:'4px' }}>
                        {label}
                      </div>
                      {value.split('\n').map((line, i) => (
                        <div key={i} style={{ fontSize:'0.86rem', color:'var(--text-secondary)', fontFamily:'DM Sans, sans-serif', lineHeight:1.6 }}>
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div>
                <p style={{ fontSize:'0.7rem', letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', fontWeight:600, marginBottom:'12px' }}>
                  Follow Us
                </p>
                <div style={{ display:'flex', gap:'10px' }}>
                  {[
                    { label:'Instagram', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> },
                    { label:'Twitter',   icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                    { label:'YouTube',   icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg> },
                  ].map(({ label, icon }) => (
                    <a key={label} href="#" aria-label={label}
                      style={{
                        width: '38px', height: '38px', borderRadius: '8px',
                        border: '1px solid var(--border-default)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--text-muted)', transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color='var(--gold-primary)'; e.currentTarget.style.borderColor='var(--border-gold)'; e.currentTarget.style.background='var(--gold-subtle)'; e.currentTarget.style.transform='translateY(-2px)' }}
                      onMouseLeave={e => { e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.borderColor='var(--border-default)'; e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='translateY(0)' }}>
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-default)',
              borderRadius: '20px', padding: '36px',
            }}>
              <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.3rem', color:'var(--text-primary)', marginBottom:'24px' }}>
                Send a Message
              </h2>

              {/* Success banner */}
              {sent && (
                <div style={{
                  padding: '12px 16px', borderRadius: '10px',
                  background: 'rgba(212,175,55,0.1)', border: '1px solid var(--border-gold)',
                  color: 'var(--gold-primary)', fontSize: '0.84rem',
                  fontFamily: 'DM Sans, sans-serif', marginBottom: '20px',
                  display: 'flex', alignItems: 'center', gap: '10px',
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Message sent! We'll get back to you within 24 hours.
                </div>
              )}

              {/* Error banner */}
              {error && (
                <div style={{
                  padding: '12px 16px', borderRadius: '10px',
                  background: 'rgba(255,0,0,0.08)', border: '1px solid #ef4444',
                  color: '#ff6b6b', fontSize: '0.84rem',
                  fontFamily: 'DM Sans, sans-serif', marginBottom: '20px',
                }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>

                {/* Name + Email row */}
                <div style={{ display:'flex', gap:'14px' }}>
                  {[
                    { field:'name',  label:'Full Name',      type:'text',  placeholder:'Your name'     },
                    { field:'email', label:'Email Address',   type:'email', placeholder:'your@email.com' },
                  ].map(({ field, label, type, placeholder }) => (
                    <div key={field} style={{ flex:1 }}>
                      <label style={{ fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500, display:'block', marginBottom:'6px' }}>
                        {label} <span style={{ color:'var(--gold-primary)' }}>*</span>
                      </label>
                      <input type={type} placeholder={placeholder} value={form[field]}
                        onChange={upd(field)} required
                        style={inputBase(field)}
                        onFocus={() => setFocused(field)}
                        onBlur={() => setFocused('')}/>
                    </div>
                  ))}
                </div>

                {/* Subject */}
                <div>
                  <label style={{ fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500, display:'block', marginBottom:'6px' }}>
                    Subject <span style={{ color:'var(--gold-primary)' }}>*</span>
                  </label>
                  <select value={form.subject} onChange={upd('subject')} required
                    style={{ ...inputBase('subject'), cursor:'pointer' }}
                    onFocus={() => setFocused('subject')}
                    onBlur={() => setFocused('')}>
                    <option value="">Select a topic...</option>
                    {['Order Support','Product Inquiry','Return & Refund','Shipping Info','Technical Issue','Other'].map(s=>(
                      <option key={s} value={s} style={{ background:'var(--bg-card)' }}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label style={{ fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500, display:'block', marginBottom:'6px' }}>
                    Message <span style={{ color:'var(--gold-primary)' }}>*</span>
                  </label>
                  <textarea rows={5} placeholder="Tell us how we can help you..."
                    value={form.message} onChange={upd('message')} required
                    style={{ ...inputBase('message'), resize:'vertical', lineHeight:1.6 }}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused('')}/>
                </div>

                {/* Submit */}
                <button type="submit" disabled={sending} className="btn-gold"
                  style={{ padding:'14px', justifyContent:'center', fontSize:'0.95rem', marginTop:'4px', opacity:sending?0.8:1 }}>
                  {sending ? (
                    <span style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                      <span style={{ width:'16px', height:'16px', border:'2px solid rgba(0,0,0,0.2)', borderTopColor:'#0a0a0a', borderRadius:'50%', animation:'spin 0.7s linear infinite', display:'inline-block' }}/>
                      Sending...
                    </span>
                  ) : (
                    <>
                      Send Message
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>

              </form>
            </div>

          </div>
        </div>
      </div>

      <ModalComponent/>
      <Footer/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}

export default ContactUs