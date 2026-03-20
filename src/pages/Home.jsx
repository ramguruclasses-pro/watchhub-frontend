import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AuthModal from '../components/AuthModal.jsx'
import Footer from '../components/Footer.jsx'
import { useCart } from '../context/CartContext.jsx'
import API from '../services/api.js'

// ─── Data ────────────────────────────────────────────────────────────
const SLIDES = [
  { id:1, badge:'New Collection 2025', title:'Precision\nCrafted for\nEternity',      subtitle:'Discover timepieces that transcend generations. Swiss movement, flawless design.',       cta:'Shop Now',           ctaLink:'/shop',               accent:'#D4AF37', bg:'#0f0c07', watchColor:'#D4AF37' },
  { id:2, badge:'Luxury Series',       title:'Time is\nYour Most\nPrecious Asset',    subtitle:"Handcrafted luxury watches from the world's finest ateliers.",                           cta:'Explore Collection', ctaLink:'/shop',                 accent:'#C0C0C0', bg:'#080a0f', watchColor:'#C0C0C0' },
  { id:3, badge:'Sport Edition',       title:'Built for\nThose Who\nNever Stop',      subtitle:'Rugged, precise, and stylish. Engineered for every adventure.',                          cta:'View Sport Watches', ctaLink:'/shop',                 accent:'#E85D04', bg:'#0f0800', watchColor:'#E85D04' },
]

const BRANDS = ['Rolex','Omega','TAG Heuer','Seiko','Casio','Tissot','Longines','Breitling']

// ─── Helpers ──────────────────────────────────────────────────────────
function StarRating({ rating, size = 14 }) {
  return (
    <div style={{ display:'flex', gap:'2px' }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? 'var(--gold-primary)' : 'none'}
          stroke="var(--gold-primary)" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

function SectionHeading({ subtitle, title, center = true }) {
  return (
    <div style={{ textAlign: center?'center':'left', marginBottom:'48px' }}>
      <p style={{ fontSize:'0.7rem', letterSpacing:'0.22em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', fontWeight:600, marginBottom:'10px' }}>{subtitle}</p>
      <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(1.8rem, 3vw, 2.6rem)', fontWeight:700, color:'var(--text-primary)', lineHeight:1.2 }}>{title}</h2>
      <div style={{ width:'48px', height:'2px', background:'var(--gold-primary)', margin: center?'16px auto 0':'16px 0 0', borderRadius:'1px' }}/>
    </div>
  )
}

// ─── Watch Face SVG ───────────────────────────────────────────────────
function WatchFace({ color='#D4AF37', size=320 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 320 320" style={{ display:'block', margin:'0 auto' }}>
      <circle cx="160" cy="160" r="148" fill="none" stroke={color} strokeWidth="2" strokeOpacity="0.3"/>
      <rect x="144" y="4"   width="32" height="20" rx="6" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1" strokeOpacity="0.4"/>
      <rect x="144" y="296" width="32" height="20" rx="6" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1" strokeOpacity="0.4"/>
      <circle cx="160" cy="160" r="130" fill="#1a1a1a" stroke={color} strokeWidth="3" strokeOpacity="0.5"/>
      <circle cx="160" cy="160" r="118" fill="none" stroke={color} strokeWidth="0.8" strokeOpacity="0.2"/>
      <circle cx="160" cy="160" r="112" fill="#0f0f0f"/>
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
        const a=(i*30-90)*Math.PI/180, iM=i%3===0, r1=iM?98:102, r2=iM?108:106
        return <line key={i} x1={160+r1*Math.cos(a)} y1={160+r1*Math.sin(a)} x2={160+r2*Math.cos(a)} y2={160+r2*Math.sin(a)} stroke={color} strokeWidth={iM?2.5:1} strokeOpacity={iM?0.9:0.4} strokeLinecap="round"/>
      })}
      <circle cx="160" cy="160" r="40" fill="none" stroke={color} strokeWidth="0.5" strokeOpacity="0.2"/>
      <line x1="160" y1="160" x2="160" y2="92"  stroke={color}   strokeWidth="3"  strokeLinecap="round" strokeOpacity="0.95"/>
      <line x1="160" y1="160" x2="204" y2="130" stroke={color}   strokeWidth="2"  strokeLinecap="round" strokeOpacity="0.8"/>
      <line x1="160" y1="175" x2="155" y2="76"  stroke="#e74c3c" strokeWidth="1"  strokeLinecap="round" strokeOpacity="0.9"/>
      <circle cx="160" cy="160" r="5"   fill={color}   fillOpacity="0.9"/>
      <circle cx="160" cy="160" r="2.5" fill="#0f0f0f"/>
      <text x="160" y="196" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="10" fill={color} fillOpacity="0.7" letterSpacing="3">WATCHHUB</text>
      <rect x="284" y="152" width="18" height="16" rx="4" fill="#1a1a1a" stroke={color} strokeWidth="1" strokeOpacity="0.4"/>
    </svg>
  )
}

// ─── Hero Slider ──────────────────────────────────────────────────────
function HeroSlider() {
  const navigate = useNavigate()

  const [customImages, setCustomImages] = useState([])
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('sliderImages') || '[]')
    setCustomImages(saved)
  }, [])

  const [imgIndex, setImgIndex] = useState(0)
  const [imgAnim,  setImgAnim]  = useState(false)

  const goToImg = useCallback((i) => {
    if (imgAnim) return
    setImgAnim(true)
    setTimeout(() => { setImgIndex(i); setImgAnim(false) }, 300)
  }, [imgAnim])

  const nextImg = useCallback(() => goToImg((imgIndex + 1) % customImages.length), [imgIndex, goToImg, customImages.length])
  const prevImg = useCallback(() => goToImg((imgIndex - 1 + customImages.length) % customImages.length), [imgIndex, goToImg, customImages.length])

  useEffect(() => {
    if (customImages.length > 1) {
      const t = setInterval(nextImg, 5000)
      return () => clearInterval(t)
    }
  }, [nextImg, customImages.length])

  const [current,  setCurrent]  = useState(0)
  const [animating,setAnimating] = useState(false)

  const goTo = useCallback((i) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => { setCurrent(i); setAnimating(false) }, 300)
  }, [animating])

  const next = useCallback(() => goTo((current+1) % SLIDES.length), [current, goTo])
  const prev = useCallback(() => goTo((current-1+SLIDES.length) % SLIDES.length), [current, goTo])

  useEffect(() => {
    if (customImages.length === 0) {
      const t = setInterval(next, 5000)
      return () => clearInterval(t)
    }
  }, [next, customImages.length])

  const s = SLIDES[current]

  // ✅ FIX 1: navigate use karo — Link nahi
  const handleCta = () => navigate(s.ctaLink)
  const handleShop = () => navigate('/shop')

  if (customImages.length > 0) {
    return (
      <div style={{ position:'relative', width:'100%', minHeight:'92vh', background:s.bg, overflow:'hidden', display:'flex', alignItems:'center' }}>
        {[700,550].map((sz,i) => (
          <div key={sz} style={{ position:'absolute', right:'-10%', top:'50%', transform:'translateY(-50%)', width:`${sz}px`, height:`${sz}px`, borderRadius:'50%', border:`1px solid ${s.accent}${i===0?'18':'25'}`, pointerEvents:'none' }}/>
        ))}
        <div className="container-watch" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center', padding:'5rem 2rem' }}>
          <div style={{ opacity:animating?0:1, transform:animating?'translateX(-20px)':'translateX(0)', transition:'opacity 0.4s ease, transform 0.4s ease' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'20px', border:`1px solid ${s.accent}50`, background:`${s.accent}12`, marginBottom:'24px' }}>
              <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:s.accent, animation:'pulse 2s infinite' }}/>
              <span style={{ fontSize:'0.72rem', letterSpacing:'0.18em', textTransform:'uppercase', color:s.accent, fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>{s.badge}</span>
            </div>
            <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(2.5rem, 5vw, 4.5rem)', fontWeight:700, lineHeight:1.1, color:'#f5f5f5', marginBottom:'24px' }}>
              {s.title.split('\n').map((line,i) => (
                <span key={i} style={{ display:'block' }}>
                  {i===1 ? <span style={{color:s.accent}}>{line}</span> : line}
                </span>
              ))}
            </h1>
            <p style={{ fontSize:'1rem', color:'rgba(255,255,255,0.55)', lineHeight:1.7, maxWidth:'420px', marginBottom:'36px', fontFamily:'DM Sans, sans-serif' }}>{s.subtitle}</p>
            <div style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
              <button onClick={handleCta} style={{ padding:'14px 32px', borderRadius:'8px', border:'none', background:s.accent, color:'#0a0a0a', fontSize:'0.9rem', fontWeight:600, fontFamily:'DM Sans, sans-serif', letterSpacing:'0.04em', cursor:'pointer', transition:'all 0.25s ease', display:'inline-flex', alignItems:'center', gap:'8px' }}
                onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow=`0 8px 24px ${s.accent}40` }}
                onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}>
                {s.cta}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
              <button onClick={handleShop} style={{ padding:'14px 32px', borderRadius:'8px', border:`1px solid ${s.accent}40`, background:'transparent', color:s.accent, fontSize:'0.9rem', fontWeight:500, fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.25s ease' }}
                onMouseEnter={e=>{ e.currentTarget.style.background=`${s.accent}15`; e.currentTarget.style.transform='translateY(-2px)' }}
                onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='translateY(0)' }}>
                View All
              </button>
            </div>
            <div style={{ display:'flex', gap:'32px', marginTop:'48px', paddingTop:'32px', borderTop:'1px solid rgba(255,255,255,0.08)' }}>
              {[['500+','Watch Brands'],['12K+','Happy Customers'],['99%','Satisfaction Rate']].map(([v,l])=>(
                <div key={l}>
                  <div style={{ fontFamily:'Playfair Display, serif', fontSize:'1.6rem', fontWeight:700, color:s.accent, lineHeight:1 }}>{v}</div>
                  <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.4)', marginTop:'4px', fontFamily:'DM Sans, sans-serif', letterSpacing:'0.08em', textTransform:'uppercase' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display:'flex', justifyContent:'center', alignItems:'center' }}>
            <div style={{ position:'relative', width:'100%', maxWidth:'480px' }}>
              <div style={{ position:'absolute', inset:'-20px', borderRadius:'28px', background:`radial-gradient(ellipse at center, ${s.accent}25 0%, transparent 70%)`, filter:'blur(24px)', pointerEvents:'none' }}/>
              <div style={{ position:'relative', borderRadius:'20px', overflow:'hidden', border:`1px solid ${s.accent}35`, boxShadow:`0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px ${s.accent}15`, opacity:imgAnim?0:1, transform:imgAnim?'scale(0.97)':'scale(1)', transition:'opacity 0.35s ease, transform 0.35s ease' }}>
                <img src={customImages[imgIndex]} alt={`Slide ${imgIndex+1}`} style={{ width:'100%', aspectRatio:'4/3', objectFit:'cover', display:'block' }}/>
                <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'45%', background:`linear-gradient(to top, ${s.accent}30 0%, transparent 100%)`, pointerEvents:'none' }}/>
                <div style={{ position:'absolute', top:0, left:0, right:0, height:'2px', background:`linear-gradient(90deg, transparent, ${s.accent}, transparent)`, opacity:0.7 }}/>
                <div style={{ position:'absolute', bottom:'14px', right:'14px', display:'flex', alignItems:'center', gap:'6px', padding:'5px 10px', borderRadius:'8px', backdropFilter:'blur(8px)', background:'rgba(0,0,0,0.55)', border:`1px solid ${s.accent}35` }}>
                  <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:s.accent, animation:'pulse 2s infinite' }}/>
                  <span style={{ fontFamily:'DM Mono, monospace', fontSize:'0.7rem', color:'rgba(255,255,255,0.7)', letterSpacing:'0.08em' }}>{String(imgIndex+1).padStart(2,'0')} / {String(customImages.length).padStart(2,'0')}</span>
                </div>
              </div>
              {customImages.length > 1 && (
                <>
                  <div style={{ display:'flex', justifyContent:'center', gap:'8px', marginTop:'16px' }}>
                    {customImages.map((_,i) => (
                      <button key={i} onClick={()=>goToImg(i)} style={{ width:i===imgIndex?'24px':'7px', height:'7px', borderRadius:'4px', background:i===imgIndex?s.accent:'rgba(255,255,255,0.2)', border:'none', cursor:'pointer', transition:'all 0.3s ease', padding:0 }}/>
                    ))}
                  </div>
                  {[{fn:prevImg,side:'left',pts:'15 18 9 12 15 6'},{fn:nextImg,side:'right',pts:'9 18 15 12 9 6'}].map(({fn,side,pts})=>(
                    <button key={side} onClick={fn} style={{ position:'absolute', top:'42%', [side]:'-18px', transform:'translateY(-50%)', width:'36px', height:'36px', borderRadius:'50%', border:`1px solid ${s.accent}40`, background:'rgba(0,0,0,0.7)', color:s.accent, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', zIndex:10, backdropFilter:'blur(4px)' }}
                      onMouseEnter={e=>{ e.currentTarget.style.background=s.accent; e.currentTarget.style.color='#0a0a0a' }}
                      onMouseLeave={e=>{ e.currentTarget.style.background='rgba(0,0,0,0.7)'; e.currentTarget.style.color=s.accent }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points={pts}/></svg>
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
        <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(.85)}}`}</style>
      </div>
    )
  }

  return (
    <div style={{ position:'relative', width:'100%', minHeight:'92vh', background:s.bg, overflow:'hidden', transition:'background 0.8s ease', display:'flex', alignItems:'center' }}>
      {[700,550].map((sz,i) => <div key={sz} style={{ position:'absolute', right:'-10%', top:'50%', transform:'translateY(-50%)', width:`${sz}px`, height:`${sz}px`, borderRadius:'50%', border:`1px solid ${s.accent}${i===0?'18':'25'}`, pointerEvents:'none' }}/>)}
      <div className="container-watch" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center', padding:'5rem 2rem' }}>
        <div style={{ opacity:animating?0:1, transform:animating?'translateX(-20px)':'translateX(0)', transition:'opacity 0.4s ease, transform 0.4s ease' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'20px', border:`1px solid ${s.accent}50`, background:`${s.accent}12`, marginBottom:'24px' }}>
            <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:s.accent, animation:'pulse 2s infinite' }}/>
            <span style={{ fontSize:'0.72rem', letterSpacing:'0.18em', textTransform:'uppercase', color:s.accent, fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>{s.badge}</span>
          </div>
          <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(2.5rem, 5vw, 4.5rem)', fontWeight:700, lineHeight:1.1, color:'#f5f5f5', marginBottom:'24px' }}>
            {s.title.split('\n').map((line,i) => <span key={i} style={{ display:'block' }}>{i===1?<span style={{color:s.accent}}>{line}</span>:line}</span>)}
          </h1>
          <p style={{ fontSize:'1rem', color:'rgba(255,255,255,0.55)', lineHeight:1.7, maxWidth:'420px', marginBottom:'36px', fontFamily:'DM Sans, sans-serif' }}>{s.subtitle}</p>
          <div style={{ display:'flex', gap:'14px', flexWrap:'wrap' }}>
            <button onClick={handleCta} style={{ padding:'14px 32px', borderRadius:'8px', border:'none', background:s.accent, color:'#0a0a0a', fontSize:'0.9rem', fontWeight:600, fontFamily:'DM Sans, sans-serif', letterSpacing:'0.04em', cursor:'pointer', transition:'all 0.25s ease', display:'inline-flex', alignItems:'center', gap:'8px' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow=`0 8px 24px ${s.accent}40` }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}>
              {s.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <button onClick={handleShop} style={{ padding:'14px 32px', borderRadius:'8px', border:`1px solid ${s.accent}40`, background:'transparent', color:s.accent, fontSize:'0.9rem', fontWeight:500, fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.25s ease' }}
              onMouseEnter={e=>{ e.currentTarget.style.background=`${s.accent}15`; e.currentTarget.style.transform='translateY(-2px)' }}
              onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='translateY(0)' }}>
              View All
            </button>
          </div>
          <div style={{ display:'flex', gap:'32px', marginTop:'48px', paddingTop:'32px', borderTop:'1px solid rgba(255,255,255,0.08)' }}>
            {[['500+','Watch Brands'],['12K+','Happy Customers'],['99%','Satisfaction Rate']].map(([v,l])=>(
              <div key={l}>
                <div style={{ fontFamily:'Playfair Display, serif', fontSize:'1.6rem', fontWeight:700, color:s.accent, lineHeight:1 }}>{v}</div>
                <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.4)', marginTop:'4px', fontFamily:'DM Sans, sans-serif', letterSpacing:'0.08em', textTransform:'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display:'flex', justifyContent:'center', alignItems:'center', opacity:animating?0:1, transform:animating?'scale(0.92) rotate(5deg)':'scale(1) rotate(0deg)', transition:'opacity 0.4s ease, transform 0.5s ease' }}>
          <div style={{ position:'relative', padding:'20px' }}>
            <div style={{ position:'absolute', inset:'20px', borderRadius:'50%', background:`radial-gradient(circle, ${s.accent}20 0%, transparent 70%)`, filter:'blur(20px)' }}/>
            <WatchFace color={s.watchColor} size={340}/>
          </div>
        </div>
      </div>
      {[{fn:prev,side:'left',pts:'15 18 9 12 15 6'},{fn:next,side:'right',pts:'9 18 15 12 9 6'}].map(({fn,side,pts})=>(
        <button key={side} onClick={fn} style={{ position:'absolute', top:'50%', [side]:'24px', transform:'translateY(-50%)', width:'48px', height:'48px', borderRadius:'50%', border:`1px solid ${s.accent}40`, background:`${s.accent}12`, color:s.accent, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', zIndex:10 }}
          onMouseEnter={e=>{ e.currentTarget.style.background=`${s.accent}25`; e.currentTarget.style.transform='translateY(-50%) scale(1.08)' }}
          onMouseLeave={e=>{ e.currentTarget.style.background=`${s.accent}12`; e.currentTarget.style.transform='translateY(-50%) scale(1)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points={pts}/></svg>
        </button>
      ))}
      <div style={{ position:'absolute', bottom:'32px', left:'50%', transform:'translateX(-50%)', display:'flex', gap:'10px' }}>
        {SLIDES.map((sl,i)=>(
          <button key={sl.id} onClick={()=>goTo(i)} style={{ width:i===current?'28px':'8px', height:'8px', borderRadius:'4px', background:i===current?s.accent:'rgba(255,255,255,0.25)', border:'none', cursor:'pointer', transition:'all 0.3s ease', padding:0 }}/>
        ))}
      </div>
      <div style={{ position:'absolute', bottom:'32px', right:'32px', fontFamily:'DM Mono, monospace', fontSize:'0.75rem', color:'rgba(255,255,255,0.3)', letterSpacing:'0.1em' }}>0{current+1} / 0{SLIDES.length}</div>
      <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(.85)}}`}</style>
    </div>
  )
}

// ─── Brands Section ───────────────────────────────────────────────────
function BrandsSection() {
  return (
    <section style={{ background:'var(--bg-section)', padding:'56px 0', borderBottom:'1px solid var(--border-default)' }}>
      <div className="container-watch">
        <p style={{ textAlign:'center', fontSize:'0.68rem', letterSpacing:'0.25em', textTransform:'uppercase', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginBottom:'28px' }}>
          Trusted by watch enthusiasts worldwide — featuring
        </p>
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', alignItems:'center', gap:'10px' }}>
          {BRANDS.map(b => (
            <div key={b} style={{ padding:'9px 22px', borderRadius:'8px', border:'1px solid var(--border-default)', background:'var(--bg-card)', fontFamily:'Playfair Display, serif', fontSize:'0.88rem', color:'var(--text-muted)', letterSpacing:'0.06em', transition:'all 0.2s', cursor:'default' }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-gold)'; e.currentTarget.style.color='var(--gold-primary)'; e.currentTarget.style.background='var(--gold-subtle)' }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border-default)'; e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.background='var(--bg-card)' }}>
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Stats Section ────────────────────────────────────────────────────
function StatsSection() {
  const stats=[['500+','Watch Brands','🏆'],['12K+','Happy Customers','😊'],['99%','Satisfaction Rate','⭐'],['24/7','Customer Support','💬']]
  return (
    <section style={{ background:'var(--bg-page)', padding:'80px 0' }}>
      <div className="container-watch">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:'2px', border:'1px solid var(--border-gold)', borderRadius:'16px', overflow:'hidden' }}>
          {stats.map(([v,l,ic],i)=>(
            <div key={l} style={{ padding:'40px 24px', textAlign:'center', background:'var(--bg-card)', borderRight:i<3?'1px solid var(--border-default)':'none', transition:'background 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--gold-subtle)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--bg-card)'}>
              <div style={{ fontSize:'26px', marginBottom:'10px' }}>{ic}</div>
              <div style={{ fontFamily:'Playfair Display, serif', fontSize:'2rem', fontWeight:700, color:'var(--gold-primary)', lineHeight:1 }}>{v}</div>
              <div style={{ fontSize:'0.78rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginTop:'6px' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── ✅ FIX 2: Categories Section — Real data from database ──────────
function CategoriesSection() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  const CATEGORY_ICONS = {
    default: <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  }

  useEffect(() => {
    API.get('/categories')
      .then(res => setCategories(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <section style={{ background:'var(--bg-section)', padding:'100px 0' }}>
      <div className="container-watch">
        <SectionHeading subtitle="Browse by Type" title="Shop by Category"/>

        {loading ? (
          <div style={{ textAlign:'center', padding:'40px', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div style={{ textAlign:'center', padding:'40px', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            No categories found. Add categories from admin panel.
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(155px, 1fr))', gap:'16px' }}>
            {/* ✅ All watches tab */}
            <div onClick={()=>navigate('/shop')}
              style={{ padding:'28px 16px', borderRadius:'14px', border:'1px solid var(--border-default)', background:'var(--bg-card)', textAlign:'center', cursor:'pointer', transition:'all 0.3s ease' }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-gold)'; e.currentTarget.style.background='var(--gold-subtle)'; e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='var(--shadow-gold)' }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border-default)'; e.currentTarget.style.background='var(--bg-card)'; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}>
              <div style={{ width:'54px', height:'54px', borderRadius:'12px', border:'1px solid var(--border-gold)', background:'var(--gold-subtle)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', color:'var(--gold-primary)' }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              </div>
              <div style={{ fontFamily:'DM Sans, sans-serif', fontSize:'0.86rem', fontWeight:500, color:'var(--text-primary)', marginBottom:'4px' }}>All Watches</div>
              <div style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>View all</div>
            </div>

            {/* ✅ Real categories from DB */}
            {categories.map(cat => (
              <div key={cat._id} onClick={()=>navigate(`/shop?category=${cat.name}`)}
                style={{ padding:'28px 16px', borderRadius:'14px', border:'1px solid var(--border-default)', background:'var(--bg-card)', textAlign:'center', cursor:'pointer', transition:'all 0.3s ease' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-gold)'; e.currentTarget.style.background='var(--gold-subtle)'; e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='var(--shadow-gold)' }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border-default)'; e.currentTarget.style.background='var(--bg-card)'; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}>
                <div style={{ width:'54px', height:'54px', borderRadius:'12px', border:'1px solid var(--border-gold)', background:'var(--gold-subtle)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', color:'var(--gold-primary)' }}>
                  {cat.image
                    ? <img src={cat.image} alt={cat.name} style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:'10px' }} onError={e=>e.target.style.display='none'}/>
                    : CATEGORY_ICONS.default
                  }
                </div>
                <div style={{ fontFamily:'DM Sans, sans-serif', fontSize:'0.86rem', fontWeight:500, color:'var(--text-primary)', marginBottom:'4px', textTransform:'capitalize' }}>{cat.name}</div>
                <div style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Explore</div>
              </div>
            ))}
          </div>
        )}

        <div style={{ textAlign:'center', marginTop:'44px' }}>
          <button onClick={()=>navigate('/shop')} className="btn-outline" style={{ fontSize:'0.85rem', padding:'12px 32px' }}>
            Explore All Categories
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>
    </section>
  )
}

// ─── ✅ FIX 3: Product Card — real product with image ─────────────────
function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [added,   setAdded]   = useState(false)
  const [hovered, setHovered] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    addToCart(product, 1)
    setAdded(true)
    setTimeout(()=>setAdded(false), 1800)
  }

  const categoryName = product.category?.name || product.category || ''

  return (
    <div onClick={()=>navigate(`/product/${product._id}`)}
      onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
      style={{ background:'var(--bg-card)', border:`1px solid ${hovered?'var(--border-gold)':'var(--border-default)'}`, borderRadius:'16px', overflow:'hidden', cursor:'pointer', transition:'all 0.3s ease', transform:hovered?'translateY(-6px)':'translateY(0)', boxShadow:hovered?'var(--shadow-gold)':'none', position:'relative' }}>
      <div style={{ position:'relative', height:'210px', background:hovered?'#1e1a0f':'#161612', display:'flex', alignItems:'center', justifyContent:'center', transition:'background 0.3s', overflow:'hidden' }}>
        {product.image ? (
          <img src={product.image} alt={product.name} style={{ width:'100%', height:'100%', objectFit:'cover', position:'absolute', inset:0 }} onError={e=>e.target.style.display='none'}/>
        ) : (
          <>
            <div style={{ position:'absolute', width:'170px', height:'170px', borderRadius:'50%', border:`1px solid rgba(212,175,55,${hovered?0.2:0.07})`, transition:'border-color 0.3s' }}/>
            <svg width="110" height="110" viewBox="0 0 120 120">
              <rect x="50" y="4"   width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.4"/>
              <rect x="50" y="104" width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.4"/>
              <circle cx="60" cy="60" r="48" fill="#1a1a1a" stroke="var(--gold-primary)" strokeWidth="1.5" strokeOpacity="0.5"/>
              <circle cx="60" cy="60" r="40" fill="#0f0f0f" stroke="var(--gold-primary)" strokeWidth="0.5" strokeOpacity="0.2"/>
              {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{ const a=(i*30-90)*Math.PI/180, iM=i%3===0, r1=iM?34:36, r2=iM?38:37; return <line key={i} x1={60+r1*Math.cos(a)} y1={60+r1*Math.sin(a)} x2={60+r2*Math.cos(a)} y2={60+r2*Math.sin(a)} stroke="var(--gold-primary)" strokeWidth={iM?1.5:0.8} strokeOpacity={iM?0.9:0.4} strokeLinecap="round"/> })}
              <line x1="60" y1="60" x2="60" y2="32" stroke="var(--gold-primary)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9"/>
              <line x1="60" y1="60" x2="76" y2="50" stroke="var(--gold-primary)" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7"/>
              <line x1="60" y1="64" x2="57" y2="28" stroke="#e74c3c" strokeWidth="0.8" strokeLinecap="round"/>
              <circle cx="60" cy="60" r="3" fill="var(--gold-primary)" fillOpacity="0.9"/>
            </svg>
          </>
        )}
      </div>
      <div style={{ padding:'16px' }}>
        <div style={{ fontSize:'0.68rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', marginBottom:'5px' }}>{categoryName}</div>
        <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'0.98rem', fontWeight:600, color:'var(--text-primary)', marginBottom:'8px', lineHeight:1.3 }}>{product.name}</h3>
        <div style={{ display:'flex', alignItems:'center', gap:'6px', marginBottom:'12px' }}>
          <StarRating rating={product.rating || 0}/>
          <span style={{ fontSize:'0.72rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>({product.numReviews || 0})</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <span style={{ fontFamily:'Playfair Display, serif', fontSize:'1.1rem', fontWeight:700, color:'var(--gold-primary)' }}>₹{Number(product.price).toLocaleString()}</span>
          <button onClick={handleAdd} style={{ padding:'8px 12px', borderRadius:'8px', border:added?'none':'1px solid var(--border-gold)', background:added?'var(--gold-primary)':'transparent', color:added?'#0a0a0a':'var(--gold-primary)', fontSize:'0.73rem', fontWeight:600, fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.25s ease', display:'flex', alignItems:'center', gap:'5px', whiteSpace:'nowrap' }}
            onMouseEnter={e=>{ if(!added) e.currentTarget.style.background='var(--gold-subtle)' }}
            onMouseLeave={e=>{ if(!added) e.currentTarget.style.background='transparent' }}>
            {added ? (
              <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Added</>
            ) : (
              <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>Add to Cart</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── ✅ FIX 3: Featured Section — Real products from database ─────────
function FeaturedSection() {
  const navigate = useNavigate()
  const [allProducts, setAllProducts] = useState([])
  const [categories,  setCategories]  = useState([])
  const [tab,         setTab]         = useState('All')
  const [loading,     setLoading]     = useState(true)

  useEffect(() => {
    Promise.all([
      API.get('/products'),
      API.get('/categories'),
    ]).then(([prodRes, catRes]) => {
      setAllProducts(prodRes.data)
      setCategories(catRes.data)
    }).catch(console.error)
    .finally(() => setLoading(false))
  }, [])

  const tabs = ['All', ...categories.map(c => c.name)]

  const filtered = tab === 'All'
    ? allProducts
    : allProducts.filter(p => (p.category?.name || p.category) === tab)

  return (
    <section style={{ background:'var(--bg-page)', padding:'100px 0' }}>
      <div className="container-watch">
        <SectionHeading subtitle="Hand Picked for You" title="Featured Timepieces"/>

        {/* Category tabs */}
        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', justifyContent:'center', marginBottom:'40px' }}>
          {tabs.map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{ padding:'8px 20px', borderRadius:'20px', border:`1px solid ${tab===t?'var(--gold-primary)':'var(--border-default)'}`, background:tab===t?'var(--gold-primary)':'transparent', color:tab===t?'#0a0a0a':'var(--text-secondary)', fontSize:'0.82rem', fontWeight:tab===t?600:400, fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s ease' }}>{t}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign:'center', padding:'40px', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Loading products...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign:'center', padding:'40px', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            {allProducts.length === 0 ? 'No products yet. Add products from admin panel.' : `No products in "${tab}" category.`}
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(230px, 1fr))', gap:'24px' }}>
            {filtered.slice(0, 8).map(p => <ProductCard key={p._id} product={p}/>)}
          </div>
        )}

        <div style={{ textAlign:'center', marginTop:'48px' }}>
          <button onClick={()=>navigate('/shop')} className="btn-gold" style={{ fontSize:'0.88rem', padding:'13px 36px' }}>
            View All Watches
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </div>
    </section>
  )
}

// ─── ✅ Testimonials — Real reviews from database ─────────────────────
function TestimonialsSection() {
  const navigate = useNavigate()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch all products and collect latest reviews
    API.get('/products').then(res => {
      const allReviews = []
      res.data.forEach(p => {
        if (p.reviews && p.reviews.length > 0) {
          p.reviews.slice(-2).forEach(r => {
            allReviews.push({ ...r, productName: p.name })
          })
        }
      })
      setReviews(allReviews.slice(0, 6))
    }).catch(console.error).finally(() => setLoading(false))
  }, [])

  function StarRatingSmall({ rating }) {
    return (
      <div style={{ display:'flex', gap:'2px' }}>
        {[1,2,3,4,5].map(i=>(
          <svg key={i} width="12" height="12" viewBox="0 0 24 24"
            fill={i<=Math.round(rating)?'var(--gold-primary)':'none'}
            stroke="var(--gold-primary)" strokeWidth="1.5">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        ))}
      </div>
    )
  }

  return (
    <section style={{ background:'var(--bg-section)', padding:'100px 0' }}>
      <div className="container-watch">
        <SectionHeading subtitle="What Our Customers Say" title="Customer Reviews"/>

        {loading ? (
          <div style={{ textAlign:'center', padding:'40px', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div style={{ textAlign:'center', padding:'40px' }}>
            <p style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', marginBottom:'16px' }}>No reviews yet. Purchase a watch and share your experience!</p>
            <button onClick={()=>navigate('/shop')} className="btn-outline" style={{ fontSize:'0.85rem', padding:'10px 28px' }}>Shop Now</button>
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'24px' }}>
            {reviews.map((r, i) => (
              <div key={r._id || i} style={{ padding:'28px', borderRadius:'14px', border:'1px solid var(--border-default)', background:'var(--bg-card)', transition:'border-color 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.borderColor='var(--border-gold)'}
                onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border-default)'}>
                <div style={{ fontFamily:'Playfair Display, serif', fontSize:'3rem', lineHeight:1, color:'var(--gold-primary)', opacity:0.3, marginBottom:'8px' }}>"</div>
                <p style={{ fontSize:'0.87rem', color:'var(--text-secondary)', lineHeight:1.7, fontFamily:'DM Sans, sans-serif', marginBottom:'20px' }}>{r.comment}</p>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <div>
                    <div style={{ fontSize:'0.88rem', fontWeight:500, color:'var(--text-primary)', fontFamily:'DM Sans, sans-serif', marginBottom:'4px' }}>{r.name || 'Customer'}</div>
                    <StarRatingSmall rating={r.rating}/>
                  </div>
                  <span style={{ padding:'3px 8px', borderRadius:'4px', background:'var(--gold-subtle)', border:'1px solid var(--border-gold)', fontSize:'0.65rem', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', letterSpacing:'0.08em' }}>Verified Buyer</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Home Page ────────────────────────────────────────────────────────
function Home() {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <div className="page-wrapper">
      <Navbar onLoginClick={()=>setShowLogin(true)}/>
      <HeroSlider/>
      <BrandsSection/>
      <StatsSection/>
      <CategoriesSection/>
      <FeaturedSection/>
      <TestimonialsSection/>
      <Footer/>
      {showLogin && <AuthModal onClose={()=>setShowLogin(false)}/>}
    </div>
  )
}

export default Home