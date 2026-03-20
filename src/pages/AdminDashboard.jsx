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

function StatCard({ label, value, icon, color, delay }) {
  return (
    <div className="rounded-2xl p-5" style={{background:`linear-gradient(135deg,${color}10,${color}05)`, border:`1px solid ${color}25`, animation:`fadeUp .4s ease ${delay}s both`}}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4" style={{background:`${color}15`, border:`1px solid ${color}25`}}>{icon}</div>
      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl lg:text-3xl font-bold" style={{color}}>{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [data,         setData]         = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [sliderImages, setSliderImages] = useState([]);
  const [uploading,    setUploading]    = useState(false);
  const fileRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/admin/summary");
        setData(res.data);
        const saved = JSON.parse(localStorage.getItem("sliderImages") || "[]");
        setSliderImages(saved);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const handleSliderUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await API.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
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
    { label:"Total Users",    value: data?.totalUsers,    icon:"👤", color:"#60a5fa", delay:0.05 },
    { label:"Total Orders",   value: data?.totalOrders,   icon:"📦", color:"#d4a017", delay:0.10 },
    { label:"Total Products", value: data?.totalProducts, icon:"🛍️", color:"#4ade80", delay:0.15 },
    { label:"Total Revenue",  value:`₹${Number(data?.totalRevenue||0).toLocaleString()}`, icon:"💰", color:"#f87171", delay:0.20 },
  ];

  return (
    <div className="p-6 lg:p-8 min-h-screen" style={{background:"#0a0c12"}}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-1">Overview</p>
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Admin Dashboard</h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {CARDS.map(c => <StatCard key={c.label} {...c}/>)}
      </div>

      {/* ✅ UPDATED Slider Image Manager */}
      <div className="rounded-2xl p-6 mb-8" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h2 className="text-base font-bold text-white">Home Page Slider Images</h2>
            <p className="text-xs text-gray-600 mt-0.5">Upload images for homepage hero slider (Recommended: 1920×700px)</p>
          </div>
          <button
            onClick={() => fileRef.current.click()}
            disabled={uploading}
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200"
            style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.25)", color:"#d4a017", opacity:uploading?0.6:1}}
            onMouseEnter={e => !uploading && (e.currentTarget.style.background = "rgba(212,160,23,0.18)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(212,160,23,0.1)")}
          >
            {uploading ? (
              <><div className="w-4 h-4 rounded-full border-2 border-amber-400/20 border-t-amber-400 animate-spin"/> Uploading...</>
            ) : (
              <><span className="text-lg leading-none">＋</span> Upload Image</>
            )}
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleSliderUpload}/>
        </div>

        {/* Empty State */}
        {sliderImages.length === 0 ? (
          <div
            onClick={() => fileRef.current.click()}
            className="flex flex-col items-center justify-center py-12 rounded-xl cursor-pointer transition-all duration-200 group"
            style={{border:"2px dashed rgba(212,160,23,0.15)", background:"rgba(212,160,23,0.02)"}}
            onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(212,160,23,0.35)"; e.currentTarget.style.background="rgba(212,160,23,0.05)" }}
            onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(212,160,23,0.15)"; e.currentTarget.style.background="rgba(212,160,23,0.02)" }}
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-110" style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.2)"}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d4a017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
            <p className="text-sm font-medium text-gray-500">Click to upload slider image</p>
            <p className="text-xs text-gray-700 mt-1">JPG, PNG, WEBP • Max 5MB</p>
          </div>

        ) : (
          /* ✅ Images Grid — with gold theme overlay */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {sliderImages.map((img, i) => (
              <div key={i} className="relative group rounded-xl overflow-hidden" style={{aspectRatio:"16/9", border:"1px solid rgba(255,255,255,0.06)"}}>

                {/* Image */}
                <img
                  src={img}
                  alt={`Slider ${i+1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* ✅ Gold gradient overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{background:"linear-gradient(135deg, rgba(212,160,23,0.35) 0%, rgba(0,0,0,0.6) 100%)"}}
                />

                {/* ✅ Slide number badge — always visible */}
                <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold"
                  style={{background:"rgba(0,0,0,0.65)", color:"#d4a017", border:"1px solid rgba(212,160,23,0.3)", backdropFilter:"blur(4px)"}}>
                  <span style={{fontSize:"9px", opacity:0.7}}>SLIDE</span>
                  <span>#{i+1}</span>
                </div>

                {/* ✅ Active badge for first image */}
                {i === 0 && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold"
                    style={{background:"rgba(74,222,128,0.15)", color:"#4ade80", border:"1px solid rgba(74,222,128,0.3)", backdropFilter:"blur(4px)"}}>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
                    Active
                  </div>
                )}

                {/* ✅ Hover actions */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <p className="text-xs font-semibold text-white/80 px-3  truncate w-full text-center" style={{textShadow:"0 1px 4px rgba(0,0,0,0.8)"}}>
                    Slide {i+1} of {sliderImages.length}
                  </p>
                  <button
                    onClick={() => removeSliderImage(img)}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-150"
                    style={{background:"rgba(248,113,113,0.2)", border:"1px solid rgba(248,113,113,0.4)", color:"#f87171", backdropFilter:"blur(4px)"}}
                    onMouseEnter={e => { e.currentTarget.style.background="rgba(248,113,113,0.4)"; e.currentTarget.style.color="#fff" }}
                    onMouseLeave={e => { e.currentTarget.style.background="rgba(248,113,113,0.2)"; e.currentTarget.style.color="#f87171" }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                    </svg>
                    Remove
                  </button>
                </div>

                {/* ✅ Gold bottom bar */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{background:"linear-gradient(90deg, transparent, #d4a017, transparent)"}}
                />
              </div>
            ))}

            {/* ✅ Add more button */}
            <div
              onClick={() => fileRef.current.click()}
              className="flex flex-col items-center justify-center rounded-xl cursor-pointer transition-all duration-200 group"
              style={{aspectRatio:"16/9", border:"2px dashed rgba(212,160,23,0.2)", background:"rgba(212,160,23,0.02)"}}
              onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(212,160,23,0.45)"; e.currentTarget.style.background="rgba(212,160,23,0.06)" }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(212,160,23,0.2)"; e.currentTarget.style.background="rgba(212,160,23,0.02)" }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center mb-1 transition-transform duration-200 group-hover:scale-110"
                style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.25)"}}>
                <span className="text-amber-400 text-lg leading-none">＋</span>
              </div>
              <p className="text-xs text-gray-600 group-hover:text-amber-400 transition-colors duration-150">Add More</p>
            </div>
          </div>
        )}

        {/* ✅ Footer info */}
        {sliderImages.length > 0 && (
          <div className="flex items-center justify-between mt-4 pt-4" style={{borderTop:"1px solid rgba(255,255,255,0.05)"}}>
            <p className="text-xs text-gray-700">
              <span className="text-amber-400 font-semibold">{sliderImages.length}</span> image{sliderImages.length !== 1 ? "s" : ""} uploaded · Auto-rotates every 5 seconds
            </p>
            <button
              onClick={() => { setSliderImages([]); localStorage.setItem("sliderImages", "[]"); }}
              className="text-xs text-red-500/60 hover:text-red-400 transition-colors duration-150"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="rounded-2xl overflow-hidden" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>
        <div className="flex items-center justify-between px-6 py-4" style={{borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <div>
            <h2 className="text-base font-bold text-white">Recent Orders</h2>
            <p className="text-xs text-gray-600 mt-0.5">Latest {data?.recentOrders?.length || 0} transactions</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead style={{background:"rgba(255,255,255,0.02)"}}>
              <tr>{["Customer","Email","Items","Amount","Status"].map(h => <Th key={h}>{h}</Th>)}</tr>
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
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-gray-400 flex-shrink-0" style={{background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)"}}>
                          {order.user?.name?.charAt(0).toUpperCase() || "?"}
                        </div>
                        <span className="text-gray-200 font-medium">{order.user?.name || "—"}</span>
                      </div>
                    </Td>
                    <Td>{order.user?.email || "—"}</Td>
                    <Td>{order.orderItems?.length || 0} item(s)</Td>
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