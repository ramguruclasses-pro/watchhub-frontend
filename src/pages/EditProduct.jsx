import { useState, useEffect, useRef } from "react";
import API from "../services/adminApi";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "", price: "", description: "", countInStock: 0, category: "", image: ""
  });
  const [categories, setCategories]   = useState([]);
  const [loading,    setLoading]      = useState(false);
  const [uploading,  setUploading]    = useState(false);
  const [preview,    setPreview]      = useState("");
  const fileRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/categories").then(res => setCategories(res.data)).catch(console.log);
    API.get(`/products/${id}`).then(res => {
      const p = res.data;
      setForm({
        name: p.name || "",
        price: p.price || "",
        description: p.description || "",
        countInStock: p.countInStock || 0,
        category: p.category?._id || p.category || "",
        image: p.image || ""
      });
      setPreview(p.image || "");
    }).catch(console.log);
  }, [id]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await API.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setForm(prev => ({ ...prev, image: res.data.imageUrl }));
    } catch (err) {
      alert("Image upload failed: " + (err.response?.data?.message || err.message));
      setPreview("");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image) return alert("Pehle image upload karo");
    setLoading(true);
    try {
      await API.put(`/products/${id}`, form);
      alert("Product Updated ✅");
      navigate("/admin/products");
    } catch (error) {
      alert(error.response?.data?.message || "Error updating product");
    } finally { setLoading(false); }
  };

  const inputCls   = "w-full text-sm px-4 py-3 rounded-xl focus:outline-none transition placeholder-gray-600";
  const inputStyle = { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", color:"#e8e8e8" };
  const labelCls   = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5";

  return (
    <div className="p-6 min-h-screen" style={{background:"#0a0c12"}}>
      <div className="mb-8">
        <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-1">Products</p>
        <h1 className="text-2xl font-bold text-white">Edit Product</h1>
        <p className="text-sm text-gray-600 mt-1">Update the product details below</p>
      </div>

      <div className="rounded-2xl p-6 max-w-2xl" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className={labelCls}>Product Name</label>
            <input className={inputCls} style={inputStyle} placeholder="e.g. Rolex Submariner" value={form.name} onChange={set("name")} required/>
          </div>

          {/* Price + Stock */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Price (₹)</label>
              <input className={inputCls} style={inputStyle} placeholder="e.g. 85000" type="number" min="0" value={form.price} onChange={set("price")} required/>
            </div>
            <div>
              <label className={labelCls}>Stock Count</label>
              <input className={inputCls} style={inputStyle} placeholder="e.g. 10" type="number" min="0" value={form.countInStock} onChange={set("countInStock")}/>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className={labelCls}>Category</label>
            {categories.length === 0 ? (
              <div className="text-sm text-red-400 px-4 py-3 rounded-xl" style={{background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.2)"}}>
                ⚠️ Pehle category banao —{" "}
                <span className="underline cursor-pointer text-amber-400" onClick={() => navigate("/admin/add-category")}>
                  Add Category
                </span>
              </div>
            ) : (
              <select className={inputCls} style={inputStyle} onChange={set("category")} value={form.category} required>
                <option value="" style={{background:"#1a1d27"}}>-- Select Category --</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id} style={{background:"#1a1d27"}}>{cat.name}</option>
                ))}
              </select>
            )}
          </div>

          {/* Image Upload */}
          <div>
            <label className={labelCls}>Product Image</label>
            <div
              onClick={() => fileRef.current.click()}
              className="cursor-pointer rounded-xl flex flex-col items-center justify-center gap-2 transition-all duration-200"
              style={{
                border: "2px dashed rgba(212,160,23,0.3)",
                padding: "24px",
                background: "rgba(212,160,23,0.03)",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(212,160,23,0.6)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(212,160,23,0.3)"}
            >
              {preview ? (
                <img src={preview} alt="preview" className="w-32 h-32 object-cover rounded-xl" style={{border:"1px solid rgba(255,255,255,0.1)"}}/>
              ) : (
                <>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(212,160,23,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                  <p className="text-sm text-gray-500">Click karo image upload karne ke liye</p>
                  <p className="text-xs text-gray-700">JPG, PNG, WEBP • Max 5MB</p>
                </>
              )}
              {uploading && (
                <div className="flex items-center gap-2 mt-2">
                  <div style={{ width:"16px", height:"16px", border:"2px solid rgba(212,160,23,0.2)", borderTopColor:"#d4a017", borderRadius:"50%", animation:"spin 0.8s linear infinite" }}/>
                  <span className="text-xs text-amber-400">Uploading...</span>
                </div>
              )}
              {form.image && !uploading && (
                <div className="flex items-center gap-1 mt-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  <span className="text-xs text-green-400">Uploaded successfully</span>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden"/>
            {preview && (
              <button type="button" onClick={() => { setPreview(""); setForm(p=>({...p, image:""})); fileRef.current.value="" }}
                className="mt-2 text-xs text-red-400 hover:text-red-300 transition">
                ✕ Remove image
              </button>
            )}
          </div>

          {/* Description */}
          <div>
            <label className={labelCls}>Description</label>
            <textarea className={`${inputCls} resize-none`} style={inputStyle} placeholder="Short product description..." rows={3} value={form.description} onChange={set("description")}/>
          </div>

          <div className="h-px" style={{background:"rgba(255,255,255,0.06)"}}/>

          {/* Buttons */}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={() => navigate("/admin/products")}
              className="flex-1 py-3 rounded-xl text-sm font-semibold text-gray-500 hover:text-gray-300 transition-all"
              style={{border:"1px solid rgba(255,255,255,0.08)"}}>
              Cancel
            </button>
            <button type="submit" disabled={loading || uploading}
              className="flex-1 py-3 rounded-xl text-sm font-semibold text-amber-400 transition-all"
              style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.2)", opacity:(loading||uploading)?0.5:1}}>
              {loading ? "Updating..." : "✓ Update Product"}
            </button>
          </div>

        </form>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}