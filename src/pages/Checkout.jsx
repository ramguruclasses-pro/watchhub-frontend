import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AuthModal from '../components/AuthModal.jsx'
import Footer from '../components/Footer.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import API from '../services/api.js'

// ─── Step Indicator ───────────────────────────────────────────────────
function StepBar({ step }) {
  const steps = ['Delivery', 'Payment', 'Confirmation']
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'0', marginBottom:'48px' }}>
      {steps.map((label, i) => {
        const num  = i + 1
        const done = step > num
        const active = step === num
        return (
          <div key={label} style={{ display:'flex', alignItems:'center' }}>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'6px' }}>
              <div style={{
                width:'36px', height:'36px', borderRadius:'50%',
                border:`2px solid ${done||active ? 'var(--gold-primary)' : 'var(--border-default)'}`,
                background: done ? 'var(--gold-primary)' : active ? 'var(--gold-subtle)' : 'transparent',
                display:'flex', alignItems:'center', justifyContent:'center',
                transition:'all 0.3s',
              }}>
                {done
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  : <span style={{ fontSize:'0.82rem', fontWeight:700, fontFamily:'DM Mono, monospace', color: active ? 'var(--gold-primary)' : 'var(--text-muted)' }}>{num}</span>
                }
              </div>
              <span style={{ fontSize:'0.72rem', fontFamily:'DM Sans, sans-serif', color: active||done ? 'var(--gold-primary)' : 'var(--text-muted)', fontWeight: active ? 600 : 400, whiteSpace:'nowrap' }}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ width:'80px', height:'2px', background: step > num ? 'var(--gold-primary)' : 'var(--border-default)', margin:'0 8px 22px', transition:'background 0.3s' }}/>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Input Field ──────────────────────────────────────────────────────
function Field({ label, type='text', placeholder, value, onChange, required=true, half=false }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'6px', width: half ? 'calc(50% - 8px)' : '100%' }}>
      <label style={{ fontSize:'0.74rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>
        {label}{required && <span style={{ color:'var(--gold-primary)', marginLeft:'3px' }}>*</span>}
      </label>
      <input
        type={type} placeholder={placeholder}
        value={value} onChange={onChange} required={required}
        style={{
          padding:'12px 14px',
          background:'var(--bg-input)',
          border:`1px solid ${focused ? 'var(--border-gold)' : 'var(--border-default)'}`,
          borderRadius:'8px',
          color:'var(--text-primary)',
          fontSize:'0.88rem',
          fontFamily:'DM Sans, sans-serif',
          outline:'none', transition:'border-color 0.2s',
          boxShadow: focused ? '0 0 0 3px rgba(212,175,55,0.08)' : 'none',
        }}
        onFocus={()=>setFocused(true)}
        onBlur={()=>setFocused(false)}
      />
    </div>
  )
}

// ─── Checkout Page ────────────────────────────────────────────────────
function Checkout() {
  const navigate  = useNavigate()
  const { cartItems, cartTotal, clearCart } = useCart()
  const { user }  = useAuth()

  const [step, setStep]           = useState(1)
  const [showLogin, setShowLogin] = useState(false)
  const [error, setError]         = useState('')

  const [delivery, setDelivery] = useState({
    fullName: user?.name || '',
    email:    user?.email || '',
    phone:    '',
    address:  '',
    city:     '',
    zip:      '',
    country:  'India',
  })

  const [payment, setPayment] = useState({
    method:   'card',
    cardName: '',
    cardNo:   '',
    expiry:   '',
    cvv:      '',
    upiId:    '',
  })

  const [processing, setProcessing] = useState(false)
  const [orderId,    setOrderId]    = useState('')

  const shipping   = cartTotal >= 100 ? 0 : 15
  const tax        = +(cartTotal * 0.08).toFixed(2)
  const grandTotal = +(cartTotal + shipping + tax).toFixed(2)

  const upd = (setter) => (field) => (e) =>
    setter(prev => ({ ...prev, [field]: e.target.value }))

  const formatCard   = (val) => val.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
  const formatExpiry = (val) => { const d = val.replace(/\D/g,'').slice(0,4); return d.length>2 ? d.slice(0,2)+'/'+d.slice(2) : d }

  // ✅ Real API call to backend
  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setProcessing(true)
    setError('')
    try {
      const orderItems = cartItems.map(item => ({
        name:    item.name,
        qty:     item.quantity,
        price:   item.price,
        image:   item.image || '',
        product: item._id,
      }))

      const res = await API.post('/orders', {
        orderItems,
        shippingAddress: {
          address: delivery.address,
          city:    delivery.city,
          pincode: delivery.zip,
          phone:   delivery.phone,
        },
        totalPrice: grandTotal,
      })

      setOrderId(res.data._id)
      clearCart()
      setStep(3)
    } catch (err) {
      setError(err.response?.data?.message || 'Order failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="page-wrapper">
      <Navbar onLoginClick={()=>setShowLogin(true)}/>

      {/* Header */}
      <div style={{ background:'var(--bg-section)', padding:'44px 0 32px', borderBottom:'1px solid var(--border-default)' }}>
        <div className="container-watch">
          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px', fontSize:'0.78rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            {[['Home','/'],['Cart','/cart'],['Checkout','']].map(([l,p],i,a)=>(
              <span key={l} style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                <span onClick={()=>p&&navigate(p)} style={{ cursor:p?'pointer':'default', color: i===a.length-1 ? 'var(--gold-primary)' : 'var(--text-muted)' }}>{l}</span>
                {i<a.length-1&&<span>/</span>}
              </span>
            ))}
          </div>
          <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(1.6rem, 3vw, 2.2rem)', fontWeight:700, color:'var(--text-primary)' }}>Checkout</h1>
        </div>
      </div>

      <div style={{ background:'var(--bg-page)', padding:'48px 0 80px' }}>
        <div className="container-watch" style={{ maxWidth:'1000px' }}>

          <StepBar step={step}/>

          {/* Error */}
          {error && (
            <div style={{ padding:'12px 16px', borderRadius:'10px', background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)', color:'#f87171', fontSize:'0.88rem', fontFamily:'DM Sans, sans-serif', marginBottom:'24px' }}>
              {error}
            </div>
          )}

          {/* ── STEP 1: Delivery ── */}
          {step === 1 && (
            <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:'32px', alignItems:'start' }}>
              <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-default)', borderRadius:'16px', padding:'32px' }}>
                <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.2rem', color:'var(--text-primary)', marginBottom:'28px', display:'flex', alignItems:'center', gap:'10px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Delivery Address
                </h2>
                <form onSubmit={e=>{e.preventDefault();setStep(2)}} style={{ display:'flex', flexWrap:'wrap', gap:'16px' }}>
                  <Field label="Full Name"    placeholder="Your full name"    value={delivery.fullName} onChange={upd(setDelivery)('fullName')}/>
                  <div style={{ display:'flex', gap:'16px', width:'100%' }}>
                    <Field label="Email"  type="email" placeholder="email@example.com" value={delivery.email} onChange={upd(setDelivery)('email')} half/>
                    <Field label="Phone"  type="tel"   placeholder="+91 XXXXX XXXXX"  value={delivery.phone} onChange={upd(setDelivery)('phone')} half/>
                  </div>
                  <Field label="Street Address" placeholder="House no, street, area" value={delivery.address} onChange={upd(setDelivery)('address')}/>
                  <div style={{ display:'flex', gap:'16px', width:'100%' }}>
                    <Field label="City"     placeholder="City"        value={delivery.city} onChange={upd(setDelivery)('city')} half/>
                    <Field label="ZIP Code" placeholder="ZIP / PIN"   value={delivery.zip}  onChange={upd(setDelivery)('zip')}  half/>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:'6px', width:'100%' }}>
                    <label style={{ fontSize:'0.74rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>Country</label>
                    <select value={delivery.country} onChange={upd(setDelivery)('country')} style={{ padding:'12px 14px', background:'var(--bg-input)', border:'1px solid var(--border-default)', borderRadius:'8px', color:'var(--text-primary)', fontSize:'0.88rem', fontFamily:'DM Sans, sans-serif', outline:'none', cursor:'pointer' }}>
                      {['India','United States','United Kingdom','UAE','Canada','Australia'].map(c=><option key={c} value={c} style={{ background:'var(--bg-card)' }}>{c}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="btn-gold" style={{ width:'100%', padding:'14px', marginTop:'8px', justifyContent:'center', fontSize:'0.95rem' }}>
                    Continue to Payment
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </button>
                </form>
              </div>
              <OrderSummaryBox cartItems={cartItems} cartTotal={cartTotal} shipping={shipping} tax={tax} grandTotal={grandTotal}/>
            </div>
          )}

          {/* ── STEP 2: Payment ── */}
          {step === 2 && (
            <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:'32px', alignItems:'start' }}>
              <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-default)', borderRadius:'16px', padding:'32px' }}>
                <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.2rem', color:'var(--text-primary)', marginBottom:'24px', display:'flex', alignItems:'center', gap:'10px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                  Payment Method
                </h2>

                <div style={{ display:'flex', gap:'10px', marginBottom:'28px' }}>
                  {[['card','Credit / Debit Card'],['upi','UPI']].map(([val,label])=>(
                    <button key={val} onClick={()=>setPayment(p=>({...p,method:val}))} style={{
                      flex:1, padding:'12px', borderRadius:'10px',
                      border:`2px solid ${payment.method===val ? 'var(--gold-primary)' : 'var(--border-default)'}`,
                      background: payment.method===val ? 'var(--gold-subtle)' : 'transparent',
                      color: payment.method===val ? 'var(--gold-primary)' : 'var(--text-muted)',
                      fontSize:'0.84rem', fontWeight: payment.method===val ? 600 : 400,
                      fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s',
                    }}>{label}</button>
                  ))}
                </div>

                <form onSubmit={handlePlaceOrder} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
                  {payment.method === 'card' ? <>
                    <Field label="Name on Card" placeholder="As printed on card" value={payment.cardName} onChange={upd(setPayment)('cardName')}/>
                    <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
                      <label style={{ fontSize:'0.74rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>Card Number <span style={{ color:'var(--gold-primary)' }}>*</span></label>
                      <input placeholder="1234 5678 9012 3456" value={payment.cardNo}
                        onChange={e=>setPayment(p=>({...p,cardNo:formatCard(e.target.value)}))}
                        required maxLength={19}
                        style={{ width:'100%', padding:'12px 14px', background:'var(--bg-input)', border:'1px solid var(--border-default)', borderRadius:'8px', color:'var(--text-primary)', fontSize:'0.88rem', fontFamily:'DM Mono, monospace', outline:'none' }}
                        onFocus={e=>e.target.style.borderColor='var(--border-gold)'}
                        onBlur={e=>e.target.style.borderColor='var(--border-default)'}/>
                    </div>
                    <div style={{ display:'flex', gap:'16px' }}>
                      <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'6px' }}>
                        <label style={{ fontSize:'0.74rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>Expiry *</label>
                        <input placeholder="MM/YY" value={payment.expiry}
                          onChange={e=>setPayment(p=>({...p,expiry:formatExpiry(e.target.value)}))}
                          required maxLength={5}
                          style={{ padding:'12px 14px', background:'var(--bg-input)', border:'1px solid var(--border-default)', borderRadius:'8px', color:'var(--text-primary)', fontSize:'0.88rem', fontFamily:'DM Mono, monospace', outline:'none' }}
                          onFocus={e=>e.target.style.borderColor='var(--border-gold)'}
                          onBlur={e=>e.target.style.borderColor='var(--border-default)'}/>
                      </div>
                      <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'6px' }}>
                        <label style={{ fontSize:'0.74rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>CVV *</label>
                        <input type="password" placeholder="•••" value={payment.cvv}
                          onChange={e=>setPayment(p=>({...p,cvv:e.target.value.replace(/\D/,'').slice(0,4)}))}
                          required maxLength={4}
                          style={{ padding:'12px 14px', background:'var(--bg-input)', border:'1px solid var(--border-default)', borderRadius:'8px', color:'var(--text-primary)', fontSize:'0.88rem', fontFamily:'DM Mono, monospace', outline:'none' }}
                          onFocus={e=>e.target.style.borderColor='var(--border-gold)'}
                          onBlur={e=>e.target.style.borderColor='var(--border-default)'}/>
                      </div>
                    </div>
                  </> : (
                    <Field label="UPI ID" placeholder="yourname@upi" value={payment.upiId} onChange={upd(setPayment)('upiId')}/>
                  )}

                  <div style={{ display:'flex', gap:'12px', marginTop:'8px' }}>
                    <button type="button" onClick={()=>setStep(1)} className="btn-outline" style={{ flex:1, padding:'13px', justifyContent:'center', fontSize:'0.88rem' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                      Back
                    </button>
                    <button type="submit" disabled={processing} className="btn-gold" style={{ flex:2, padding:'13px', justifyContent:'center', fontSize:'0.95rem', opacity:processing?0.8:1 }}>
                      {processing ? (
                        <span style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                          <span style={{ width:'16px', height:'16px', border:'2px solid rgba(0,0,0,0.3)', borderTopColor:'#0a0a0a', borderRadius:'50%', animation:'spin 0.7s linear infinite', display:'inline-block' }}/>
                          Processing...
                        </span>
                      ) : <>Place Order — ₹{grandTotal}</>}
                    </button>
                  </div>
                </form>
              </div>
              <OrderSummaryBox cartItems={cartItems} cartTotal={cartTotal} shipping={shipping} tax={tax} grandTotal={grandTotal} delivery={delivery}/>
            </div>
          )}

          {/* ── STEP 3: Success ── */}
          {step === 3 && (
            <div style={{ textAlign:'center', maxWidth:'520px', margin:'0 auto', padding:'20px' }}>
              <div style={{ width:'90px', height:'90px', borderRadius:'50%', background:'rgba(212,175,55,0.12)', border:'2px solid var(--gold-primary)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 28px', animation:'scaleIn 0.5s ease' }}>
                <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="var(--gold-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'2rem', fontWeight:700, color:'var(--text-primary)', marginBottom:'12px' }}>Order Placed!</h2>
              <p style={{ fontSize:'0.95rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', lineHeight:1.7, marginBottom:'24px' }}>
                Thank you for your purchase. Your order has been confirmed and will be dispatched shortly.
              </p>
              <div style={{ padding:'16px 24px', borderRadius:'10px', background:'var(--bg-card)', border:'1px solid var(--border-gold)', marginBottom:'32px', display:'inline-block' }}>
                <p style={{ fontSize:'0.74rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginBottom:'4px' }}>Order ID</p>
                <p style={{ fontFamily:'DM Mono, monospace', fontSize:'1rem', fontWeight:700, color:'var(--gold-primary)', letterSpacing:'0.08em' }}>{orderId}</p>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:'10px', alignItems:'center' }}>
                <button onClick={()=>navigate('/user/dashboard')} className="btn-gold" style={{ padding:'13px 36px', fontSize:'0.9rem' }}>
                  Track My Order
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
                <button onClick={()=>navigate('/shop')} className="btn-outline" style={{ padding:'11px 36px', fontSize:'0.88rem' }}>Continue Shopping</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showLogin && <AuthModal onClose={()=>setShowLogin(false)}/>}
      <Footer/>
      <style>{`
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes scaleIn { from { transform: scale(0.5); opacity:0; } to { transform: scale(1); opacity:1; } }
      `}</style>
    </div>
  )
}

// ─── Order Summary Sidebar ────────────────────────────────────────────
function OrderSummaryBox({ cartItems, cartTotal, shipping, tax, grandTotal, delivery }) {
  return (
    <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-gold)', borderRadius:'16px', padding:'24px', position:'sticky', top:'90px' }}>
      <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.05rem', color:'var(--text-primary)', marginBottom:'20px' }}>Order Summary</h3>
      <div style={{ display:'flex', flexDirection:'column', gap:'12px', marginBottom:'18px' }}>
        {cartItems.map(item=>(
          <div key={item._id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:'10px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
              <div style={{ width:'36px', height:'36px', borderRadius:'6px', background:'var(--bg-section)', border:'1px solid var(--border-default)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <svg width="22" height="22" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="46" fill="#1a1a1a" stroke="var(--gold-primary)" strokeWidth="1.5" strokeOpacity="0.5"/>
                  <circle cx="60" cy="60" r="36" fill="#0f0f0f"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize:'0.8rem', color:'var(--text-primary)', fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>{item.name}</div>
                <div style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Qty: {item.quantity}</div>
              </div>
            </div>
            <span style={{ fontSize:'0.84rem', color:'var(--gold-primary)', fontFamily:'DM Mono, monospace', fontWeight:600, whiteSpace:'nowrap' }}>
              ₹{(item.price*item.quantity).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
      <div style={{ height:'1px', background:'var(--border-default)', margin:'0 0 14px' }}/>
      {[['Subtotal',`₹${cartTotal.toFixed(2)}`],['Shipping', shipping===0?'Free':`₹${shipping}`],['Tax (8%)',`₹${tax}`]].map(([l,v])=>(
        <div key={l} style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px' }}>
          <span style={{ fontSize:'0.82rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>{l}</span>
          <span style={{ fontSize:'0.84rem', color: v==='Free'?'#4ade80':'var(--text-secondary)', fontFamily:'DM Mono, monospace', fontWeight:500 }}>{v}</span>
        </div>
      ))}
      <div style={{ height:'1px', background:'var(--border-default)', margin:'12px 0' }}/>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'0.95rem', fontWeight:600, color:'var(--text-primary)', fontFamily:'DM Sans, sans-serif' }}>Total</span>
        <span style={{ fontFamily:'Playfair Display, serif', fontSize:'1.25rem', fontWeight:700, color:'var(--gold-primary)' }}>₹{grandTotal.toLocaleString()}</span>
      </div>
      {delivery?.address && (
        <>
          <div style={{ height:'1px', background:'var(--border-default)', margin:'16px 0 12px' }}/>
          <p style={{ fontSize:'0.7rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', marginBottom:'8px' }}>Delivering to</p>
          <p style={{ fontSize:'0.8rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', lineHeight:1.6 }}>
            {delivery.fullName}<br/>{delivery.address}, {delivery.city}<br/>{delivery.zip}, {delivery.country}
          </p>
        </>
      )}
    </div>
  )
}

export default Checkout