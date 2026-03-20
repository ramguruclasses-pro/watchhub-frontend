import { useEffect } from 'react'

/**
 * Reusable Modal
 * Usage:
 *   <Modal title="Add Category" onClose={() => setShow(false)} maxWidth="480px">
 *     <p>Content here</p>
 *   </Modal>
 */
function Modal({ title, onClose, children, maxWidth = '480px' }) {

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 500,
          background: 'rgba(0,0,0,0.72)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          animation: 'modalFadeIn 0.2s ease',
        }}
      />

      {/* Modal box */}
      <div style={{
        position: 'fixed',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 501,
        width: `min(${maxWidth}, calc(100vw - 32px))`,
        background: 'var(--bg-card)',
        border: '1px solid var(--border-gold)',
        borderRadius: '18px',
        overflow: 'hidden',
        animation: 'modalSlideUp 0.3s ease',
        boxShadow: '0 24px 80px rgba(0,0,0,0.8)',
      }}>

        {/* Gold top strip */}
        <div style={{
          height: '3px',
          background: 'linear-gradient(90deg, transparent, var(--gold-primary), var(--gold-light), var(--gold-primary), transparent)',
        }}/>

        {/* Header */}
        <div style={{
          padding: '20px 24px 0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h3 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '1.1rem', fontWeight: 700,
            color: 'var(--text-primary)',
          }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: 'transparent', border: 'none',
              cursor: 'pointer', color: 'var(--text-muted)',
              padding: '6px', borderRadius: '6px',
              display: 'flex', alignItems: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-section)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)';   e.currentTarget.style.background = 'transparent' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '18px 24px 24px' }}>
          {children}
        </div>
      </div>

      <style>{`
        @keyframes modalFadeIn   { from { opacity: 0; }                                    to { opacity: 1; } }
        @keyframes modalSlideUp  { from { opacity: 0; transform: translate(-50%, -44%); }  to { opacity: 1; transform: translate(-50%, -50%); } }
      `}</style>
    </>
  )
}

export default Modal