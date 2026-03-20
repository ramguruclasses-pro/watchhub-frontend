import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AuthModal from '../components/AuthModal.jsx'
import Footer from '../components/Footer.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import API from '../services/api.js'

// ─── Helpers ──────────────────────────────────────────────────────────
function StarRating({ rating, size=14, interactive=false, onRate }) {
  const [hover, setHover] = useState(0)
  return (
    <div style={{ display:'flex', gap:'3px' }}>
      {[1,2,3,4,5].map(i=>(
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={(interactive ? (hover||rating) : rating) >= i ? 'var(--gold-primary)' : 'none'}
          stroke="var(--gold-primary)" strokeWidth="1.5"
          style={{ cursor: interactive ? 'pointer' : 'default', transition:'fill 0.15s' }}
          onMouseEnter={()=>interactive && setHover(i)}
          onMouseLeave={()=>interactive && setHover(0)}
          onClick={()=>interactive && onRate && onRate(i)}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

// ─── Image Gallery ────────────────────────────────────────────────────
function ImageGallery({ product }) {
  const [selected, setSelected] = useState(0)
  const thumbColors = ['#D4AF37','#C0C0C0','#E85D04']

  // If product has image, show it + 2 SVG thumbs
  const hasImage = !!product.image

  return (
    <div style={{ display:'flex', gap:'16px' }}>
      {/* Thumbnails */}
      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
        {(hasImage ? [0,1,2] : [0,1,2]).map((_, i) => (
          <button key={i} onClick={()=>setSelected(i)}
            style={{ width:'68px', height:'68px', borderRadius:'10px', border:`2px solid ${selected===i?'var(--gold-primary)':'var(--border-default)'}`, background:selected===i?'var(--gold-subtle)':'var(--bg-card)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'all 0.2s', padding:0, overflow:'hidden' }}>
            {hasImage && i === 0
              ? <img src={product.image} alt={product.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'}/>
              : <svg width="50" height="50" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="48" fill="#1a1a1a" stroke={thumbColors[i]} strokeWidth="1.5" strokeOpacity="0.6"/>
                  <circle cx="60" cy="60" r="40" fill="#0f0f0f"/>
                  <line x1="60" y1="60" x2="60" y2="32" stroke={thumbColors[i]} strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="60" y1="60" x2="76" y2="50" stroke={thumbColors[i]} strokeWidth="1" strokeLinecap="round"/>
                  <circle cx="60" cy="60" r="3" fill={thumbColors[i]}/>
                </svg>
            }
          </button>
        ))}
      </div>

      {/* Main image */}
      <div style={{ flex:1, minHeight:'420px', borderRadius:'16px', background:'#141210', border:'1px solid var(--border-default)', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden', transition:'border-color 0.2s' }}
        onMouseEnter={e=>e.currentTarget.style.borderColor='var(--border-gold)'}
        onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border-default)'}>

        {/* Glow */}
        <div style={{ position:'absolute', inset:'30%', borderRadius:'50%', background:`radial-gradient(circle, ${thumbColors[selected]}18 0%, transparent 70%)`, filter:'blur(24px)' }}/>
        <div style={{ position:'absolute', width:'320px', height:'320px', borderRadius:'50%', border:'1px solid rgba(212,175,55,0.08)' }}/>
        <div style={{ position:'absolute', width:'260px', height:'260px', borderRadius:'50%', border:'1px solid rgba(212,175,55,0.12)' }}/>

        {/* Show real image if available and selected=0, else SVG */}
        {hasImage && selected === 0 ? (
          <img src={product.image} alt={product.name} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', zIndex:1 }} onError={e=>e.target.style.display='none'}/>
        ) : (
          <div style={{ position:'relative', zIndex:1 }}>
            <svg width="260" height="260" viewBox="0 0 320 320">
              <circle cx="160" cy="160" r="148" fill="none" stroke={thumbColors[selected]} strokeWidth="1.5" strokeOpacity="0.2"/>
              <rect x="144" y="4"   width="32" height="20" rx="6" fill={thumbColors[selected]} fillOpacity="0.15" stroke={thumbColors[selected]} strokeWidth="1" strokeOpacity="0.4"/>
              <rect x="144" y="296" width="32" height="20" rx="6" fill={thumbColors[selected]} fillOpacity="0.15" stroke={thumbColors[selected]} strokeWidth="1" strokeOpacity="0.4"/>
              <circle cx="160" cy="160" r="130" fill="#1a1a1a" stroke={thumbColors[selected]} strokeWidth="2.5" strokeOpacity="0.5"/>
              <circle cx="160" cy="160" r="112" fill="#0f0f0f"/>
              {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{ const a=(i*30-90)*Math.PI/180,iM=i%3===0,r1=iM?98:102,r2=iM?108:106; return <line key={i} x1={160+r1*Math.cos(a)} y1={160+r1*Math.sin(a)} x2={160+r2*Math.cos(a)} y2={160+r2*Math.sin(a)} stroke={thumbColors[selected]} strokeWidth={iM?2.5:1} strokeOpacity={iM?0.9:0.4} strokeLinecap="round"/> })}
              <line x1="160" y1="160" x2="160" y2="92"  stroke={thumbColors[selected]} strokeWidth="3"  strokeLinecap="round" strokeOpacity="0.95"/>
              <line x1="160" y1="160" x2="204" y2="130" stroke={thumbColors[selected]} strokeWidth="2"  strokeLinecap="round" strokeOpacity="0.8"/>
              <line x1="160" y1="175" x2="155" y2="76"  stroke="#e74c3c"               strokeWidth="1"  strokeLinecap="round" strokeOpacity="0.9"/>
              <circle cx="160" cy="160" r="5"   fill={thumbColors[selected]} fillOpacity="0.9"/>
              <circle cx="160" cy="160" r="2.5" fill="#0f0f0f"/>
              <text x="160" y="196" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="10" fill={thumbColors[selected]} fillOpacity="0.6" letterSpacing="3">WATCHHUB</text>
            </svg>
          </div>
        )}

        {product.offer > 0 && (
          <div style={{ position:'absolute', top:'16px', left:'16px', padding:'5px 10px', borderRadius:'6px', background:'#E85D04', color:'#fff', fontSize:'0.75rem', fontWeight:700, fontFamily:'DM Sans, sans-serif', zIndex:2 }}>
            {product.offer}% OFF
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Product Detail Page ──────────────────────────────────────────────
function ProductDetail() {
  const { id }         = useParams()
  const navigate       = useNavigate()
  const { addToCart }  = useCart()
  const { isLoggedIn, user } = useAuth()

  // ✅ Real product from DB
  const [product,     setProduct]     = useState(null)
  const [loading,     setLoading]     = useState(true)
  const [notFound,    setNotFound]    = useState(false)

  // ✅ Real reviews from DB
  const [reviews,     setReviews]     = useState([])
  const [revLoading,  setRevLoading]  = useState(true)

  const [qty,         setQty]         = useState(1)
  const [wished,      setWished]      = useState(false)
  const [activeTab,   setActiveTab]   = useState('description')
  const [added,       setAdded]       = useState(false)
  const [showLogin,   setShowLogin]   = useState(false)

  // Review form
  const [newRating,   setNewRating]   = useState(5)
  const [newComment,  setNewComment]  = useState('')
  const [submitting,  setSubmitting]  = useState(false)
  const [reviewDone,  setReviewDone]  = useState(false)
  const [reviewError, setReviewError] = useState('')

  // ✅ Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await API.get(`/products/${id}`)
        setProduct(res.data)
      } catch (e) {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  // ✅ Fetch reviews
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await API.get(`/products/${id}`)
        setReviews(res.data.reviews || [])
      } catch (e) { console.error(e) }
      finally { setRevLoading(false) }
    }
    fetchReviews()
  }, [id])

  const handleAddToCart = () => {
    addToCart(product, qty)
    setAdded(true)
    setTimeout(()=>setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addToCart(product, qty)
    navigate('/checkout')
  }

  // ✅ Submit review to backend
  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if (!isLoggedIn) { setShowLogin(true); return }
    if (!newComment.trim()) return
    setSubmitting(true)
    setReviewError('')
    try {
      await API.post(`/products/${id}/reviews`, {
        rating:  newRating,
        comment: newComment,
      })
      // Refresh reviews
      const res = await API.get(`/products/${id}`)
      setReviews(res.data.reviews || [])
      setNewComment('')
      setNewRating(5)
      setReviewDone(true)
      setTimeout(()=>setReviewDone(false), 3000)
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Error submitting review')
    } finally {
      setSubmitting(false)
    }
  }

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s,r)=>s+r.rating,0) / reviews.length).toFixed(1)
    : (product?.rating || 0).toFixed(1)

  // ─── Loading ──────────────────────────────────────────────────────
  if (loading) return (
    <div className="page-wrapper">
      <Navbar onLoginClick={()=>setShowLogin(true)}/>
      <div style={{ minHeight:'60vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg-page)', gap:'12px' }}>
        <div style={{ width:'28px', height:'28px', border:'2px solid rgba(212,175,55,0.2)', borderTopColor:'var(--gold-primary)', borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
        <span style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Loading product...</span>
      </div>
      <Footer/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  // ─── Not Found ────────────────────────────────────────────────────
  if (notFound || !product) return (
    <div className="page-wrapper">
      <Navbar onLoginClick={()=>setShowLogin(true)}/>
      <div style={{ minHeight:'60vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'var(--bg-page)', gap:'16px' }}>
        <span style={{ fontSize:'3rem' }}>🔍</span>
        <h2 style={{ fontFamily:'Playfair Display, serif', color:'var(--text-primary)' }}>Product not found</h2>
        <button onClick={()=>navigate('/shop')} className="btn-gold">Back to Shop</button>
      </div>
      <Footer/>
    </div>
  )

  const categoryName = product.category?.name || product.category || ''
  const stock = product.countInStock || 0

  return (
    <div className="page-wrapper">
      <Navbar onLoginClick={()=>setShowLogin(true)}/>

      {/* Breadcrumb */}
      <div style={{ background:'var(--bg-section)', padding:'18px 0', borderBottom:'1px solid var(--border-default)' }}>
        <div className="container-watch">
          <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'0.78rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            {[['Home','/'],['Shop','/shop'],[categoryName,`/shop?category=${categoryName}`]].map(([label,path],i,arr)=>(
              <span key={label} style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                <span onClick={()=>navigate(path)} style={{ cursor:'pointer', transition:'color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='var(--gold-primary)'}
                  onMouseLeave={e=>e.currentTarget.style.color='var(--text-muted)'}>
                  {label}
                </span>
                {i < arr.length-1 && <span>/</span>}
              </span>
            ))}
            <span>/</span>
            <span style={{ color:'var(--gold-primary)' }}>{product.name}</span>
          </div>
        </div>
      </div>

      <div style={{ background:'var(--bg-page)', padding:'56px 0' }}>
        <div className="container-watch">

          {/* ── Top: Gallery + Info ── */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'56px', alignItems:'start', marginBottom:'64px' }}>

            {/* Gallery */}
            <ImageGallery product={product}/>

            {/* Info */}
            <div>
              <span style={{ fontSize:'0.68rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', fontWeight:600 }}>
                {categoryName}
              </span>
              <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(1.6rem, 3vw, 2.2rem)', fontWeight:700, color:'var(--text-primary)', margin:'10px 0 16px', lineHeight:1.2 }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'24px' }}>
                <StarRating rating={Math.round(Number(avgRating))}/>
                <span style={{ fontSize:'0.82rem', fontWeight:600, color:'var(--gold-primary)', fontFamily:'DM Mono, monospace' }}>{avgRating}</span>
                <span style={{ fontSize:'0.78rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>({reviews.length} reviews)</span>
              </div>

              {/* Price */}
              <div style={{ display:'flex', alignItems:'baseline', gap:'12px', marginBottom:'8px' }}>
                <span style={{ fontFamily:'Playfair Display, serif', fontSize:'2rem', fontWeight:700, color:'var(--gold-primary)' }}>
                  ₹{Number(product.price).toLocaleString()}
                </span>
              </div>

              {/* Stock */}
              <p style={{ fontSize:'0.8rem', color: stock<=5 ? '#E85D04' : 'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginBottom:'28px' }}>
                {stock === 0 ? '✗ Out of stock' : stock <= 5 ? `⚠ Only ${stock} left in stock` : `✓ In stock (${stock} available)`}
              </p>

              <div style={{ height:'1px', background:'var(--border-default)', marginBottom:'28px' }}/>

              {/* Quantity */}
              <div style={{ marginBottom:'24px' }}>
                <label style={{ fontSize:'0.78rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', display:'block', marginBottom:'10px' }}>Quantity</label>
                <div style={{ display:'inline-flex', alignItems:'center', border:'1px solid var(--border-default)', borderRadius:'8px', overflow:'hidden' }}>
                  <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{ padding:'10px 16px', background:'var(--bg-card)', border:'none', cursor:'pointer', color:'var(--gold-primary)', fontSize:'1.1rem', fontWeight:700, transition:'background 0.15s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--gold-subtle)'}
                    onMouseLeave={e=>e.currentTarget.style.background='var(--bg-card)'}>−</button>
                  <span style={{ padding:'10px 24px', background:'var(--bg-card)', color:'var(--text-primary)', fontFamily:'DM Mono, monospace', fontSize:'1rem', fontWeight:600, borderLeft:'1px solid var(--border-default)', borderRight:'1px solid var(--border-default)', minWidth:'56px', textAlign:'center' }}>{qty}</span>
                  <button onClick={()=>setQty(q=>Math.min(stock,q+1))} style={{ padding:'10px 16px', background:'var(--bg-card)', border:'none', cursor:'pointer', color:'var(--gold-primary)', fontSize:'1.1rem', fontWeight:700, transition:'background 0.15s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--gold-subtle)'}
                    onMouseLeave={e=>e.currentTarget.style.background='var(--bg-card)'}>+</button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div style={{ display:'flex', gap:'12px', marginBottom:'20px', flexWrap:'wrap' }}>
                <button onClick={handleAddToCart} disabled={stock===0}
                  style={{ flex:1, minWidth:'140px', padding:'14px 20px', borderRadius:'10px', border:added?'none':'1px solid var(--gold-primary)', background:added?'var(--gold-primary)':'transparent', color:added?'#0a0a0a':'var(--gold-primary)', fontSize:'0.9rem', fontWeight:600, fontFamily:'DM Sans, sans-serif', cursor:stock===0?'not-allowed':'pointer', transition:'all 0.25s ease', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', opacity:stock===0?0.5:1 }}
                  onMouseEnter={e=>{ if(!added && stock>0) e.currentTarget.style.background='var(--gold-subtle)' }}
                  onMouseLeave={e=>{ if(!added) e.currentTarget.style.background='transparent' }}>
                  {added ? (
                    <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Added to Cart!</>
                  ) : (
                    <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>Add to Cart</>
                  )}
                </button>
                <button onClick={handleBuyNow} disabled={stock===0} className="btn-gold" style={{ flex:1, minWidth:'140px', padding:'14px 20px', opacity:stock===0?0.5:1, cursor:stock===0?'not-allowed':'pointer' }}>
                  Buy Now
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
              </div>

              {/* Wishlist */}
              <button onClick={()=>setWished(p=>!p)} style={{ width:'100%', padding:'11px', borderRadius:'10px', border:'1px solid var(--border-default)', background:'transparent', color:wished?'var(--gold-primary)':'var(--text-muted)', fontSize:'0.85rem', fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-gold)'; e.currentTarget.style.background='var(--gold-subtle)'; e.currentTarget.style.color='var(--gold-primary)' }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border-default)'; e.currentTarget.style.background='transparent'; if(!wished) e.currentTarget.style.color='var(--text-muted)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill={wished?'var(--gold-primary)':'none'} stroke="var(--gold-primary)" strokeWidth="1.8">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                </svg>
                {wished ? 'Saved to Wishlist' : 'Add to Wishlist'}
              </button>

              {/* Trust badges */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginTop:'24px' }}>
                {[['🛡','Authentic Guarantee'],['🚚','Free Shipping ₹1000+'],['↩','30-Day Returns'],['🔒','Secure Payment']].map(([icon,label])=>(
                  <div key={label} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'10px 12px', borderRadius:'8px', border:'1px solid var(--border-default)', background:'var(--bg-card)' }}>
                    <span style={{ fontSize:'16px' }}>{icon}</span>
                    <span style={{ fontSize:'0.74rem', color:'var(--text-secondary)', fontFamily:'DM Sans, sans-serif' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Tabs ── */}
          <div>
            <div style={{ display:'flex', borderBottom:'1px solid var(--border-default)', marginBottom:'36px' }}>
              {['description','reviews'].map(tab=>(
                <button key={tab} onClick={()=>setActiveTab(tab)} style={{ padding:'14px 28px', background:'transparent', border:'none', borderBottom:`2px solid ${activeTab===tab?'var(--gold-primary)':'transparent'}`, color:activeTab===tab?'var(--gold-primary)':'var(--text-muted)', fontSize:'0.9rem', fontWeight:activeTab===tab?600:400, fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s', marginBottom:'-1px', display:'flex', alignItems:'center', gap:'8px' }}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {tab==='reviews' && (
                    <span style={{ padding:'2px 7px', borderRadius:'10px', background:activeTab===tab?'var(--gold-primary)':'var(--bg-card)', color:activeTab===tab?'#0a0a0a':'var(--text-muted)', fontSize:'0.7rem', fontWeight:700, fontFamily:'DM Mono, monospace' }}>
                      {reviews.length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Description */}
            {activeTab === 'description' && (
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'48px', alignItems:'start' }}>
                <div>
                  <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.3rem', color:'var(--text-primary)', marginBottom:'16px' }}>About this watch</h3>
                  <p style={{ fontSize:'0.92rem', color:'var(--text-secondary)', lineHeight:1.8, fontFamily:'DM Sans, sans-serif' }}>
                    {product.description || 'No description available.'}
                  </p>
                </div>
                <div>
                  <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.3rem', color:'var(--text-primary)', marginBottom:'16px' }}>Specifications</h3>
                  <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                    {[
                      ['Category',  categoryName],
                      ['Price',     `₹${Number(product.price).toLocaleString()}`],
                      ['Stock',     `${stock} units`],
                      ['Rating',    `${avgRating} / 5`],
                      ['Reviews',   `${reviews.length} reviews`],
                    ].map(([k,v])=>(
                      <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'10px 14px', borderRadius:'8px', background:'var(--bg-card)', border:'1px solid var(--border-default)' }}>
                        <span style={{ fontSize:'0.82rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>{k}</span>
                        <span style={{ fontSize:'0.82rem', color:'var(--text-primary)', fontFamily:'DM Mono, monospace', fontWeight:500 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Reviews */}
            {activeTab === 'reviews' && (
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'48px', alignItems:'start' }}>

                {/* Existing reviews */}
                <div>
                  <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.2rem', color:'var(--text-primary)', marginBottom:'20px' }}>
                    Customer Reviews
                    <span style={{ marginLeft:'10px', fontSize:'0.85rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontWeight:400 }}>Avg {avgRating} / 5</span>
                  </h3>
                  <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
                    {revLoading ? (
                      <p style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontSize:'0.88rem' }}>Loading reviews...</p>
                    ) : reviews.length === 0 ? (
                      <p style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontSize:'0.88rem' }}>No reviews yet. Be the first!</p>
                    ) : reviews.map((r,i)=>(
                      <div key={r._id || i} style={{ padding:'18px', borderRadius:'12px', border:'1px solid var(--border-default)', background:'var(--bg-card)', transition:'border-color 0.2s' }}
                        onMouseEnter={e=>e.currentTarget.style.borderColor='var(--border-gold)'}
                        onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border-default)'}>
                        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'10px' }}>
                          <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                            <div style={{ width:'32px', height:'32px', borderRadius:'50%', background:'var(--gold-primary)', color:'#0a0a0a', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.78rem', fontWeight:700 }}>
                              {(r.name || r.user || 'U').charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div style={{ fontSize:'0.85rem', fontWeight:500, color:'var(--text-primary)', fontFamily:'DM Sans, sans-serif' }}>{r.name || r.user || 'User'}</div>
                              <div style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>{r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : 'Recently'}</div>
                            </div>
                          </div>
                          <StarRating rating={r.rating} size={13}/>
                        </div>
                        <p style={{ fontSize:'0.86rem', color:'var(--text-secondary)', lineHeight:1.6, fontFamily:'DM Sans, sans-serif' }}>{r.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add review form */}
                <div>
                  <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.2rem', color:'var(--text-primary)', marginBottom:'20px' }}>Write a Review</h3>

                  {reviewDone && (
                    <div style={{ padding:'12px 16px', borderRadius:'8px', background:'rgba(212,175,55,0.1)', border:'1px solid var(--border-gold)', color:'var(--gold-primary)', fontSize:'0.84rem', fontFamily:'DM Sans, sans-serif', marginBottom:'16px' }}>
                      ✓ Your review has been submitted!
                    </div>
                  )}
                  {reviewError && (
                    <div style={{ padding:'12px 16px', borderRadius:'8px', background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.3)', color:'#f87171', fontSize:'0.84rem', fontFamily:'DM Sans, sans-serif', marginBottom:'16px' }}>
                      ✗ {reviewError}
                    </div>
                  )}

                  <form onSubmit={handleSubmitReview} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
                    <div>
                      <label style={{ fontSize:'0.76rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', display:'block', marginBottom:'10px' }}>Your Rating</label>
                      <StarRating rating={newRating} size={28} interactive onRate={setNewRating}/>
                    </div>
                    <div>
                      <label style={{ fontSize:'0.76rem', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', display:'block', marginBottom:'8px' }}>Your Review</label>
                      <textarea rows={5} placeholder="Share your experience with this watch..."
                        value={newComment} onChange={e=>setNewComment(e.target.value)} required
                        style={{ width:'100%', padding:'12px 14px', background:'var(--bg-input)', border:'1px solid var(--border-default)', borderRadius:'10px', color:'var(--text-primary)', fontSize:'0.86rem', fontFamily:'DM Sans, sans-serif', resize:'vertical', outline:'none', transition:'border-color 0.2s', lineHeight:1.6 }}
                        onFocus={e=>e.target.style.borderColor='var(--border-gold)'}
                        onBlur={e=>e.target.style.borderColor='var(--border-default)'}
                      />
                    </div>
                    {!isLoggedIn && (
                      <p style={{ fontSize:'0.8rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
                        Please{' '}
                        <span onClick={()=>setShowLogin(true)} style={{ color:'var(--gold-primary)', cursor:'pointer', textDecoration:'underline' }}>login</span>
                        {' '}to submit a review.
                      </p>
                    )}
                    <button type="submit" disabled={submitting} className="btn-gold" style={{ opacity:submitting?0.7:1 }}>
                      {submitting ? 'Submitting...' : 'Submit Review'}
                      {!submitting && <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showLogin && <AuthModal onClose={()=>setShowLogin(false)}/>}
      <Footer/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}

export default ProductDetail