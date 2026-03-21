import { useState, useEffect } from 'react'
import adminAPI from '../services/adminApi.js'

export default function AdminMessages() {
  const [messages, setMessages] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [selected, setSelected] = useState(null)
  const [filter,   setFilter]   = useState('all') // all | unread | read

  useEffect(() => { fetchMessages() }, [])

  const fetchMessages = async () => {
    try {
      const { data } = await adminAPI.get('/contact')
      setMessages(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleRead = async (id) => {
    await adminAPI.put(`/contact/${id}/read`)
    setMessages(prev => prev.map(m => m._id === id ? { ...m, isRead: true } : m))
    if (selected?._id === id) setSelected(prev => ({ ...prev, isRead: true }))
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return
    await adminAPI.delete(`/contact/${id}`)
    setMessages(prev => prev.filter(m => m._id !== id))
    if (selected?._id === id) setSelected(null)
  }

  const filtered = messages.filter(m =>
    filter === 'all' ? true : filter === 'unread' ? !m.isRead : m.isRead
  )

  const unreadCount = messages.filter(m => !m.isRead).length

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })

  if (loading) return <div style={{ padding:'40px', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Loading messages...</div>

  return (
    <div style={{ padding:'32px', fontFamily:'DM Sans, sans-serif' }}>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'24px' }}>
        <div>
          <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.6rem', color:'var(--text-primary)', marginBottom:'4px' }}>
            User Messages
          </h1>
          <p style={{ fontSize:'0.85rem', color:'var(--text-muted)' }}>
            Total: {messages.length} &nbsp;|&nbsp;
            <span style={{ color:'var(--gold-primary)', fontWeight:600 }}>Unread: {unreadCount}</span>
          </p>
        </div>

        {/* Filter */}
        <div style={{ display:'flex', gap:'8px' }}>
          {['all','unread','read'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding:'7px 16px', borderRadius:'20px', border:'1px solid',
                borderColor: filter === f ? 'var(--gold-primary)' : 'var(--border-default)',
                background: filter === f ? 'var(--gold-primary)' : 'transparent',
                color: filter === f ? '#0a0a0a' : 'var(--text-muted)',
                fontSize:'0.8rem', fontWeight:600, cursor:'pointer', textTransform:'capitalize',
              }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: selected ? '1fr 1.4fr' : '1fr', gap:'20px' }}>

        {/* Message List */}
        <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
          {filtered.length === 0 ? (
            <div style={{ padding:'40px', textAlign:'center', color:'var(--text-muted)', background:'var(--bg-card)', borderRadius:'12px', border:'1px solid var(--border-default)' }}>
              No messages found
            </div>
          ) : filtered.map(msg => (
            <div key={msg._id}
              onClick={() => { setSelected(msg); if (!msg.isRead) handleRead(msg._id) }}
              style={{
                padding:'16px 18px', borderRadius:'12px', cursor:'pointer',
                background: selected?._id === msg._id ? 'var(--gold-subtle)' : 'var(--bg-card)',
                border: `1px solid ${selected?._id === msg._id ? 'var(--border-gold)' : 'var(--border-default)'}`,
                transition:'all 0.2s',
                borderLeft: !msg.isRead ? '3px solid var(--gold-primary)' : '1px solid var(--border-default)',
              }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'6px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                  {!msg.isRead && <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:'var(--gold-primary)', display:'inline-block', flexShrink:0 }}/>}
                  <span style={{ fontWeight: msg.isRead ? 400 : 700, color:'var(--text-primary)', fontSize:'0.9rem' }}>{msg.name}</span>
                </div>
                <span style={{ fontSize:'0.72rem', color:'var(--text-muted)' }}>{fmt(msg.createdAt)}</span>
              </div>
              <div style={{ fontSize:'0.8rem', color:'var(--gold-primary)', fontWeight:600, marginBottom:'4px' }}>{msg.subject}</div>
              <div style={{ fontSize:'0.82rem', color:'var(--text-muted)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{msg.message}</div>
            </div>
          ))}
        </div>

        {/* Message Detail */}
        {selected && (
          <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-default)', borderRadius:'16px', padding:'28px', position:'sticky', top:'20px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px' }}>
              <div>
                <h2 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.2rem', color:'var(--text-primary)', marginBottom:'4px' }}>{selected.subject}</h2>
                <span style={{ fontSize:'0.72rem', color:'var(--text-muted)' }}>{fmt(selected.createdAt)}</span>
              </div>
              <button onClick={() => setSelected(null)}
                style={{ background:'transparent', border:'none', color:'var(--text-muted)', cursor:'pointer', fontSize:'1.2rem' }}>✕</button>
            </div>

            {/* Sender Info */}
            <div style={{ display:'flex', gap:'12px', marginBottom:'20px', padding:'14px', background:'var(--bg-page)', borderRadius:'10px', border:'1px solid var(--border-default)' }}>
              <div style={{ width:'42px', height:'42px', borderRadius:'50%', background:'var(--gold-subtle)', border:'1px solid var(--border-gold)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Playfair Display, serif', fontSize:'1.1rem', color:'var(--gold-primary)', fontWeight:700, flexShrink:0 }}>
                {selected.name[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight:600, color:'var(--text-primary)', fontSize:'0.9rem' }}>{selected.name}</div>
                <a href={`mailto:${selected.email}`} style={{ fontSize:'0.82rem', color:'var(--gold-primary)', textDecoration:'none' }}>{selected.email}</a>
              </div>
            </div>

            {/* Message */}
            <div style={{ fontSize:'0.88rem', color:'var(--text-secondary)', lineHeight:1.8, marginBottom:'24px', whiteSpace:'pre-wrap' }}>
              {selected.message}
            </div>

            {/* Actions */}
            <div style={{ display:'flex', gap:'10px' }}>
              <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                style={{ flex:1, padding:'10px', borderRadius:'8px', background:'var(--gold-primary)', color:'#0a0a0a', fontWeight:600, fontSize:'0.85rem', textAlign:'center', textDecoration:'none' }}>
                ✉️ Reply
              </a>
              <button onClick={() => handleDelete(selected._id)}
                style={{ padding:'10px 16px', borderRadius:'8px', border:'1px solid #ef4444', background:'transparent', color:'#ef4444', fontWeight:600, fontSize:'0.85rem', cursor:'pointer' }}>
                🗑 Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}