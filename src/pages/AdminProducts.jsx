import { useEffect, useState } from "react";
import API from "../services/adminApi";
import { Link } from "react-router-dom";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (e) { console.log(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const remove = async (id) => {
    if (!confirm("Delete this product?")) return;
    try { await API.delete(`/products/${id}`); fetchProducts(); }
    catch (e) { console.log(e); }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8 min-h-screen" style={{background:"#0a0c12"}}>

      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-1">Manage</p>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Products</h1>
          <p className="text-sm text-gray-600 mt-1">{products.length} total products</p>
        </div>
        <Link
          to="/admin/add-product"
          className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200"
          style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.25)", color:"#d4a017"}}
          onMouseEnter={e=>{e.currentTarget.style.background="rgba(212,160,23,0.18)"}}
          onMouseLeave={e=>{e.currentTarget.style.background="rgba(212,160,23,0.1)"}}
        >
          <span className="text-lg leading-none">＋</span> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full max-w-sm text-sm px-4 py-2.5 rounded-xl focus:outline-none transition placeholder-gray-600 text-gray-200"
          style={{background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)"}}
          onFocus={e=>e.target.style.borderColor="rgba(212,160,23,0.4)"}
          onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.08)"}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>

        {/* Table Head */}
        <div className="grid grid-cols-12 px-6 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider" style={{background:"rgba(255,255,255,0.02)", borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <span className="col-span-1">#</span>
          <span className="col-span-4">Product</span>
          <span className="col-span-2">Category</span>
          <span className="col-span-2">Price</span>
          <span className="col-span-1">Stock</span>
          <span className="col-span-2 text-right">Actions</span>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-16 gap-3">
            <div className="w-6 h-6 rounded-full border-2 border-white/10 border-t-amber-400 animate-spin"/>
            <span className="text-sm text-gray-600">Loading products...</span>
          </div>

        /* Empty */
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-700">
            <span className="text-4xl mb-3">📦</span>
            <p className="text-sm">{search ? "No products match your search" : "No products found"}</p>
            {search && (
              <button onClick={()=>setSearch("")} className="mt-3 text-xs text-amber-400 hover:text-amber-300 transition">Clear search</button>
            )}
          </div>

        /* Rows */
        ) : (
          filtered.map((p, i) => (
            <div
              key={p._id}
              className={`grid grid-cols-12 items-center px-6 py-4 transition-colors duration-150 ${i !== filtered.length - 1 ? "border-b border-white/[0.05]" : ""}`}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(212,160,23,0.03)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}
            >
              {/* # */}
              <div className="col-span-1 text-xs text-gray-700 font-semibold">{i + 1}</div>

              {/* Product */}
              <div className="col-span-4 flex items-center gap-3">
                {p.image ? (
                  <img
                    src={p.image} alt={p.name}
                    className="w-12 h-12 object-cover rounded-xl flex-shrink-0"
                    style={{border:"1px solid rgba(255,255,255,0.08)"}}
                    onError={e=>{e.target.style.display="none"; e.target.nextSibling.style.display="flex"}}
                  />
                ) : null}
                {/* Fallback icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                  style={{
                    display: p.image ? "none" : "flex",
                    background:"rgba(212,160,23,0.08)",
                    border:"1px solid rgba(212,160,23,0.15)"
                  }}
                >
                  ⌚
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-200 truncate">{p.name}</p>
                  <p className="text-xs text-gray-600 mt-0.5 truncate">{p.description || "No description"}</p>
                </div>
              </div>

              {/* Category */}
              <div className="col-span-2">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.2)", color:"#d4a017"}}
                >
                  {p.category?.name || "—"}
                </span>
              </div>

              {/* Price */}
              <div className="col-span-2">
                <span className="text-sm font-bold text-amber-400">₹{Number(p.price).toLocaleString()}</span>
              </div>

              {/* Stock */}
              <div className="col-span-1">
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-lg"
                  style={{
                    background: p.countInStock === 0 ? "rgba(248,113,113,0.1)" : p.countInStock <= 5 ? "rgba(251,191,36,0.1)" : "rgba(74,222,128,0.1)",
                    color: p.countInStock === 0 ? "#f87171" : p.countInStock <= 5 ? "#fbbf24" : "#4ade80",
                    border: `1px solid ${p.countInStock === 0 ? "rgba(248,113,113,0.2)" : p.countInStock <= 5 ? "rgba(251,191,36,0.2)" : "rgba(74,222,128,0.2)"}`,
                  }}
                >
                  {p.countInStock === 0 ? "Out" : p.countInStock}
                </span>
              </div>

              {/* Actions */}
              <div className="col-span-2 flex items-center justify-end gap-2">
                <Link
                  to={`/admin/edit-product/${p._id}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200"
                  style={{background:"rgba(99,102,241,0.1)", border:"1px solid rgba(99,102,241,0.2)", color:"#818cf8"}}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(99,102,241,0.25)"}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(99,102,241,0.1)"}}
                >
                  Edit
                </Link>
                <button
                  onClick={() => remove(p._id)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200"
                  style={{background:"rgba(248,113,113,0.1)", border:"1px solid rgba(248,113,113,0.2)", color:"#f87171"}}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(248,113,113,0.25)"}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(248,113,113,0.1)"}}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer count */}
      {!loading && filtered.length > 0 && (
        <p className="text-xs text-gray-700 mt-4 text-right">
          Showing {filtered.length} of {products.length} products
        </p>
      )}
    </div>
  );
}