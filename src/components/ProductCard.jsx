import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

// ─── Star Rating ──────────────────────────────────────────────────────
function StarRating({ rating, size = 13 }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? 'var(--gold-primary)' : 'none'}
          stroke="var(--gold-primary)" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

// ─── Mini Watch SVG ───────────────────────────────────────────────────
function MiniWatch({ size = 105 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <rect x="50" y="4"   width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.4"/>
      <rect x="50" y="104" width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.4"/>
      <circle cx="60" cy="60" r="48" fill="#1a1a1a" stroke="var(--gold-primary)" strokeWidth="1.5" strokeOpacity="0.5"/>
      <circle cx="60" cy="60" r="40" fill="#0f0f0f" stroke="var(--gold-primary)" strokeWidth="0.5" strokeOpacity="0.2"/>
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
        const a = (i*30-90)*Math.PI/180, iM = i%3===0, r1 = iM?34:36, r2 = iM?38:37
        return <line key={i}
          x1={60+r1*Math.cos(a)} y1={60+r1*Math.sin(a)}
          x2={60+r2*Math.cos(a)} y2={60+r2*Math.sin(a)}
          stroke="var(--gold-primary)" strokeWidth={iM?1.5:0.8}
          strokeOpacity={iM?0.9:0.4} strokeLinecap="round"/>
      })}
      <line x1="60" y1="60" x2="60" y2="32" stroke="var(--gold-primary)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9"/>
      <line x1="60" y1="60" x2="76" y2="50" stroke="var(--gold-primary)" strokeWidth="1"   strokeLinecap="round" strokeOpacity="0.7"/>
      <line x1="60" y1="64" x2="57" y2="28" stroke="#e74c3c"             strokeWidth="0.8" strokeLinecap="round"/>
      <circle cx="60" cy="60" r="3" fill="var(--gold-primary)" fillOpacity="0.9"/>
    </svg>
  )
}

/**
 * ProductCard — reusable card component
 *
 * Props:
 *   product: { _id, name, price, originalPrice, category, rating, reviews, offer, stock }
 *   size: 'sm' | 'md' (default 'md')
 */
function ProductCard({ product, size = 'md' }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [wished,  setWished]  = useState(false)
  const [added,   setAdded]   = useState(false)
  const [hovered, setHovered] = useState(false)

  const isSm      = size === 'sm'
  const imgHeight = isSm ? '170px' : '210px'

  const handleAdd = (e) => {
    e.stopPropagation()
    addToCart(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleWish = (e) => {
    e.stopPropagation()
    setWished(p => !p)
  }

  return (
    <div
      onClick={() => navigate(`/product/${product._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${hovered ? 'var(--border-gold)' : 'var(--border-default)'}`,
        borderRadius: '16px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? 'var(--shadow-gold)' : 'none',
        position: 'relative',
      }}
    >
      {/* ── Image area ── */}
      <div style={{
        position: 'relative',
        height: imgHeight,
        background: hovered ? '#1e1a0f' : '#161612',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background 0.3s', overflow: 'hidden',
      }}>
        {/* Decorative ring */}
        <div style={{
          position: 'absolute',
          width: isSm ? '140px' : '165px',
          height: isSm ? '140px' : '165px',
          borderRadius: '50%',
          border: `1px solid rgba(212,175,55,${hovered ? 0.2 : 0.07})`,
          transition: 'border-color 0.3s',
        }}/>

        <MiniWatch size={isSm ? 90 : 108}/>

        {/* Offer badge */}
        {product.offer > 0 && (
          <div style={{
            position: 'absolute', top: '10px', left: '10px',
            padding: '3px 7px', borderRadius: '4px',
            background: '#E85D04', color: '#fff',
            fontSize: '0.66rem', fontWeight: 700,
            fontFamily: 'DM Sans, sans-serif',
          }}>
            -{product.offer}%
          </div>
        )}

        {/* Low stock badge */}
        {product.stock <= 5 && (
          <div style={{
            position: 'absolute', bottom: '10px', left: '10px',
            padding: '3px 7px', borderRadius: '4px',
            background: 'rgba(232,93,4,0.15)',
            border: '1px solid rgba(232,93,4,0.4)',
            color: '#E85D04', fontSize: '0.62rem',
            fontFamily: 'DM Sans, sans-serif',
          }}>
            Only {product.stock} left
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWish}
          style={{
            position: 'absolute', top: '10px', right: '10px',
            width: '32px', height: '32px', borderRadius: '50%',
            border: `1px solid ${wished ? 'var(--border-gold)' : 'rgba(255,255,255,0.1)'}`,
            background: wished ? 'var(--gold-subtle)' : 'rgba(0,0,0,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-gold)'}
          onMouseLeave={e => { if (!wished) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24"
            fill={wished ? 'var(--gold-primary)' : 'none'}
            stroke="var(--gold-primary)" strokeWidth="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
          </svg>
        </button>
      </div>

      {/* ── Card body ── */}
      <div style={{ padding: isSm ? '12px' : '15px' }}>

        {/* Category */}
        <div style={{
          fontSize: '0.64rem', letterSpacing: '0.15em',
          textTransform: 'uppercase', color: 'var(--gold-primary)',
          fontFamily: 'DM Sans, sans-serif', marginBottom: '4px',
        }}>
          {product.category}
        </div>

        {/* Name */}
        <h3 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: isSm ? '0.88rem' : '0.96rem',
          fontWeight: 600, color: 'var(--text-primary)',
          marginBottom: '7px', lineHeight: 1.3,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {product.name}
        </h3>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '11px' }}>
          <StarRating rating={product.rating} size={isSm ? 11 : 13}/>
          <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
            ({product.reviews})
          </span>
        </div>

        {/* Price + Add to Cart */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <div style={{ minWidth: 0 }}>
            <span style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: isSm ? '0.95rem' : '1.05rem',
              fontWeight: 700, color: 'var(--gold-primary)',
            }}>
              ${product.price?.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span style={{
                fontSize: '0.72rem', color: 'var(--text-muted)',
                textDecoration: 'line-through', marginLeft: '5px',
                fontFamily: 'DM Sans, sans-serif',
              }}>
                ${product.originalPrice?.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            style={{
              padding: '7px 11px', borderRadius: '7px', flexShrink: 0,
              border: added ? 'none' : '1px solid var(--border-gold)',
              background: added ? 'var(--gold-primary)' : 'transparent',
              color: added ? '#0a0a0a' : 'var(--gold-primary)',
              fontSize: '0.7rem', fontWeight: 600,
              fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer', transition: 'all 0.25s ease',
              display: 'flex', alignItems: 'center', gap: '4px',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { if (!added) e.currentTarget.style.background = 'var(--gold-subtle)' }}
            onMouseLeave={e => { if (!added) e.currentTarget.style.background = 'transparent' }}
          >
            {added ? (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Added
              </>
            ) : (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard