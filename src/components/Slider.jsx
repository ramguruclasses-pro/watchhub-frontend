import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

// ─── Default slides (can be overridden via props) ─────────────────────
const DEFAULT_SLIDES = [
  { id:1, badge:'New Collection 2025', title:'Precision\nCrafted for\nEternity',   subtitle:'Discover timepieces that transcend generations. Swiss movement, flawless design.', cta:'Shop Now',           ctaLink:'/shop',               accent:'#D4AF37', bg:'#0f0c07', watchColor:'#D4AF37' },
  { id:2, badge:'Luxury Series',       title:'Time is\nYour Most\nPrecious Asset', subtitle:"Handcrafted luxury watches from the world's finest ateliers.",                     cta:'Explore Collection', ctaLink:'/shop?category=luxury', accent:'#C0C0C0', bg:'#080a0f', watchColor:'#C0C0C0' },
  { id:3, badge:'Sport Edition',       title:'Built for\nThose Who\nNever Stop',   subtitle:'Rugged, precise, and stylish. Engineered for every adventure.',                    cta:'View Sport Watches', ctaLink:'/shop?category=sport',  accent:'#E85D04', bg:'#0f0800', watchColor:'#E85D04' },
]

// ─── SVG Watch Face ───────────────────────────────────────────────────
function WatchFace({ color = '#D4AF37', size = 320 }) {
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
        return <line key={i}
          x1={160+r1*Math.cos(a)} y1={160+r1*Math.sin(a)}
          x2={160+r2*Math.cos(a)} y2={160+r2*Math.sin(a)}
          stroke={color} strokeWidth={iM?2.5:1}
          strokeOpacity={iM?0.9:0.4} strokeLinecap="round"/>
      })}
      <circle cx="160" cy="160" r="40" fill="none" stroke={color} strokeWidth="0.5" strokeOpacity="0.2"/>
      <line x1="160" y1="160" x2="160" y2="92"  stroke={color}   strokeWidth="3"   strokeLinecap="round" strokeOpacity="0.95"/>
      <line x1="160" y1="160" x2="204" y2="130" stroke={color}   strokeWidth="2"   strokeLinecap="round" strokeOpacity="0.8"/>
      <line x1="160" y1="175" x2="155" y2="76"  stroke="#e74c3c" strokeWidth="1"   strokeLinecap="round" strokeOpacity="0.9"/>
      <circle cx="160" cy="160" r="5"   fill={color}    fillOpacity="0.9"/>
      <circle cx="160" cy="160" r="2.5" fill="#0f0f0f"/>
      <text x="160" y="196" textAnchor="middle"
        fontFamily="'Playfair Display', serif"
        fontSize="10" fill={color} fillOpacity="0.7" letterSpacing="3">
        WATCHHUB
      </text>
      <rect x="284" y="152" width="18" height="16" rx="4" fill="#1a1a1a" stroke={color} strokeWidth="1" strokeOpacity="0.4"/>
    </svg>
  )
}

/**
 * Slider — reusable hero slider
 *
 * Props:
 *   slides: array of slide objects (optional, uses DEFAULT_SLIDES if not provided)
 *   autoInterval: ms between auto-advance (default 5000)
 *   height: CSS min-height (default '92vh')
 */
function Slider({ slides = DEFAULT_SLIDES, autoInterval = 5000, height = '92vh' }) {
  const navigate  = useNavigate()
  const [current,   setCurrent]   = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = useCallback((index) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => { setCurrent(index); setAnimating(false) }, 300)
  }, [animating])

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo, slides.length])
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo, slides.length])

  useEffect(() => {
    const t = setInterval(next, autoInterval)
    return () => clearInterval(t)
  }, [next, autoInterval])

  const s = slides[current]

  return (
    <div style={{
      position: 'relative', width: '100%', minHeight: height,
      background: s.bg, overflow: 'hidden',
      transition: 'background 0.8s ease',
      display: 'flex', alignItems: 'center',
    }}>
      {/* BG rings */}
      {[700, 550].map((sz, i) => (
        <div key={sz} style={{
          position: 'absolute', right: '-10%', top: '50%',
          transform: 'translateY(-50%)',
          width: `${sz}px`, height: `${sz}px`, borderRadius: '50%',
          border: `1px solid ${s.accent}${i === 0 ? '18' : '25'}`,
          pointerEvents: 'none', transition: 'border-color 0.8s',
        }}/>
      ))}

      {/* Content grid */}
      <div className="container-watch" style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '4rem', alignItems: 'center', padding: '5rem 2rem',
      }}>

        {/* Left: text */}
        <div style={{
          opacity: animating ? 0 : 1,
          transform: animating ? 'translateX(-20px)' : 'translateX(0)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 14px', borderRadius: '20px',
            border: `1px solid ${s.accent}50`,
            background: `${s.accent}12`, marginBottom: '24px',
          }}>
            <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:s.accent, animation:'sliderPulse 2s infinite' }}/>
            <span style={{ fontSize:'0.72rem', letterSpacing:'0.18em', textTransform:'uppercase', color:s.accent, fontFamily:'DM Sans, sans-serif', fontWeight:500 }}>
              {s.badge}
            </span>
          </div>

          {/* Heading */}
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 700, lineHeight: 1.1,
            color: '#f5f5f5', marginBottom: '24px',
          }}>
            {s.title.split('\n').map((line, i) => (
              <span key={i} style={{ display: 'block' }}>
                {i === 1 ? <span style={{ color: s.accent }}>{line}</span> : line}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '1rem', color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7, maxWidth: '420px', marginBottom: '36px',
            fontFamily: 'DM Sans, sans-serif',
          }}>
            {s.subtitle}
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate(s.ctaLink)}
              style={{
                padding: '14px 32px', borderRadius: '8px',
                border: 'none', background: s.accent, color: '#0a0a0a',
                fontSize: '0.9rem', fontWeight: 600,
                fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.04em',
                cursor: 'pointer', transition: 'all 0.25s ease',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow=`0 8px 24px ${s.accent}40` }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}
            >
              {s.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>

            <button
              onClick={() => navigate('/shop')}
              style={{
                padding: '14px 32px', borderRadius: '8px',
                border: `1px solid ${s.accent}40`, background: 'transparent',
                color: s.accent, fontSize: '0.9rem', fontWeight: 500,
                fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background=`${s.accent}15`; e.currentTarget.style.transform='translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='translateY(0)' }}
            >
              View All
            </button>
          </div>

          {/* Stats */}
          <div style={{ display:'flex', gap:'32px', marginTop:'48px', paddingTop:'32px', borderTop:'1px solid rgba(255,255,255,0.08)' }}>
            {[['500+','Watch Brands'],['12K+','Happy Customers'],['99%','Satisfaction Rate']].map(([v,l]) => (
              <div key={l}>
                <div style={{ fontFamily:'Playfair Display, serif', fontSize:'1.6rem', fontWeight:700, color:s.accent, lineHeight:1 }}>{v}</div>
                <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.4)', marginTop:'4px', fontFamily:'DM Sans, sans-serif', letterSpacing:'0.08em', textTransform:'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: watch face */}
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          opacity: animating ? 0 : 1,
          transform: animating ? 'scale(0.92) rotate(5deg)' : 'scale(1) rotate(0deg)',
          transition: 'opacity 0.4s ease, transform 0.5s ease',
        }}>
          <div style={{ position: 'relative', padding: '20px' }}>
            <div style={{
              position: 'absolute', inset: '20px', borderRadius: '50%',
              background: `radial-gradient(circle, ${s.accent}20 0%, transparent 70%)`,
              filter: 'blur(20px)', transition: 'background 0.8s',
            }}/>
            <WatchFace color={s.watchColor} size={340}/>
          </div>
        </div>
      </div>

      {/* Prev / Next arrows */}
      {[
        { fn: prev, side: 'left',  pts: '15 18 9 12 15 6' },
        { fn: next, side: 'right', pts: '9 18 15 12 9 6'  },
      ].map(({ fn, side, pts }) => (
        <button key={side} onClick={fn} style={{
          position: 'absolute', top: '50%', [side]: '24px',
          transform: 'translateY(-50%)',
          width: '48px', height: '48px', borderRadius: '50%',
          border: `1px solid ${s.accent}40`,
          background: `${s.accent}12`, color: s.accent,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', zIndex: 10,
        }}
          onMouseEnter={e => { e.currentTarget.style.background=`${s.accent}25`; e.currentTarget.style.transform='translateY(-50%) scale(1.08)' }}
          onMouseLeave={e => { e.currentTarget.style.background=`${s.accent}12`; e.currentTarget.style.transform='translateY(-50%) scale(1)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={pts}/>
          </svg>
        </button>
      ))}

      {/* Dot indicators */}
      <div style={{ position:'absolute', bottom:'32px', left:'50%', transform:'translateX(-50%)', display:'flex', gap:'10px' }}>
        {slides.map((sl, i) => (
          <button key={sl.id} onClick={() => goTo(i)} style={{
            width: i === current ? '28px' : '8px', height: '8px',
            borderRadius: '4px',
            background: i === current ? s.accent : 'rgba(255,255,255,0.25)',
            border: 'none', cursor: 'pointer',
            transition: 'all 0.3s ease', padding: 0,
          }}/>
        ))}
      </div>

      {/* Slide counter */}
      <div style={{ position:'absolute', bottom:'32px', right:'32px', fontFamily:'DM Mono, monospace', fontSize:'0.75rem', color:'rgba(255,255,255,0.3)', letterSpacing:'0.1em' }}>
        0{current + 1} / 0{slides.length}
      </div>

      <style>{`@keyframes sliderPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(.85)}}`}</style>
    </div>
  )
}

export default Slider