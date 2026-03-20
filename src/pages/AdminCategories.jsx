import { useEffect, useState } from "react";
import API from "../services/adminApi";
import { Link } from "react-router-dom";

export default function AdminCategories() {
  const [cats, setCats] = useState([]);

  const fetchCats = async () => { const res = await API.get("/categories"); setCats(res.data); };
  useEffect(() => { fetchCats(); }, []);

  const remove = async (id) => {
    if (!confirm("Delete?")) return;
    await API.delete(`/categories/${id}`);
    fetchCats();
  };

  return (
    <div className="p-6 min-h-screen" style={{background:"#0a0c12"}}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-1">Manage</p>
          <h1 className="text-2xl font-bold text-white">Categories</h1>
          <p className="text-sm text-gray-600 mt-1">{cats.length} total categories</p>
        </div>
        <Link to="/admin/add-category" className="flex items-center gap-2 bg-amber-400/10 hover:bg-amber-400/20 text-amber-400 border border-amber-400/20 hover:border-amber-400/40 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200">
          <span className="text-lg leading-none">＋</span> Add Category
        </Link>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>
        <div className="grid grid-cols-12 px-6 py-3" style={{background:"rgba(255,255,255,0.02)", borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <span className="col-span-1 text-xs font-semibold text-gray-600 uppercase tracking-wider">#</span>
          <span className="col-span-9 text-xs font-semibold text-gray-600 uppercase tracking-wider">Category Name</span>
          <span className="col-span-2 text-xs font-semibold text-gray-600 uppercase tracking-wider text-right">Action</span>
        </div>

        {cats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-700">
            <span className="text-4xl mb-3">🗂️</span>
            <p className="text-sm">No categories found</p>
          </div>
        ) : (
          cats.map((c, i) => (
            <div key={c._id} className={`grid grid-cols-12 items-center px-6 py-4 transition-colors duration-150 ${i !== cats.length - 1 ? "border-b border-white/[0.05]" : ""}`}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(245,200,66,0.03)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div className="col-span-1">
                <span className="text-xs font-semibold text-gray-700">{i + 1}</span>
              </div>
              <div className="col-span-9 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-amber-400 flex-shrink-0" style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.2)"}}>
                  {c.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-gray-200 capitalize">{c.name}</span>
              </div>
              <div className="col-span-2 flex justify-end">
                <button onClick={() => remove(c._id)} className="text-xs font-semibold text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500 border border-red-500/20 hover:border-red-500 px-3 py-1.5 rounded-lg transition-all duration-200">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}