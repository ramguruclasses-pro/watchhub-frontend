import { useState } from "react";
import API from "../services/adminApi";
import { useNavigate } from "react-router-dom";

export default function AddCategory() {
  const [form, setForm] = useState({ name: "", description: "", image: "", isActive: true });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/categories", form);
      alert("Category Added ✅");
      nav("/admin/categories");
    } catch (err) {
      console.log(err);
      alert("Error adding category");
    } finally { setLoading(false); }
  };

  const inputCls = "w-full text-sm px-4 py-3 rounded-xl focus:outline-none transition placeholder-gray-600";
  const inputStyle = { background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", color:"#e8e8e8" };
  const labelCls = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5";

  return (
    <div className="p-6 min-h-screen" style={{background:"#0a0c12"}}>
      <div className="mb-8">
        <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-1">Categories</p>
        <h1 className="text-2xl font-bold text-white">Add Category</h1>
        <p className="text-sm text-gray-600 mt-1">Fill in the details to create a new category</p>
      </div>

      <div className="rounded-2xl p-6 max-w-2xl" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>
        <form onSubmit={submit} className="space-y-5">

          <div>
            <label className={labelCls}>Category Name</label>
            <input className={inputCls} style={inputStyle} placeholder="e.g. Luxury Watches" onChange={set("name")} required/>
          </div>

          <div>
            <label className={labelCls}>Image URL</label>
            <input className={inputCls} style={inputStyle} placeholder="https://example.com/image.jpg" onChange={set("image")}/>
            {form.image && (
              <div className="mt-3 flex items-center gap-3">
                <img src={form.image} alt="preview" className="w-14 h-14 object-cover rounded-xl" style={{border:"1px solid rgba(255,255,255,0.1)"}} onError={e=>e.target.style.display="none"}/>
                <span className="text-xs text-gray-600">Image preview</span>
              </div>
            )}
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea className={`${inputCls} resize-none`} style={inputStyle} placeholder="Short category description..." rows={3} onChange={set("description")}/>
          </div>

          <div className="h-px" style={{background:"rgba(255,255,255,0.06)"}}/>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={() => nav("/admin/categories")} className="flex-1 py-3 rounded-xl text-sm font-semibold text-gray-500 hover:text-gray-300 transition-all duration-200" style={{border:"1px solid rgba(255,255,255,0.08)"}}>
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-1 py-3 rounded-xl text-sm font-semibold text-amber-400 transition-all duration-200" style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.2)", opacity:loading?0.5:1}}>
              {loading ? "Creating..." : "＋ Create Category"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}