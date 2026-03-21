import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider }   from './context/AuthContext.jsx'
import { CartProvider }   from './context/CartContext.jsx'
import ProtectedRoute     from './components/ProtectedRoute.jsx'
import ScrollToTop        from './components/ScrollToTop.jsx'

import Home           from './pages/Home.jsx'
import Shop           from './pages/Shop.jsx'
import ProductDetail  from './pages/ProductDetail.jsx'
import Cart           from './pages/Cart.jsx'
import Checkout       from './pages/Checkout.jsx'
import ContactUs      from './pages/ContactUs.jsx'
import UserDashboard  from './pages/UserDashboard.jsx'
import Login          from './pages/Login.jsx'
import Register       from './pages/Register.jsx'
import EditProduct    from './pages/EditProduct.jsx'

// Admin pages
import AdminLayout      from './pages/AdminLayout.jsx'
import AdminDashboard   from './pages/AdminDashboard.jsx'
import AdminProducts    from './pages/AdminProducts.jsx'
import AddProduct       from './pages/AddProduct.jsx'
import AdminCategories  from './pages/AdminCategories.jsx'
import AddCategory      from './pages/AddCategory.jsx'
import AdminOrders      from './pages/AdminOrders.jsx'
import AdminMessages    from './pages/AdminMessages.jsx'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <CartProvider>
          <Routes>

            {/* ── Public Routes ── */}
            <Route path="/"            element={<Home />}          />
            <Route path="/shop"        element={<Shop />}          />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart"        element={<Cart />}          />
            <Route path="/contact"     element={<ContactUs />}     />
            <Route path="/login"       element={<Login />}         />
            <Route path="/register"    element={<Register />}      />

            {/* ── Protected: logged-in users ── */}
            <Route element={<ProtectedRoute allowedRoles={['user', 'admin']} />}>
              <Route path="/checkout"        element={<Checkout />}      />
              <Route path="/user/dashboard"  element={<UserDashboard />} />
            </Route>

            {/* ── Protected: admin only ── */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index                   element={<AdminDashboard />}  />
                <Route path="products"         element={<AdminProducts />}   />
                <Route path="add-product"      element={<AddProduct />}      />
                <Route path="edit-product/:id" element={<EditProduct />}     />
                <Route path="categories"       element={<AdminCategories />} />
                <Route path="add-category"     element={<AddCategory />}     />
                <Route path="orders"           element={<AdminOrders />}     />
                <Route path="messages"         element={<AdminMessages />}   />
              </Route>
            </Route>

            {/* ── 404 ── */}
            <Route path="*" element={<NotFound />} />

          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

function NotFound() {
  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'var(--bg-page)', gap:'16px' }}>
      <h1 style={{ fontFamily:'Playfair Display, serif', fontSize:'5rem', fontWeight:700, color:'var(--gold-primary)', lineHeight:1 }}>404</h1>
      <p style={{ fontSize:'1rem', color:'var(--text-secondary)', fontFamily:'DM Sans, sans-serif' }}>Page not found</p>
      <a href="/" style={{ padding:'12px 28px', borderRadius:'8px', background:'var(--gold-primary)', color:'#0a0a0a', fontFamily:'DM Sans, sans-serif', fontWeight:600, fontSize:'0.9rem', textDecoration:'none' }}>
        Go Home
      </a>
    </div>
  )
}

export default App