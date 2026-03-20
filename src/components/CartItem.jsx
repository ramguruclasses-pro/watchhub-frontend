import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

/**
 * CartItem — single row in the cart
 *
 * Props:
 *   item: { _id, name, price, category, quantity }
 */
function CartItem({ item }) {
  const navigate = useNavigate()
  const { updateQuantity, removeFromCart } = useCart()

  const subtotal = item.price * item.quantity

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 40px',
      gap: '16px',
      padding: '18px 0',
      borderBottom: '1px solid var(--border-default)',
      alignItems: 'center',
      animation: 'cartItemIn 0.3s ease',
    }}>

      {/* ── Product info ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Thumbnail */}
        <div
          onClick={() => navigate(`/product/${item._id}`)}
          style={{
            width: '68px', height: '68px',
            borderRadius: '10px',
            background: '#161612',
            border: '1px solid var(--border-default)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', flexShrink: 0,
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-gold)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-default)'}
        >
          <svg width="44" height="44" viewBox="0 0 120 120">
            <rect x="50" y="4"   width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.5"/>
            <rect x="50" y="104" width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.5"/>
            <circle cx="60" cy="60" r="48" fill="#1a1a1a" stroke="var(--gold-primary)" strokeWidth="1.5" strokeOpacity="0.5"/>
            <circle cx="60" cy="60" r="40" fill="#0f0f0f"/>
            {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
              const a=(i*30-90)*Math.PI/180, iM=i%3===0, r1=iM?34:36, r2=iM?38:37
              return <line key={i}
                x1={60+r1*Math.cos(a)} y1={60+r1*Math.sin(a)}
                x2={60+r2*Math.cos(a)} y2={60+r2*Math.sin(a)}
                stroke="var(--gold-primary)" strokeWidth={iM?1.5:0.8}
                strokeOpacity={iM?0.9:0.4} strokeLinecap="round"/>
            })}
            <line x1="60" y1="60" x2="60" y2="32" stroke="var(--gold-primary)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9"/>
            <line x1="60" y1="60" x2="76" y2="50" stroke="var(--gold-primary)" strokeWidth="1"   strokeLinecap="round" strokeOpacity="0.7"/>
            <circle cx="60" cy="60" r="3" fill="var(--gold-primary)" fillOpacity="0.9"/>
          </svg>
        </div>

        {/* Name + category + unit price */}
        <div style={{ minWidth: 0 }}>
          <h4
            onClick={() => navigate(`/product/${item._id}`)}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '0.94rem', fontWeight: 600,
              color: 'var(--text-primary)',
              cursor: 'pointer', marginBottom: '3px',
              transition: 'color 0.2s',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--gold-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-primary)'}
          >
            {item.name}
          </h4>
          <div style={{ fontSize: '0.68rem', color: 'var(--gold-primary)', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '3px' }}>
            {item.category}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'DM Mono, monospace' }}>
            ${item.price?.toLocaleString()} each
          </div>
        </div>
      </div>

      {/* ── Quantity controls ── */}
      <div style={{
        display: 'inline-flex', alignItems: 'center',
        border: '1px solid var(--border-default)', borderRadius: '8px',
        overflow: 'hidden', width: 'fit-content',
      }}>
        <button
          onClick={() => updateQuantity(item._id, item.quantity - 1)}
          style={{
            padding: '8px 12px', background: 'var(--bg-card)',
            border: 'none', cursor: 'pointer',
            color: 'var(--gold-primary)', fontSize: '1rem', fontWeight: 700,
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--gold-subtle)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-card)'}
        >
          −
        </button>
        <span style={{
          padding: '8px 14px',
          background: 'var(--bg-section)',
          color: 'var(--text-primary)',
          fontFamily: 'DM Mono, monospace', fontSize: '0.9rem', fontWeight: 600,
          borderLeft: '1px solid var(--border-default)',
          borderRight: '1px solid var(--border-default)',
          minWidth: '42px', textAlign: 'center',
        }}>
          {item.quantity}
        </span>
        <button
          onClick={() => updateQuantity(item._id, item.quantity + 1)}
          style={{
            padding: '8px 12px', background: 'var(--bg-card)',
            border: 'none', cursor: 'pointer',
            color: 'var(--gold-primary)', fontSize: '1rem', fontWeight: 700,
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--gold-subtle)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-card)'}
        >
          +
        </button>
      </div>

      {/* ── Subtotal ── */}
      <span style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: '1rem', fontWeight: 700,
        color: 'var(--gold-primary)',
      }}>
        ${subtotal.toLocaleString()}
      </span>

      {/* ── Remove ── */}
      <button
        onClick={() => removeFromCart(item._id)}
        title="Remove item"
        style={{
          width: '32px', height: '32px', borderRadius: '8px',
          border: '1px solid transparent', background: 'transparent',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-muted)', transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background='rgba(232,93,4,0.1)'; e.currentTarget.style.borderColor='rgba(232,93,4,0.3)'; e.currentTarget.style.color='#E85D04' }}
        onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='transparent'; e.currentTarget.style.color='var(--text-muted)' }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
        </svg>
      </button>

      <style>{`@keyframes cartItemIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  )
}

export default CartItem