import { useState, useEffect, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import AuthModal from '../components/AuthModal.jsx'
import Footer from '../components/Footer.jsx'
import { useCart } from '../context/CartContext.jsx'
import API from '../services/api.js'

const SORT_OPTIONS = [
  { label:'Newest First',      value:'newest'     },
  { label:'Price: Low → High', value:'price_asc'  },
  { label:'Price: High → Low', value:'price_desc' },
  { label:'Top Rated',         value:'rating'     },
]

// ─── Star Rating ──────────────────────────────────────────────────────
function StarRating({ rating, size=13 }) {
  return (
    <div style={{ display:'flex', gap:'2px' }}>
      {[1,2,3,4,5].map(i=>(
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={i<=Math.round(rating)?'var(--gold-primary)':'none'}
          stroke="var(--gold-primary)" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────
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

  const categoryName = product.category?.name || product.category || 'Watch'

  return (
    <div
      onClick={()=>navigate(`/product/${product._id}`)}
      onMouseEnter={()=>setHovered(true)}
      onMouseLeave={()=>setHovered(false)}
      style={{
        background:'var(--bg-card)',
        border:`1px solid ${hovered?'var(--border-gold)':'var(--border-default)'}`,
        borderRadius:'16px', overflow:'hidden', cursor:'pointer',
        transition:'all 0.3s ease',
        transform:hovered?'translateY(-5px)':'translateY(0)',
        boxShadow:hovered?'var(--shadow-gold)':'none',
      }}
    >
      <div style={{
        position:'relative', height:'200px',
        background:hovered?'#1e1a0f':'#161612',
        display:'flex', alignItems:'center', justifyContent:'center',
        transition:'background 0.3s', overflow:'hidden',
      }}>
        {product.image ? (
          <img
            src={product.image} alt={product.name}
            style={{ width:'100%', height:'100%', objectFit:'cover' }}
            onError={e=>{ e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}
          />
        ) : null}

        <div style={{ display: product.image ? 'none' : 'flex', alignItems:'center', justifyContent:'center', width:'100%', height:'100%', position:'absolute', inset:0 }}>
          <svg width="105" height="105" viewBox="0 0 120 120">
            <rect x="50" y="4"   width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.4"/>
            <rect x="50" y="104" width="20" height="12" rx="3" fill="none" stroke="var(--gold-primary)" strokeWidth="0.8" strokeOpacity="0.4"/>
            <circle cx="60" cy="60" r="48" fill="#1a1a1a" stroke="var(--gold-primary)" strokeWidth="1.5" strokeOpacity="0.5"/>
            <circle cx="60" cy="60" r="40" fill="#0f0f0f" stroke="var(--gold-primary)" strokeWidth="0.5" strokeOpacity="0.2"/>
            {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{
              const a=(i*30-90)*Math.PI/180,iM=i%3===0,r1=iM?34:36,r2=iM?38:37
              return <line key={i} x1={60+r1*Math.cos(a)} y1={60+r1*Math.sin(a)} x2={60+r2*Math.cos(a)} y2={60+r2*Math.sin(a)} stroke="var(--gold-primary)" strokeWidth={iM?1.5:0.8} strokeOpacity={iM?0.9:0.4} strokeLinecap="round"/>
            })}
            <line x1="60" y1="60" x2="60" y2="32" stroke="var(--gold-primary)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9"/>
            <line x1="60" y1="60" x2="76" y2="50" stroke="var(--gold-primary)" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7"/>
            <circle cx="60" cy="60" r="3" fill="var(--gold-primary)" fillOpacity="0.9"/>
          </svg>
        </div>

        {product.countInStock <= 5 && product.countInStock > 0 && (
          <div style={{ position:'absolute', bottom:'10px', left:'10px', padding:'3px 7px', borderRadius:'4px', background:'rgba(232,93,4,0.15)', border:'1px solid rgba(232,93,4,0.4)', color:'#E85D04', fontSize:'0.63rem', fontFamily:'DM Sans, sans-serif' }}>
            Only {product.countInStock} left
          </div>
        )}
        {product.countInStock === 0 && (
          <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <span style={{ color:'#f87171', fontSize:'0.8rem', fontWeight:600, fontFamily:'DM Sans, sans-serif' }}>Out of Stock</span>
          </div>
        )}
      </div>

      <div style={{ padding:'14px' }}>
        <div style={{ fontSize:'0.66rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--gold-primary)', fontFamily:'DM Sans, sans-serif', marginBottom:'4px' }}>
          {categoryName}
        </div>
        <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'0.95rem', fontWeight:600, color:'var(--text-primary)', marginBottom:'7px', lineHeight:1.3 }}>
          {product.name}
        </h3>
        <div style={{ display:'flex', alignItems:'center', gap:'5px', marginBottom:'11px' }}>
          <StarRating rating={product.rating || 0}/>
          <span style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            ({product.numReviews || 0})
          </span>
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <span style={{ fontFamily:'Playfair Display, serif', fontSize:'1.05rem', fontWeight:700, color:'var(--gold-primary)' }}>
            ₹{Number(product.price).toLocaleString()}
          </span>
          <button
            onClick={handleAdd}
            disabled={product.countInStock === 0}
            style={{
              padding:'7px 12px', borderRadius:'7px',
              border:added?'none':'1px solid var(--border-gold)',
              background:added?'var(--gold-primary)':'transparent',
              color:added?'#0a0a0a':'var(--gold-primary)',
              fontSize:'0.71rem', fontWeight:600,
              fontFamily:'DM Sans, sans-serif', cursor: product.countInStock===0 ? 'not-allowed' : 'pointer',
              transition:'all 0.25s ease',
              display:'flex', alignItems:'center', gap:'4px',
              opacity: product.countInStock===0 ? 0.5 : 1,
            }}
            onMouseEnter={e=>{ if(!added && product.countInStock>0) e.currentTarget.style.background='var(--gold-subtle)' }}
            onMouseLeave={e=>{ if(!added) e.currentTarget.style.background='transparent' }}>
            {added ? (
              <><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Added</>
            ) : (
              <><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>Add to Cart</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Shop Page ────────────────────────────────────────────────────────
function Shop() {
  const navigate       = useNavigate()
  const [searchParams] = useSearchParams()

  const [allProducts,  setAllProducts]  = useState([])
  const [categories,   setCategories]   = useState([])
  const [loading,      setLoading]      = useState(true)

  const [search,       setSearch]       = useState('')
  const [searchInput,  setSearchInput]  = useState('')
  const [sortBy,       setSortBy]       = useState('newest')
  const [activeCategory, setActiveCategory] = useState('All')
  const [showLogin,    setShowLogin]    = useState(false)
  const [filters,      setFilters]      = useState({ minRating:0, onSaleOnly:false })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          API.get('/products'),
          API.get('/categories'),
        ])
        setAllProducts(prodRes.data)
        setCategories(catRes.data)
      } catch (e) {
        console.error("Fetch error:", e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setActiveCategory(cat.charAt(0).toUpperCase() + cat.slice(1))
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let result = [...allProducts]

    if (search.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.category?.name || '').toLowerCase().includes(search.toLowerCase())
      )
    }

    if (activeCategory !== 'All') {
      result = result.filter(p =>
        (p.category?.name || p.category || '').toLowerCase() === activeCategory.toLowerCase()
      )
    }

    if (filters.minRating > 0) {
      result = result.filter(p => (p.rating || 0) >= filters.minRating)
    }

    switch (sortBy) {
      case 'price_asc':  result.sort((a,b)=>a.price-b.price); break
      case 'price_desc': result.sort((a,b)=>b.price-a.price); break
      case 'rating':     result.sort((a,b)=>(b.rating||0)-(a.rating||0)); break
      default: break
    }

    return result
  }, [allProducts, search, activeCategory, filters, sortBy])

  const handleSearch = (e) => { e.preventDefault(); setSearch(searchInput) }

  const categoryTabs = ['All', ...categories.map(c => c.name)]

  if (loading) return (
    <div className="page-wrapper">
      <Navbar onLoginClick={()=>setShowLogin(true)}/>
      <div style={{ minHeight:'60vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg-page)', gap:'12px' }}>
        <div style={{ width:'28px', height:'28px', border:'2px solid rgba(212,175,55,0.2)', borderTopColor:'var(--gold-primary)', borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
        <span style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>Loading products...</span>
      </div>
      <Footer/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )

  return (
    <div className="page-wrapper">
      <Navbar onLoginClick={()=>setShowLogin(true)}/>

      {/* Header */}
      <div style={{ background:'var(--bg-section)', padding:'52px 0 40px', borderBottom:'1px solid var(--border-default)' }}>
        <div className="container-watch">
          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px', fontSize:'0.78rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            <span onClick={()=>navigate('/')} style={{ cursor:'pointer' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--gold-primary)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--text-muted)'}>Home</span>
            <span>/</span>
            <span style={{ color:'var(--gold-primary)' }}>Shop</span>
          </div>
          <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'clamp(1.8rem, 3vw, 2.6rem)', fontWeight:700, color:'var(--text-primary)', marginBottom:'8px' }}>
            Our Collection
          </h1>
          <p style={{ fontSize:'0.9rem', color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif' }}>
            {filteredProducts.length} watches found
            {activeCategory !== 'All' && ` in ${activeCategory}`}
            {search && ` for "${search}"`}
          </p>
        </div>
      </div>

      <div style={{ background:'var(--bg-page)', padding:'40px 0 80px' }}>
        <div className="container-watch">

          {/* ✅ Search + Sort — stack on mobile */}
          <div className="shop-search-bar" style={{ display:'flex', gap:'12px', flexWrap:'wrap', alignItems:'center', marginBottom:'28px' }}>
            <form onSubmit={handleSearch} style={{ display:'flex', flex:'1', minWidth:'220px' }}>
              <input
                type="text" placeholder="Search watches..."
                value={searchInput} onChange={e=>setSearchInput(e.target.value)}
                style={{ flex:1, padding:'11px 16px', background:'var(--bg-card)', border:'1px solid var(--border-default)', borderRight:'none', borderRadius:'8px 0 0 8px', color:'var(--text-primary)', fontSize:'0.85rem', fontFamily:'DM Sans, sans-serif', outline:'none' }}
                onFocus={e=>e.target.style.borderColor='var(--border-gold)'}
                onBlur={e=>e.target.style.borderColor='var(--border-default)'}
              />
              <button type="submit" style={{ padding:'11px 18px', background:'var(--gold-primary)', border:'none', borderRadius:'0 8px 8px 0', cursor:'pointer', color:'#0a0a0a', fontSize:'0.82rem', fontWeight:600, fontFamily:'DM Sans, sans-serif' }}>
                Search
              </button>
            </form>

            <select value={sortBy} onChange={e=>setSortBy(e.target.value)}
              style={{ padding:'11px 14px', borderRadius:'8px', border:'1px solid var(--border-default)', background:'var(--bg-card)', color:'var(--text-secondary)', fontSize:'0.85rem', fontFamily:'DM Sans, sans-serif', cursor:'pointer', outline:'none', minWidth:'160px' }}>
              {SORT_OPTIONS.map(o=><option key={o.value} value={o.value} style={{ background:'var(--bg-card)' }}>{o.label}</option>)}
            </select>
          </div>

          {/* ✅ Category Tabs — scrollable on mobile */}
          <div className="shop-category-tabs" style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'32px', overflowX:'auto', paddingBottom:'4px' }}>
            {categoryTabs.map(cat=>(
              <button key={cat} onClick={()=>setActiveCategory(cat)}
                style={{
                  padding:'8px 18px', borderRadius:'20px', whiteSpace:'nowrap',
                  border:`1px solid ${activeCategory===cat?'var(--gold-primary)':'var(--border-default)'}`,
                  background:activeCategory===cat?'var(--gold-primary)':'transparent',
                  color:activeCategory===cat?'#0a0a0a':'var(--text-secondary)',
                  fontSize:'0.82rem', fontWeight:activeCategory===cat?600:400,
                  fontFamily:'DM Sans, sans-serif', cursor:'pointer', transition:'all 0.2s',
                  flexShrink:0,
                }}
                onMouseEnter={e=>{ if(activeCategory!==cat){ e.currentTarget.style.borderColor='var(--border-gold)'; e.currentTarget.style.color='var(--gold-primary)' }}}
                onMouseLeave={e=>{ if(activeCategory!==cat){ e.currentTarget.style.borderColor='var(--border-default)'; e.currentTarget.style.color='var(--text-secondary)' }}}>
                {cat}
              </button>
            ))}
            {search && (
              <button onClick={()=>{ setSearch(''); setSearchInput('') }}
                style={{ padding:'8px 14px', borderRadius:'20px', border:'1px solid rgba(232,93,4,0.4)', background:'rgba(232,93,4,0.1)', color:'#E85D04', fontSize:'0.8rem', fontFamily:'DM Sans, sans-serif', cursor:'pointer', display:'flex', alignItems:'center', gap:'6px', flexShrink:0 }}>
                ✕ Clear: "{search}"
              </button>
            )}
          </div>

          {/* ✅ Products Grid — shop-grid class added */}
          {allProducts.length === 0 ? (
            <div style={{ textAlign:'center', padding:'80px 20px' }}>
              <div style={{ fontSize:'3rem', marginBottom:'16px' }}>📦</div>
              <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.4rem', color:'var(--text-primary)', marginBottom:'10px' }}>No products yet</h3>
              <p style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontSize:'0.9rem' }}>
                Admin panel se products add karo
              </p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="shop-grid" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(230px, 1fr))', gap:'24px' }}>
              {filteredProducts.map(p=><ProductCard key={p._id} product={p}/>)}
            </div>
          ) : (
            <div style={{ textAlign:'center', padding:'80px 20px' }}>
              <div style={{ fontSize:'3rem', marginBottom:'16px' }}>🔍</div>
              <h3 style={{ fontFamily:'Playfair Display, serif', fontSize:'1.4rem', color:'var(--text-primary)', marginBottom:'10px' }}>No watches found</h3>
              <p style={{ color:'var(--text-muted)', fontFamily:'DM Sans, sans-serif', fontSize:'0.9rem', marginBottom:'24px' }}>Try adjusting your search or filters</p>
              <button onClick={()=>{ setSearch(''); setSearchInput(''); setActiveCategory('All') }} className="btn-gold">
                Clear All Filters
              </button>
            </div>
          )}

        </div>
      </div>

      {showLogin && <AuthModal onClose={()=>setShowLogin(false)}/>}
      <Footer/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}

export default Shop