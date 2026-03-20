import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName]                   = useState("");
  const [email, setEmail]                 = useState("");
  const [password, setPassword]           = useState("");
  const [confirmPassword, setConfirm]     = useState("");
  const [error, setError]                 = useState("");
  const [loading, setLoading]             = useState(false);
  const { register } = useAuth();
  const navigate     = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Debug
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);

    if (!name || !email || !password) {
      setError("Sab fields bharni zaroori hain");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords match nahi kar rahe");
      return;
    }

    if (password.length < 6) {
      setError("Password kam se kam 6 characters ka hona chahiye");
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-white/[0.04] border border-white/[0.08] text-gray-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400/40 focus:border-amber-400/40 transition placeholder-gray-600";
  const labelCls = "block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5";

  return (
    <div className="min-h-screen bg-[#0a0c12] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-amber-400 tracking-widest uppercase mb-2">⌚ WatchHub</p>
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-gray-500 text-sm">Naya account banao</p>
        </div>

        {/* Card */}
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            {/* Name */}
            <div>
              <label className={labelCls}>Full Name</label>
              <input
                type="text"
                placeholder="Tumhara naam"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={inputCls}
              />
            </div>

            {/* Email */}
            <div>
              <label className={labelCls}>Email</label>
              <input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={inputCls}
              />
            </div>

            {/* Password */}
            <div>
              <label className={labelCls}>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={inputCls}
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className={labelCls}>Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirm(e.target.value)}
                required
                className={inputCls}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-amber-400/10 hover:bg-amber-400/20 disabled:opacity-40 text-amber-400 border border-amber-400/20 hover:border-amber-400/40 text-sm font-semibold transition-all duration-200 mt-2"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>

          </form>

          {/* Login link */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Pehle se account hai?{" "}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-semibold">
              Login karo
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}