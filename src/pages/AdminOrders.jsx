import { useEffect, useState } from "react";
import API from "../services/adminApi";

const STATUS_STYLES = {
  "Delivered":     "bg-green-500/10 text-green-400 border-green-500/20",
  "Shipped":       "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Processing":    "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "Cancelled":     "bg-red-500/10 text-red-400 border-red-500/20",
  "Not processed": "bg-white/5 text-gray-500 border-white/10",
};

const STATUSES = ["Not processed", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders,  setOrders]  = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchOrders = async () => { const res = await API.get("/orders"); setOrders(res.data); };
  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try { await API.put(`/orders/${id}/status`, { status }); fetchOrders(); }
    catch (e) { console.log(e); }
  };

  return (
    <div className="p-6 min-h-screen" style={{background:"#0a0c12"}}>
      <div className="mb-6">
        <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-1">Manage</p>
        <h1 className="text-2xl font-bold text-white">Orders</h1>
        <p className="text-sm text-gray-600 mt-1">{orders.length} total orders</p>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)"}}>
        <div className="grid grid-cols-12 px-6 py-3" style={{background:"rgba(255,255,255,0.02)", borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <span className="col-span-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Customer</span>
          <span className="col-span-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Address & Phone</span>
          <span className="col-span-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</span>
          <span className="col-span-1 text-xs font-semibold text-gray-600 uppercase tracking-wider">Items</span>
          <span className="col-span-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</span>
          <span className="col-span-1 text-xs font-semibold text-gray-600 uppercase tracking-wider text-right">Action</span>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-700">
            <span className="text-4xl mb-3">📋</span>
            <p className="text-sm">No orders found</p>
          </div>
        ) : (
          orders.map((o, i) => {
            const status = o.status || "Not processed";
            const cls = STATUS_STYLES[status] || STATUS_STYLES["Not processed"];
            return (
              <div key={o._id} className={`grid grid-cols-12 items-center px-6 py-4 transition-colors duration-150 ${i !== orders.length - 1 ? "border-b border-white/[0.05]" : ""}`}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(245,200,66,0.03)"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>

                {/* Customer */}
                <div className="col-span-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-gray-400 flex-shrink-0" style={{background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)"}}>
                    {o.user?.name?.charAt(0).toUpperCase() || "?"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-200 truncate">{o.user?.name}</p>
                    <p className="text-xs text-gray-600 truncate">{o.user?.email}</p>
                  </div>
                </div>

                {/* ✅ Address & Phone — naya column */}
                <div className="col-span-3 min-w-0">
                  {o.shippingAddress?.address ? (
                    <>
                      <p className="text-xs text-gray-400 truncate">
                        {o.shippingAddress.address}, {o.shippingAddress.city}
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {o.shippingAddress.pincode && `PIN: ${o.shippingAddress.pincode} · `}
                        {o.shippingAddress.phone && `📞 ${o.shippingAddress.phone}`}
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-gray-700">—</p>
                  )}
                </div>

                {/* Amount */}
                <div className="col-span-2">
                  <span className="text-sm font-bold text-amber-400">₹{o.totalPrice}</span>
                </div>

                {/* Items */}
                <div className="col-span-1">
                  <span className="text-sm text-gray-500">{o.orderItems?.length || 0} items</span>
                </div>

                {/* Status */}
                <div className="col-span-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cls}`}>{status}</span>
                </div>

                {/* Action */}
                <div className="col-span-1 flex justify-end">
                  <button onClick={() => setEditing(o)} className="text-xs font-semibold text-indigo-400 hover:text-white bg-indigo-500/10 hover:bg-indigo-500 px-3 py-1.5 rounded-lg transition-all duration-200">Update</button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal — same as before */}
      {editing && (
        <div className="fixed inset-0 flex items-center justify-center z-50 px-4" style={{background:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)"}}>
          <div className="rounded-2xl shadow-2xl w-full max-w-sm p-6" style={{background:"#1a1d27", border:"1px solid rgba(212,160,23,0.25)"}}>
            <h3 className="text-lg font-bold text-white mb-1">Update Order Status</h3>
            <p className="text-sm text-gray-500 mb-5">{editing.user?.name} · ₹{editing.totalPrice}</p>
            <select
              defaultValue={editing.status || "Not processed"}
              onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              className="w-full text-sm font-medium px-4 py-3 rounded-xl mb-5 focus:outline-none transition"
              style={{background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", color:"#e8e8e8"}}
            >
              {STATUSES.map(s => <option key={s} style={{background:"#1a1d27"}}>{s}</option>)}
            </select>
            <div className="flex gap-3">
              <button onClick={() => setEditing(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-500 transition" style={{border:"1px solid rgba(255,255,255,0.08)"}}>Cancel</button>
              <button onClick={() => { updateStatus(editing._id, editing.status); setEditing(null); }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-amber-400 transition" style={{background:"rgba(212,160,23,0.1)", border:"1px solid rgba(212,160,23,0.2)"}}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}