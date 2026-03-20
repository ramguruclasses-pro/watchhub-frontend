import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useLoginModal } from '../utils/useLoginModal.jsx'
import API from '../services/api.js'

// ─── Status Badge ─────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    'Delivered':     { bg:'rgba(74,222,128,0.12)',  border:'rgba(74,222,128,0.3)',  color:'#4ade80' },
    'Shipped':       { bg:'rgba(212,175,55,0.12)',  border:'var(--border-gold)',    color:'var(--gold-primary)' },
    'Processing':    { bg:'rgba(96,165,250,0.12)',  border:'rgba(96,165,250,0.3)',  color:'#60a5fa' },
    'Not processed': { bg:'rgba(156,163,175,0.12)', border:'rgba(156,163,175,0.3)', color:'#9ca3af' },
    'Cancelled':     { bg:'rgba(248,113,113,0.12)', border:'rgba(248,113,113,0.3)', color:'#f87171' },
  }
  const s = map[status] || map['Not processed']
  return (
    <span style={{ padding:'3px 10px', borderRadius:'12px', fontSize:'0.72rem', fontWeight:600, fontFamily:'DM Sans, sans-serif', background:s.bg, border:`1px solid ${s.border}`, color:s.color, whiteSpace:'nowrap' }}>
      {status || 'Not processed'}
    </span>
  )
}

// ─── Tab Heading ──────────────────────────────────────────────────────
function TabHeading({ title, subtitle }) {
  return (
    <div style={{ marginBottom:'28px' }}>
      <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.4rem', fontWeight:700, color:'var(--text-primary)', marginBottom:'4px' }}>{title}</h2>
      <p style={{ fontSize:'0.82rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>{subtitle}</p>
    </div>
  )
}

// ─── My Orders Tab ────────────────────────────────────────────────────
function MyOrders() {
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get('/orders/myorders') // ✅ real API
        setOrders(res.data)
      } catch (e) {
        console.log(e)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) return <div style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', padding:'40px', textAlign:'center' }}>Loading orders...</div>

  if (orders.length === 0) return (
    <div>
      <TabHeading title="My Orders" subtitle="No orders yet"/>
      <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
        <p style={{ fontSize:'0.95rem', marginBottom:'16px' }}>You haven't placed any orders yet.</p>
      </div>
    </div>
  )

  return (
    <div>
      <TabHeading title="My Orders" subtitle={`${orders.length} orders placed`}/>
      <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
        {orders.map(order => (
          <div key={order._id} style={{ background:'var(--bg-card)', border:'1px solid var(--border-default)', borderRadius:'14px', padding:'20px 24px', transition:'border-color 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.borderColor='var(--border-gold)'}
            onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border-default)'}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'10px', marginBottom:'14px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                <div style={{ width:'40px', height:'40px', borderRadius:'10px', background:'var(--gold-subtle)', border:'1px solid var(--border-gold)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontFamily:'DM Sans, sans-serif', fontSize:'0.9rem', fontWeight:600, color:'var(--text-primary)' }}>
                    {order.orderItems?.map(i=>i.name).join(', ')}
                  </div>
                  <div style={{ fontSize:'0.72rem', color:'var(--text-muted)', fontFamily:'DM Mono, monospace', marginTop:'2px' }}>{order._id}</div>
                </div>
              </div>
              <StatusBadge status={order.status}/>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))', gap:'12px', paddingTop:'14px', borderTop:'1px solid var(--border-default)' }}>
              {[
                { label:'Total',    value:`₹${order.totalPrice?.toLocaleString()}` },
                { label:'Address',  value:order.shippingAddress?.city || '-' },
                { label:'Ordered',  value:new Date(order.createdAt).toLocaleDateString('en-IN') },
                { label:'Items',    value:`${order.orderItems?.length} item(s)` },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div style={{ fontSize:'0.64rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', fontWeight:600, marginBottom:'3px' }}>{label}</div>
                  <div style={{ fontSize:'0.82rem', color:'var(--text-secondary)', fontFamily:'DM Sans, sans-serif' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── My Account Tab ───────────────────────────────────────────────────
function MyAccount({ user }) {
  const [form,   setForm]   = useState({ name: user?.name || '', email: user?.email || '', phone: '' })
  const [saving, setSaving] = useState(false)
  const [saved,  setSaved]  = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const inputStyle = { width:'100%', padding:'11px 14px', background:'var(--bg-input)', border:'1px solid var(--border-default)', borderRadius:'8px', color:'var(--text-primary)', fontSize:'0.86rem', fontFamily:'DM Sans, sans-serif', outline:'none', transition:'border-color 0.2s' }

  return (
    <div>
      <TabHeading title="My Account" subtitle="Manage your personal information"/>
      <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-default)', borderRadius:'14px', padding:'24px', maxWidth:'500px' }}>
        {saved && (
          <div style={{ padding:'8px 12px', borderRadius:'7px', background:'rgba(212,175,55,0.1)', border:'1px solid var(--border-gold)', color:'var(--gold-primary)', fontSize:'0.78rem', fontFamily:'DM Sans, sans-serif', marginBottom:'16px' }}>
            ✓ Information updated!
          </div>
        )}
        <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
          {[
            { label:'Full Name', field:'name',  type:'text',  placeholder:'Your name' },
            { label:'Phone',     field:'phone', type:'tel',   placeholder:'+91 XXXXX XXXXX' },
          ].map(({ label, field, type, placeholder }) => (
            <div key={field}>
              <label style={{ fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500, display:'block', marginBottom:'6px' }}>{label}</label>
              <input type={type} placeholder={placeholder} value={form[field]}
                onChange={e=>setForm(p=>({...p,[field]:e.target.value}))}
                style={inputStyle}
                onFocus={e=>e.target.style.borderColor='var(--border-gold)'}
                onBlur={e=>e.target.style.borderColor='var(--border-default)'}/>
            </div>
          ))}
          <div>
            <label style={{ fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500, display:'block', marginBottom:'6px' }}>Email Address</label>
            <input type="email" value={form.email} readOnly style={{ ...inputStyle, color:'var(--text-muted)', cursor:'not-allowed' }}/>
            <p style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginTop:'4px' }}>Email cannot be changed.</p>
          </div>
          <button type="submit" disabled={saving} className="btn-gold" style={{ padding:'11px', justifyContent:'center', opacity:saving?0.8:1 }}>
            {saving ? 'Saving...' : 'Update Information'}
          </button>
        </form>
      </div>
    </div>
  )
}

// ─── Settings Tab ─────────────────────────────────────────────────────
function Settings({ onLogout }) {
  return (
    <div>
      <TabHeading title="Settings" subtitle="Manage your preferences"/>
      <div style={{ background:'var(--bg-card)', border:'1px solid rgba(248,113,113,0.2)', borderRadius:'14px', padding:'24px', maxWidth:'500px' }}>
        <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.05rem', color:'#f87171', marginBottom:'8px' }}>Danger Zone</h3>
        <p style={{ fontSize:'0.82rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginBottom:'16px' }}>These actions are permanent.</p>
        <button onClick={onLogout} style={{ padding:'10px 20px', borderRadius:'8px', border:'1px solid rgba(248,113,113,0.3)', background:'rgba(248,113,113,0.08)', color:'#f87171', fontSize:'0.84rem', fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s', display:'flex', alignItems:'center', gap:'7px' }}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(248,113,113,0.15)'}
          onMouseLeave={e=>e.currentTarget.style.background='rgba(248,113,113,0.08)'}>
          Logout
        </button>
      </div>
    </div>
  )
}

// ─── Tabs ─────────────────────────────────────────────────────────────
const TABS = [
  { id:'orders',  label:'My Orders'  },
  { id:'account', label:'My Account' },
  { id:'settings',label:'Settings'   },
]

// ─── User Dashboard ───────────────────────────────────────────────────
function UserDashboard() {
  const navigate               = useNavigate()
  const { user, logout }       = useAuth()
  const { openModal, ModalComponent } = useLoginModal()
  const [activeTab, setActiveTab]     = useState('orders')

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="page-wrapper">
      <Navbar onLoginClick={openModal}/>

      <div style={{ background:'var(--bg-section)', padding:'44px 0 32px', borderBottom:'1px solid var(--border-default)' }}>
        <div className="container-watch">
          <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
            <div style={{ width:'56px', height:'56px', borderRadius:'50%', background:'var(--gold-primary)', color:'#0a0a0a', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Playfair Display, serif', fontSize:'1.4rem', fontWeight:700 }}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <p style={{ fontSize:'0.72rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', marginBottom:'3px' }}>Welcome back</p>
              <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(1.4rem, 3vw, 2rem)', fontWeight:700, color:'var(--text-primary)', lineHeight:1.1 }}>{user?.name || 'Guest'}</h1>
              <p style={{ fontSize:'0.8rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginTop:'3px' }}>{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background:'var(--bg-page)', padding:'40px 0 80px' }}>
        <div className="container-watch">
          <div style={{ display:'grid', gridTemplateColumns:'200px 1fr', gap:'28px', alignItems:'start' }}>

            {/* Sidebar */}
            <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-default)', borderRadius:'14px', overflow:'hidden', position:'sticky', top:'90px' }}>
              {TABS.map(tab => (
                <button key={tab.id} onClick={()=>setActiveTab(tab.id)}
                  style={{
                    width:'100%', textAlign:'left', padding:'14px 18px',
                    background: activeTab===tab.id ? 'var(--gold-subtle)' : 'transparent',
                    border:'none',
                    borderLeft:`3px solid ${activeTab===tab.id ? 'var(--gold-primary)' : 'transparent'}`,
                    borderBottom:'1px solid var(--border-default)',
                    color: activeTab===tab.id ? 'var(--gold-primary)' : 'var(--text-secondary)',
                    fontSize:'0.86rem', fontWeight: activeTab===tab.id ? 600 : 400,
                    fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s',
                  }}
                  onMouseEnter={e=>{ if(activeTab!==tab.id){ e.currentTarget.style.background='var(--gold-subtle)'; e.currentTarget.style.color='var(--gold-primary)' }}}
                  onMouseLeave={e=>{ if(activeTab!==tab.id){ e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text-secondary)' }}}>
                  {tab.label}
                </button>
              ))}
              <button onClick={handleLogout}
                style={{ width:'100%', textAlign:'left', padding:'14px 18px', background:'transparent', border:'none', borderLeft:'3px solid transparent', color:'#f87171', fontSize:'0.86rem', fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s' }}
                onMouseEnter={e=>{ e.currentTarget.style.background='rgba(248,113,113,0.08)'; e.currentTarget.style.borderLeftColor='#f87171' }}
                onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.borderLeftColor='transparent' }}>
                Logout
              </button>
            </div>

            {/* Main Content */}
            <div>
              {activeTab === 'orders'  && <MyOrders/>}
              {activeTab === 'account' && <MyAccount user={user}/>}
              {activeTab === 'settings'&& <Settings onLogout={handleLogout}/>}
            </div>
          </div>
        </div>
      </div>

      <ModalComponent/>
      <Footer/>
    </div>
  )
}

export default UserDashboard