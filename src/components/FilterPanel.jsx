import { useState } from 'react'

const MAX_PRICE = 3000
const CATEGORIES = ['All', 'Smart', 'Analog', 'Luxury', 'Sport', 'Wall', 'Classic']

/**
 * FilterPanel — slide-in filter drawer
 *
 * Props:
 *   filters:    { category, maxPrice, minRating, onSaleOnly }
 *   setFilters: setter function
 *   onClose:    function to close the panel
 *   categories: optional array of category strings (defaults to CATEGORIES)
 *   maxPrice:   optional max price cap (defaults to 3000)
 */
function FilterPanel({
  filters,
  setFilters,
  onClose,
  categories = CATEGORIES,
  maxPrice   = MAX_PRICE,
}) {
  const [localPrice, setLocalPrice] = useState(filters.maxPrice)

  const applyPrice = () => setFilters(f => ({ ...f, maxPrice: localPrice }))

  const handleReset = () => {
    setFilters({ category: 'All', maxPrice, minRating: 0, onSaleOnly: false })
    setLocalPrice(maxPrice)
  }

  const radioStyle = { accentColor: 'var(--gold-primary)', width: '15px', height: '15px', cursor: 'pointer' }
  const labelStyle = (active) => ({
    fontSize: '0.86rem',
    color: active ? 'var(--gold-primary)' : 'var(--text-secondary)',
    fontFamily: 'DM Sans, sans-serif',
    transition: 'color 0.2s',
  })
  const sectionLabel = {
    fontSize: '0.7rem', letterSpacing: '0.18em',
    textTransform: 'uppercase', color: 'var(--gold-primary)',
    fontFamily: 'DM Sans, sans-serif', fontWeight: 600,
    marginBottom: '14px', display: 'block',
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end',
    }}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.62)' }}
      />

      {/* Drawer */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: '300px', height: '100vh',
        background: 'var(--bg-card)',
        borderLeft: '1px solid var(--border-gold)',
        overflowY: 'auto', padding: '24px 20px',
        animation: 'filterSlideIn 0.3s ease',
      }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: 'var(--text-primary)' }}>
            Filter Watches
          </h3>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px', borderRadius: '6px', transition: 'all 0.2s', display: 'flex' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-section)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* ── Category ── */}
        <div style={{ marginBottom: '26px' }}>
          <span style={sectionLabel}>Category</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {categories.map(cat => (
              <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="radio" name="fp_category" value={cat}
                  checked={filters.category === cat}
                  onChange={() => setFilters(f => ({ ...f, category: cat }))}
                  style={radioStyle}
                />
                <span style={labelStyle(filters.category === cat)}>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* ── Price Range ── */}
        <div style={{ marginBottom: '26px' }}>
          <span style={sectionLabel}>Price Range</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'DM Mono, monospace' }}>$0</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--gold-primary)', fontFamily: 'DM Mono, monospace', fontWeight: 600 }}>
              ${localPrice.toLocaleString()}
            </span>
          </div>
          <input
            type="range" min="0" max={maxPrice} step="50"
            value={localPrice}
            onChange={e => setLocalPrice(Number(e.target.value))}
            onMouseUp={applyPrice}
            onTouchEnd={applyPrice}
            style={{ width: '100%', accentColor: 'var(--gold-primary)', cursor: 'pointer' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>Min</span>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>Max ${maxPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* ── Min Rating ── */}
        <div style={{ marginBottom: '26px' }}>
          <span style={sectionLabel}>Minimum Rating</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {[
              { value: 0,   label: 'All ratings'  },
              { value: 3,   label: '3★ & above'   },
              { value: 4,   label: '4★ & above'   },
              { value: 4.5, label: '4.5★ & above' },
            ].map(({ value, label }) => (
              <label key={value} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="radio" name="fp_rating" value={value}
                  checked={filters.minRating === value}
                  onChange={() => setFilters(f => ({ ...f, minRating: value }))}
                  style={radioStyle}
                />
                <span style={labelStyle(filters.minRating === value)}>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* ── On Sale Only ── */}
        <div style={{ marginBottom: '28px' }}>
          <span style={sectionLabel}>Offers</span>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={filters.onSaleOnly}
              onChange={e => setFilters(f => ({ ...f, onSaleOnly: e.target.checked }))}
              style={radioStyle}
            />
            <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
              On Sale Only
            </span>
          </label>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border-default)', marginBottom: '20px' }}/>

        {/* ── Action buttons ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button onClick={onClose} className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
            Apply Filters
          </button>
          <button onClick={handleReset} className="btn-outline" style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}>
            Reset All
          </button>
        </div>
      </div>

      <style>{`@keyframes filterSlideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
    </div>
  )
}

export default FilterPanel