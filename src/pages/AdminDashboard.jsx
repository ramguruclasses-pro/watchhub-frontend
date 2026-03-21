import { useEffect, useState, useRef } from "react";
import API from "../services/adminApi";

// ─── Helpers ──────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    "Delivered":     "bg-green-500/10 text-green-400 border-green-500/20",
    "Shipped":       "bg-amber-500/10 text-amber-400 border-amber-500/20",
    "Processing":    "bg-blue-500/10 text-blue-400 border-blue-500/20",
    "Not processed": "bg-white/5 text-gray-500 border-white/10",
    "Cancelled":     "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${map[status] || map["Not processed"]}`}>
      {status || "Not processed"}
    </span>
  );
}

function Th({ children }) {
  return <th className="px-4 py-3 text-left text-xs font-semibold text-amber-400 uppercase tracking-wider whitespace-nowrap" style={{borderBottom:"1px solid rgba(255,255,255,0.07)"}}>{children}</th>;
}
function Td({ children, mono = false }) {
  return <td className={`px-4 py-3 text-sm ${mono ? "font-mono" : ""} text-gray-400`} style={{borderBottom:"1px solid rgba(255,255,255,0.04)"}}>{children}</td>;
}

function StatCard({ label, value, icon, color, delay, onClick }) {
  return (
    <div onClick={onClick} className="rounded-2xl p-5"
      style={{background:`linear-gradient(135deg,${color}10,${color}05)`,border:`1px solid ${color}25`,animation:`fadeUp .4s ease ${delay}s both`,cursor:onClick?'pointer':'default',transition:'all 0.2s ease'}}
      onMouseEnter={e=>{if(onClick){e.currentTarget.style.border=`1px solid ${color}60`;e.currentTarget.style.transform='translateY(-2px)'}}}
      onMouseLeave={e=>{if(onClick){e.currentTarget.style.border=`1px solid ${color}25`;e.currentTarget.style.transform='translateY(0)'}}}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4" style={{background:`${color}15`,border:`1px solid ${color}25`}}>{icon}</div>
      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl lg:text-3xl font-bold" style={{color}}>{value}</p>
      {onClick && <p className="text-xs mt-2" style={{color:`${color}90`}}>Click to view all →</p>}
    </div>
  );
}

// ─── Users Modal ──────────────────────────────────────────────────────
function UsersModal({ onClose, onUserDeleted }) {
  const [users,    setUsers]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    API.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id, name) => {
    if (!confirm(`"${name}" aur uske saare orders permanently delete karne hain?\n\nYeh action undo nahi ho sakta!`)) return;
    setDeleting(id);
    try {
      const res = await API.delete(`/admin/users/${id}`);
      setUsers(prev => prev.filter(u => u._id !== id));
      onUserDeleted();
      alert(`✅ "${name}" aur uske ${res.data.deletedOrdersCount || 0} orders delete ho gaye!`);
    } catch (err) {
      alert("Failed: " + (err.response?.data?.message || err.message));
    } finally {
      setDeleting(null);
    }
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const admins  = filtered.filter(u => u.isAdmin).length;
  const regular = filtered.filter(u => !u.isAdmin).length;

  return (
    <div onClick={onClose} style={{position:'fixed',inset:0,zIndex:1000,background:'rgba(0,0,0,0.75)',display:'flex',alignItems:'center',justifyContent:'center',padding:'1rem',backdropFilter:'blur(4px)'}}>
      <div onClick={e => e.stopPropagation()} style={{background:'#0f1117',border:'1px solid rgba(212,160,23,0.2)',borderRadius:'20px',width:'100%',maxWidth:'820px',maxHeight:'88vh',display:'flex',flexDirection:'column',overflow:'hidden',animation:'fadeUp 0.3s ease'}}>

        {/* Header */}
        <div style={{padding:'20px 24px',borderBottom:'1px solid rgba(255,255,255,0.07)',display:'flex',alignItems:'center',justifyContent:'space-between',gap:'12px',flexWrap:'wrap'}}>
          <div>
            <h2 style={{fontSize:'1.2rem',fontWeight:700,color:'#fff',marginBottom:'4px',fontFamily:'Playfair Display, serif'}}>All Users</h2>
            <div style={{display:'flex',gap:'12px'}}>
              <span style={{fontSize:'0.72rem',color:'#6b7280'}}>{users.length} total</span>
              <span style={{fontSize:'0.72rem',color:'#d4a017'}}>⚙ {admins} admin{admins!==1?'s':''}</span>
              <span style={{fontSize:'0.72rem',color:'#60a5fa'}}>👤 {regular} user{regular!==1?'s':''}</span>
            </div>
          </div>
          <div style={{display:'flex',gap:'10px',alignItems:'center'}}>
            <input type="text" placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)}
              style={{padding:'8px 14px',borderRadius:'8px',border:'1px solid rgba(255,255,255,0.08)',background:'rgba(255,255,255,0.04)',color:'#e8e8e8',fontSize:'0.82rem',outline:'none',width:'220px'}}
              onFocus={e => e.target.style.borderColor='rgba(212,160,23,0.4)'}
              onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'}/>
            <button onClick={onClose}
              style={{width:'34px',height:'34px',borderRadius:'8px',border:'1px solid rgba(255,255,255,0.1)',background:'rgba(255,255,255,0.05)',color:'#9ca3af',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',transition:'all 0.2s'}}
              onMouseEnter={e=>{e.currentTarget.style.background='rgba(248,113,113,0.15)';e.currentTarget.style.color='#f87171'}}
              onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.color='#9ca3af'}}>✕</button>
          </div>
        </div>

        {/* Body */}
        <div style={{overflowY:'auto',flex:1}}>
          {loading ? (
            <div style={{display:'flex',alignItems:'center',justifyContent:'center',padding:'60px',gap:'12px'}}>
              <div style={{width:'24px',height:'24px',border:'2px solid rgba(212,160,23,0.2)',borderTopColor:'#d4a017',borderRadius:'50%',animation:'spin 0.8s linear infinite'}}/>
              <span style={{color:'#6b7280',fontSize:'0.875rem'}}>Loading users...</span>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{textAlign:'center',padding:'60px 20px'}}>
              <div style={{fontSize:'2.5rem',marginBottom:'12px'}}>👤</div>
              <p style={{color:'#6b7280'}}>No users found</p>
              {search && <button onClick={()=>setSearch('')} style={{marginTop:'12px',color:'#d4a017',background:'none',border:'none',cursor:'pointer',fontSize:'0.82rem'}}>Clear search</button>}
            </div>
          ) : (
            <table style={{width:'100%',borderCollapse:'collapse'}}>
              <thead style={{background:'rgba(255,255,255,0.02)',position:'sticky',top:0,zIndex:1}}>
                <tr>
                  {['#','User','Email','Role','Joined','Action'].map(h=>(
                    <th key={h} style={{padding:'10px 16px',textAlign:'left',fontSize:'0.68rem',fontWeight:600,color:'#d4a017',textTransform:'uppercase',letterSpacing:'0.1em',borderBottom:'1px solid rgba(255,255,255,0.07)',whiteSpace:'nowrap'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => (
                  <tr key={user._id}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(212,160,23,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background='transparent'}
                    style={{borderBottom:'1px solid rgba(255,255,255,0.04)',transition:'background 0.15s'}}>

                    <td style={{padding:'12px 16px',fontSize:'0.75rem',color:'#4b5563',fontWeight:600}}>{i+1}</td>

                    <td style={{padding:'12px 16px'}}>
                      <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                        <div style={{width:'34px',height:'34px',borderRadius:'50%',background:user.isAdmin?'rgba(212,160,23,0.15)':'rgba(96,165,250,0.15)',border:`1px solid ${user.isAdmin?'rgba(212,160,23,0.25)':'rgba(96,165,250,0.25)'}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.8rem',fontWeight:700,color:user.isAdmin?'#d4a017':'#60a5fa',flexShrink:0}}>
                          {user.name?.charAt(0).toUpperCase()||'?'}
                        </div>
                        <div>
                          <div style={{fontSize:'0.875rem',color:'#e5e7eb',fontWeight:500}}>{user.name}</div>
                          <div style={{fontSize:'0.7rem',color:'#4b5563',marginTop:'1px'}}>ID: {user._id.slice(-6)}</div>
                        </div>
                      </div>
                    </td>

                    <td style={{padding:'12px 16px',fontSize:'0.82rem',color:'#9ca3af'}}>{user.email}</td>

                    <td style={{padding:'12px 16px'}}>
                      <span style={{fontSize:'0.7rem',fontWeight:600,padding:'3px 10px',borderRadius:'20px',background:user.isAdmin?'rgba(212,160,23,0.12)':'rgba(96,165,250,0.1)',color:user.isAdmin?'#d4a017':'#60a5fa',border:`1px solid ${user.isAdmin?'rgba(212,160,23,0.25)':'rgba(96,165,250,0.2)'}`}}>
                        {user.isAdmin ? '⚙ Admin' : '👤 User'}
                      </span>
                    </td>

                    <td style={{padding:'12px 16px',fontSize:'0.78rem',color:'#6b7280',whiteSpace:'nowrap'}}>
                      {new Date(user.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
                    </td>

                    <td style={{padding:'12px 16px'}}>
                      {user.isAdmin ? (
                        <span style={{fontSize:'0.72rem',color:'#4b5563',display:'flex',alignItems:'center',gap:'4px'}}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                          Protected
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDelete(user._id, user.name)}
                          disabled={deleting === user._id}
                          style={{padding:'6px 14px',borderRadius:'7px',border:'1px solid rgba(248,113,113,0.25)',background:deleting===user._id?'rgba(248,113,113,0.2)':'rgba(248,113,113,0.08)',color:'#f87171',fontSize:'0.75rem',fontWeight:600,cursor:deleting===user._id?'not-allowed':'pointer',display:'flex',alignItems:'center',gap:'5px',transition:'all 0.2s',opacity:deleting===user._id?0.7:1}}
                          onMouseEnter={e=>{if(deleting!==user._id){e.currentTarget.style.background='rgba(248,113,113,0.2)';e.currentTarget.style.borderColor='rgba(248,113,113,0.5)'}}}
                          onMouseLeave={e=>{if(deleting!==user._id){e.currentTarget.style.background='rgba(248,113,113,0.08)';e.currentTarget.style.borderColor='rgba(248,113,113,0.25)'}}}>
                          {deleting === user._id ? (
                            <><div style={{width:'10px',height:'10px',border:'1.5px solid rgba(248,113,113,0.3)',borderTopColor:'#f87171',borderRadius:'50%',animation:'spin 0.6s linear infinite'}}/>Deleting...</>
                          ) : (
                            <><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>Remove</>
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer */}
        <div style={{padding:'12px 24px',borderTop:'1px solid rgba(255,255,255,0.06)',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:'0.75rem',color:'#4b5563'}}>
            Showing <span style={{color:'#d4a017',fontWeight:600}}>{filtered.length}</span> of <span style={{color:'#d4a017',fontWeight:600}}>{users.length}</span> users
          </span>
          <button onClick={onClose}
            style={{padding:'8px 20px',borderRadius:'8px',border:'1px solid rgba(255,255,255,0.1)',background:'transparent',color:'#9ca3af',fontSize:'0.82rem',cursor:'pointer',transition:'all 0.2s'}}
            onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,0.05)';e.currentTarget.style.color='#e5e7eb'}}
            onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#9ca3af'}}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────
export default function AdminDashboard() {
  const [data,         setData]         = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [sliderImages, setSliderImages] = useState([]);
  const [uploading,    setUploading]    = useState(false);
  const [showUsers,    setShowUsers]    = useState(false);
  const fileRef = useRef();

  const fetchData = async () => {
    try {
      const res = await API.get("/admin/summary");
      setData(res.data);
      const saved = JSON.parse(localStorage.getItem("sliderImages") || "[]");
      setSliderImages(saved);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  // ✅ User delete hone ke baad stats refresh
  const handleUserDeleted = () => { fetchData(); };

  const handleSliderUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await API.post("/upload", formData, { headers: { "Content-Type": "multipart/form-data" } });
      const newImages = [...sliderImages, res.data.imageUrl];
      setSliderImages(newImages);
      localStorage.setItem("sliderImages", JSON.stringify(newImages));
    } catch (err) {
      alert("Upload failed: " + (err.response?.data?.message || err.message));
    } finally {
      setUploading(false);
      fileRef.current.value = "";
    }
  };

  const removeSliderImage = (url) => {
    const updated = sliderImages.filter(img => img !== url);
    setSliderImages(updated);
    localStorage.setItem("sliderImages", JSON.stringify(updated));
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center gap-3" style={{background:"#0a0c12"}}>
      <div className="w-7 h-7 rounded-full border-2 border-white/10 border-t-amber-400 animate-spin"/>
      <span className="text-sm text-gray-500">Loading dashboard...</span>
    </div>
  );

  const CARDS = [
    { label:"Total Users",    value:data?.totalUsers,    icon:"👤", color:"#60a5fa", delay:0.05, onClick:()=>setShowUsers(true) },
    { label:"Total Orders",   value:data?.totalOrders,   icon:"📦", color:"#d4a017", delay:0.10 },
    { label:"Total Products", value:data?.totalProducts, icon:"🛍️", color:"#4ade80", delay:0.15 },
    { label:"Total Revenue",  value:`₹${Number(data?.totalRevenue||0).toLocaleString()}`, icon:"💰", color:"#f87171", delay:0.20 },
  ];

  return (
    <div className="p-6 lg:p-8 min-h-screen" style={{background:"#0a0c12"}}>
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
      `}</style>

      {/* ✅ Users Modal */}
      {showUsers && (
        <UsersModal
          onClose={() => setShowUsers(false)}
          onUserDeleted={handleUserDeleted}
        />
      )}

      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-1">Overview</p>
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Admin Dashboard</h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {CARDS.map(c => <StatCard key={c.label} {...c}/>)}
      </div>

      {/* Slider Image Manager */}
      <div className="rounded-2xl p-6 mb-8" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h2 className="text-base font-bold text-white">Home Page Slider Images</h2>
            <p className="text-xs text-gray-600 mt-0.5">Upload images for homepage hero slider (Recommended: 1920×700px)</p>
          </div>
          <button onClick={() => fileRef.current.click()} disabled={uploading}
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200"
            style={{background:"rgba(212,160,23,0.1)",border:"1px solid rgba(212,160,23,0.25)",color:"#d4a017",opacity:uploading?0.6:1}}
            onMouseEnter={e => !uploading && (e.currentTarget.style.background="rgba(212,160,23,0.18)")}
            onMouseLeave={e => (e.currentTarget.style.background="rgba(212,160,23,0.1)")}>
            {uploading
              ? <><div className="w-4 h-4 rounded-full border-2 border-amber-400/20 border-t-amber-400 animate-spin"/>Uploading...</>
              : <><span className="text-lg leading-none">＋</span>Upload Image</>
            }
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleSliderUpload}/>
        </div>

        {sliderImages.length === 0 ? (
          <div onClick={() => fileRef.current.click()} className="flex flex-col items-center justify-center py-12 rounded-xl cursor-pointer transition-all duration-200 group"
            style={{border:"2px dashed rgba(212,160,23,0.15)",background:"rgba(212,160,23,0.02)"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(212,160,23,0.35)";e.currentTarget.style.background="rgba(212,160,23,0.05)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(212,160,23,0.15)";e.currentTarget.style.background="rgba(212,160,23,0.02)"}}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200" style={{background:"rgba(212,160,23,0.1)",border:"1px solid rgba(212,160,23,0.2)"}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            </div>
            <p className="text-sm font-medium text-gray-500">Click to upload slider image</p>
            <p className="text-xs text-gray-700 mt-1">JPG, PNG, WEBP • Max 5MB</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {sliderImages.map((img, i) => (
              <div key={i} className="relative group rounded-xl overflow-hidden" style={{aspectRatio:"16/9",border:"1px solid rgba(255,255,255,0.06)"}}>
                <img src={img} alt={`Slider ${i+1}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"/>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{background:"linear-gradient(135deg,rgba(212,160,23,0.35) 0%,rgba(0,0,0,0.6) 100%)"}}/>
                <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold" style={{background:"rgba(0,0,0,0.65)",color:"#d4a017",border:"1px solid rgba(212,160,23,0.3)",backdropFilter:"blur(4px)"}}>
                  <span style={{fontSize:"9px",opacity:0.7}}>SLIDE</span><span>#{i+1}</span>
                </div>
                {i === 0 && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold" style={{background:"rgba(74,222,128,0.15)",color:"#4ade80",border:"1px solid rgba(74,222,128,0.3)",backdropFilter:"blur(4px)"}}>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>Active
                  </div>
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <p className="text-xs font-semibold text-white/80 px-3 truncate w-full text-center" style={{textShadow:"0 1px 4px rgba(0,0,0,0.8)"}}>Slide {i+1} of {sliderImages.length}</p>
                  <button onClick={() => removeSliderImage(img)} className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-150"
                    style={{background:"rgba(248,113,113,0.2)",border:"1px solid rgba(248,113,113,0.4)",color:"#f87171",backdropFilter:"blur(4px)"}}
                    onMouseEnter={e=>{e.currentTarget.style.background="rgba(248,113,113,0.4)";e.currentTarget.style.color="#fff"}}
                    onMouseLeave={e=>{e.currentTarget.style.background="rgba(248,113,113,0.2)";e.currentTarget.style.color="#f87171"}}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
                    Remove
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{background:"linear-gradient(90deg,transparent,#d4a017,transparent)"}}/>
              </div>
            ))}
            <div onClick={() => fileRef.current.click()} className="flex flex-col items-center justify-center rounded-xl cursor-pointer transition-all duration-200 group"
              style={{aspectRatio:"16/9",border:"2px dashed rgba(212,160,23,0.2)",background:"rgba(212,160,23,0.02)"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(212,160,23,0.45)";e.currentTarget.style.background="rgba(212,160,23,0.06)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(212,160,23,0.2)";e.currentTarget.style.background="rgba(212,160,23,0.02)"}}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-200" style={{background:"rgba(212,160,23,0.1)",border:"1px solid rgba(212,160,23,0.25)"}}>
                <span className="text-amber-400 text-lg leading-none">＋</span>
              </div>
              <p className="text-xs text-gray-600 group-hover:text-amber-400 transition-colors duration-150">Add More</p>
            </div>
          </div>
        )}

        {sliderImages.length > 0 && (
          <div className="flex items-center justify-between mt-4 pt-4" style={{borderTop:"1px solid rgba(255,255,255,0.05)"}}>
            <p className="text-xs text-gray-700">
              <span className="text-amber-400 font-semibold">{sliderImages.length}</span> image{sliderImages.length!==1?"s":""} uploaded · Auto-rotates every 5 seconds
            </p>
            <button onClick={() => { setSliderImages([]); localStorage.setItem("sliderImages","[]"); }} className="text-xs text-red-500/60 hover:text-red-400 transition-colors duration-150">
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="rounded-2xl overflow-hidden" style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)"}}>
        <div className="flex items-center justify-between px-6 py-4" style={{borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <div>
            <h2 className="text-base font-bold text-white">Recent Orders</h2>
            <p className="text-xs text-gray-600 mt-0.5">Latest {data?.recentOrders?.length||0} transactions</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead style={{background:"rgba(255,255,255,0.02)"}}>
              <tr>{["Customer","Email","Items","Amount","Status"].map(h=><Th key={h}>{h}</Th>)}</tr>
            </thead>
            <tbody>
              {!data?.recentOrders?.length ? (
                <tr><td colSpan={5} className="px-4 py-12 text-center text-sm text-gray-700">No orders found</td></tr>
              ) : (
                data.recentOrders.map(order => (
                  <tr key={order._id}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(212,160,23,0.03)"}
                    onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                    <Td>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-gray-400 flex-shrink-0" style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)"}}>
                          {order.user?.name?.charAt(0).toUpperCase()||"?"}
                        </div>
                        <span className="text-gray-200 font-medium">{order.user?.name||"—"}</span>
                      </div>
                    </Td>
                    <Td>{order.user?.email||"—"}</Td>
                    <Td>{order.orderItems?.length||0} item(s)</Td>
                    <Td mono><span className="text-amber-400 font-bold">₹{Number(order.totalPrice).toLocaleString()}</span></Td>
                    <Td><StatusBadge status={order.status}/></Td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}