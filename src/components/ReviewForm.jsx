import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

// ─── Interactive Star Picker ──────────────────────────────────────────
function StarPicker({ rating, onChange, size = 28 }) {
  const [hover, setHover] = useState(0)
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg
          key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={(hover || rating) >= i ? 'var(--gold-primary)' : 'none'}
          stroke="var(--gold-primary)" strokeWidth="1.5"
          style={{ cursor: 'pointer', transition: 'fill 0.15s', flexShrink: 0 }}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(i)}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

/**
 * ReviewForm — reusable review submission form
 *
 * Props:
 *   onSubmit: (rating, comment) => void   called when user submits
 *   onLoginClick: () => void              called when not logged in and user clicks login
 *   loading: bool                         shows spinner on button
 *   success: bool                         shows success message
 */
function ReviewForm({ onSubmit, onLoginClick, loading = false, success = false }) {
  const { isLoggedIn } = useAuth()
  const [rating,  setRating]  = useState(5)
  const [comment, setComment] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isLoggedIn) { onLoginClick?.(); return }
    if (!comment.trim()) return
    onSubmit?.(rating, comment)
    // Reset after submit
    setComment('')
    setRating(5)
  }

  const ratingLabels = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' }

  return (
    <div>
      <h3 style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: '1.15rem', color: 'var(--text-primary)',
        marginBottom: '20px',
      }}>
        Write a Review
      </h3>

      {/* Success toast */}
      {success && (
        <div style={{
          padding: '10px 14px', borderRadius: '8px',
          background: 'rgba(212,175,55,0.1)', border: '1px solid var(--border-gold)',
          color: 'var(--gold-primary)', fontSize: '0.82rem',
          fontFamily: 'DM Sans, sans-serif', marginBottom: '16px',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Your review has been submitted — thank you!
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Star rating picker */}
        <div>
          <label style={{
            fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif',
            fontWeight: 500, display: 'block', marginBottom: '10px',
          }}>
            Your Rating
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <StarPicker rating={rating} onChange={setRating} size={26}/>
            <span style={{
              fontSize: '0.82rem', color: 'var(--gold-primary)',
              fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
            }}>
              {ratingLabels[rating]}
            </span>
          </div>
        </div>

        {/* Review textarea */}
        <div>
          <label style={{
            fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif',
            fontWeight: 500, display: 'block', marginBottom: '8px',
          }}>
            Your Review <span style={{ color: 'var(--gold-primary)' }}>*</span>
          </label>
          <textarea
            rows={5}
            placeholder="Share your experience with this watch — what did you love?"
            value={comment}
            onChange={e => setComment(e.target.value)}
            required
            style={{
              width: '100%', padding: '12px 14px',
              background: 'var(--bg-input)',
              border: `1px solid ${focused ? 'var(--border-gold)' : 'var(--border-default)'}`,
              borderRadius: '10px',
              color: 'var(--text-primary)',
              fontSize: '0.86rem', fontFamily: 'DM Sans, sans-serif',
              resize: 'vertical', outline: 'none',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              lineHeight: 1.6,
              boxShadow: focused ? '0 0 0 3px rgba(212,175,55,0.08)' : 'none',
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <div style={{
            display: 'flex', justifyContent: 'flex-end',
            marginTop: '4px', fontSize: '0.7rem',
            color: comment.length > 400 ? '#f87171' : 'var(--text-muted)',
            fontFamily: 'DM Mono, monospace',
          }}>
            {comment.length} / 500
          </div>
        </div>

        {/* Login notice */}
        {!isLoggedIn && (
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'DM Sans, sans-serif' }}>
            Please{' '}
            <span
              onClick={onLoginClick}
              style={{ color: 'var(--gold-primary)', cursor: 'pointer', textDecoration: 'underline', fontWeight: 500 }}
            >
              login
            </span>
            {' '}to submit a review.
          </p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading || comment.length > 500}
          className="btn-gold"
          style={{ opacity: loading ? 0.8 : 1 }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '15px', height: '15px', border: '2px solid rgba(0,0,0,0.2)', borderTopColor: '#0a0a0a', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }}/>
              Submitting...
            </span>
          ) : (
            <>
              Submit Review
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </>
          )}
        </button>
      </form>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}

export default ReviewForm