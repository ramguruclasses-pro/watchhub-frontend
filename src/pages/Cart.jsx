import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AuthModal from '../components/AuthModal.jsx'
import Footer from '../components/Footer.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function Cart() {
  const navigate = useNavigate()
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal, cartIsEmpty } = useCart()
  const { isLoggedIn } = useAuth()
  const [showLogin, setShowLogin] = useState(false)

  const shipping   = cartTotal >= 1000 ? 0 : 99
  const tax        = +(cartTotal * 0.08).toFixed(2)
  const grandTotal = +(cartTotal + shipping + tax).toFixed(2)

  const handleCheckout = () => {
    if (!isLoggedIn) { setShowLogin(true); return }
    navigate('/checkout')
  }

  return (
    <div className="page-wrapper">
      <Navbar onLoginClick={() => setShowLogin(true)} />

      {/* Header */}
      <div style={{ background:'var(--bg-section)', padding:'48px 0 36px', borderBottom:'1px solid var(--border-default)' }}>
        <div className="container-watch">
          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px', fontSize:'0.78rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            <span onClick={()=>navigate('/')} style={{ cursor:'pointer' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--gold-primary)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--text-muted)'}>Home</span>
            <span>/</span>
            <span style={{ color:'var(--gold-primary)' }}>Cart</span>
          </div>
          <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(1.8rem, 3vw, 2.4rem)', fontWeight:700, color:'var(--text-primary)' }}>
            Shopping Cart
          </h1>
          {!cartIsEmpty && (
            <p style={{ fontSize:'0.88rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginTop:'6px' }}>
              {cartItems.reduce((s,i)=>s+i.quantity,0)} item{cartItems.reduce((s,i)=>s+i.quantity,0)!==1?'s':''} in your cart
            </p>
          )}
        </div>
      </div>

      <div style={{ background:'var(--bg-page)', padding:'48px 0 80px' }}>
        <div className="container-watch">

          {cartIsEmpty ? (
            <div style={{ textAlign:'center', padding:'80px 20px' }}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin:'0 auto 24px', display:'block' }}>
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.6rem', color:'var(--text-primary)', marginBottom:'12px' }}>Your cart is empty</h2>
              <p style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginBottom:'28px', fontSize:'0.9rem' }}>
                Looks like you haven't added any watches yet.
              </p>
              <button onClick={()=>navigate('/shop')} className="btn-gold" style={{ padding:'13px 36px' }}>
                Browse Watches
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
            </div>
          ) : (
            // ✅ cart-grid class added — stacks on mobile
            <div className="cart-grid" style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:'32px', alignItems:'start' }}>

              {/* Cart Items */}
              <div>
                {/* ✅ cart-table-header — hidden on mobile */}
                <div className="cart-table-header" style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 40px', gap:'16px', padding:'0 0 12px', borderBottom:'1px solid var(--border-default)', marginBottom:'16px' }}>
                  {['Product','Quantity','Subtotal',''].map(h=>(
                    <span key={h} style={{ fontSize:'0.7rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:600 }}>{h}</span>
                  ))}
                </div>

                <div style={{ display:'flex', flexDirection:'column', gap:'0' }}>
                  {cartItems.map((item) => (
                    // ✅ cart-item class added
                    <div key={item._id} className="cart-item" style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 40px', gap:'16px', padding:'20px 0', borderBottom:'1px solid var(--border-default)', alignItems:'center', animation:'fadeIn 0.3s ease' }}>

                      {/* Product info */}
                      <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
                        <div onClick={()=>navigate(`/product/${item._id}`)} style={{ width:'72px', height:'72px', borderRadius:'10px', background:'#161612', border:'1px solid var(--border-default)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, transition:'border-color 0.2s', overflow:'hidden' }}
                          onMouseEnter={e=>e.currentTarget.style.borderColor='var(--border-gold)'}
                          onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border-default)'}>
                          {item.image
                            ? <img src={item.image} alt={item.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'}/>
                            : <svg width="48" height="48" viewBox="0 0 120 120">
                                <circle cx="60" cy="60" r="48" fill="#1a1a1a" stroke="var(--gold-primary)" strokeWidth="1.5" strokeOpacity="0.5"/>
                                <circle cx="60" cy="60" r="40" fill="#0f0f0f"/>
                                <line x1="60" y1="60" x2="60" y2="32" stroke="var(--gold-primary)" strokeWidth="1.5" strokeLinecap="round"/>
                                <line x1="60" y1="60" x2="76" y2="50" stroke="var(--gold-primary)" strokeWidth="1" strokeLinecap="round"/>
                                <circle cx="60" cy="60" r="3" fill="var(--gold-primary)"/>
                              </svg>
                          }
                        </div>
                        <div>
                          <h4 onClick={()=>navigate(`/product/${item._id}`)} style={{ fontFamily:'Playfair Display, serif', fontSize:'0.95rem', fontWeight:600, color:'var(--text-primary)', cursor:'pointer', marginBottom:'4px', transition:'color 0.2s' }}
                            onMouseEnter={e=>e.currentTarget.style.color='var(--gold-primary)'}
                            onMouseLeave={e=>e.currentTarget.style.color='var(--text-primary)'}>
                            {item.name}
                          </h4>
                          <div style={{ fontSize:'0.72rem', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'4px' }}>
                            {item.category?.name || item.category || 'Watch'}
                          </div>
                          <div style={{ fontSize:'0.82rem', color:'var(--text-muted)', fontFamily:'DM Mono, monospace' }}>
                            ₹{Number(item.price).toLocaleString()} each
                          </div>
                        </div>
                      </div>

                      {/* Quantity */}
                      <div style={{ display:'inline-flex', alignItems:'center', border:'1px solid var(--border-default)', borderRadius:'8px', overflow:'hidden', width:'fit-content' }}>
                        <button onClick={()=>updateQuantity(item._id, item.quantity-1)}
                          style={{ padding:'8px 12px', background:'var(--bg-card)', border:'none', cursor:'pointer', color:'var(--gold-primary)', fontSize:'1rem', fontWeight:700, transition:'background 0.15s' }}
                          onMouseEnter={e=>e.currentTarget.style.background='var(--gold-subtle)'}
                          onMouseLeave={e=>e.currentTarget.style.background='var(--bg-card)'}>−</button>
                        <span style={{ padding:'8px 14px', background:'var(--bg-section)', color:'var(--text-primary)', fontFamily:'DM Mono, monospace', fontSize:'0.9rem', fontWeight:600, borderLeft:'1px solid var(--border-default)', borderRight:'1px solid var(--border-default)', minWidth:'42px', textAlign:'center' }}>{item.quantity}</span>
                        <button onClick={()=>updateQuantity(item._id, item.quantity+1)}
                          style={{ padding:'8px 12px', background:'var(--bg-card)', border:'none', cursor:'pointer', color:'var(--gold-primary)', fontSize:'1rem', fontWeight:700, transition:'background 0.15s' }}
                          onMouseEnter={e=>e.currentTarget.style.background='var(--gold-subtle)'}
                          onMouseLeave={e=>e.currentTarget.style.background='var(--bg-card)'}>+</button>
                      </div>

                      {/* Subtotal */}
                      <span style={{ fontFamily:'Playfair Display, serif', fontSize:'1rem', fontWeight:700, color:'var(--gold-primary)' }}>
                        ₹{(Number(item.price) * item.quantity).toLocaleString()}
                      </span>

                      {/* Remove */}
                      <button onClick={()=>removeFromCart(item._id)}
                        style={{ width:'32px', height:'32px', borderRadius:'8px', border:'1px solid transparent', background:'transparent', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-muted)', transition:'all 0.2s' }}
                        onMouseEnter={e=>{ e.currentTarget.style.background='rgba(232,93,4,0.1)'; e.currentTarget.style.borderColor='rgba(232,93,4,0.3)'; e.currentTarget.style.color='#E85D04' }}
                        onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='transparent'; e.currentTarget.style.color='var(--text-muted)' }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>

                {/* Bottom actions */}
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:'20px', flexWrap:'wrap', gap:'12px' }}>
                  <button onClick={()=>navigate('/shop')} className="btn-outline" style={{ fontSize:'0.84rem', padding:'10px 22px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                    Continue Shopping
                  </button>
                  <button onClick={clearCart}
                    style={{ padding:'10px 22px', borderRadius:'8px', border:'1px solid rgba(232,93,4,0.3)', background:'transparent', color:'#E85D04', fontSize:'0.84rem', fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(232,93,4,0.08)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-gold)', borderRadius:'16px', padding:'28px', position:'sticky', top:'90px' }}>
                <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.15rem', color:'var(--text-primary)', marginBottom:'24px' }}>Order Summary</h3>

                <div style={{ display:'flex', flexDirection:'column', gap:'12px', marginBottom:'20px' }}>
                  {[
                    { label:'Subtotal',  value:`₹${cartTotal.toFixed(2)}` },
                    { label:'Shipping',  value: shipping===0 ? 'Free' : `₹${shipping}` },
                    { label:'Tax (8%)',  value:`₹${tax}` },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                      <span style={{ fontSize:'0.86rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>{label}</span>
                      <span style={{ fontSize:'0.9rem', color: value==='Free' ? '#4ade80' : 'var(--text-secondary)', fontFamily:'DM Mono, monospace', fontWeight:500 }}>{value}</span>
                    </div>
                  ))}
                </div>

                <div style={{ height:'1px', background:'var(--border-default)', margin:'0 0 16px' }}/>

                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px' }}>
                  <span style={{ fontSize:'1rem', fontWeight:600, color:'var(--text-primary)', fontFamily:'DM Sans, sans-serif' }}>Total</span>
                  <span style={{ fontFamily:'Playfair Display, serif', fontSize:'1.4rem', fontWeight:700, color:'var(--gold-primary)' }}>₹{grandTotal.toLocaleString()}</span>
                </div>

                {shipping === 0 && (
                  <div style={{ padding:'8px 12px', borderRadius:'6px', background:'rgba(74,222,128,0.08)', border:'1px solid rgba(74,222,128,0.2)', color:'#4ade80', fontSize:'0.76rem', fontFamily:'DM Sans, sans-serif', marginBottom:'16px', display:'flex', alignItems:'center', gap:'6px' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    You qualify for free shipping!
                  </div>
                )}

                <button onClick={handleCheckout} className="btn-gold" style={{ width:'100%', padding:'14px', fontSize:'0.95rem', justifyContent:'center' }}>
                  Proceed to Checkout
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>

                <div style={{ marginTop:'16px', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                  <span style={{ fontSize:'0.74rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Secure checkout — SSL encrypted</span>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      {showLogin && <AuthModal onClose={()=>setShowLogin(false)}/>}
      <Footer />
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}

export default Cart