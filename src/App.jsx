/**
 * HappyMart – Root App
 * Sets up providers, routing, and the global layout (Navbar + Footer).
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Navbar  from './components/Navbar.jsx'
import Footer  from './components/Footer.jsx'

/* ---- Public pages ---- */
import Home        from './pages/Home.jsx'
import Marketplace from './pages/Marketplace.jsx'
import Login       from './pages/Login.jsx'
import Register    from './pages/Register.jsx'
import ProductPage from './pages/ProductPage.jsx'
import ShopPage    from './pages/ShopPage.jsx'
import About       from './pages/About.jsx'
import Contact     from './pages/Contact.jsx'

/* ---- Customer pages ---- */
import CustomerDashboard from './pages/customer/Dashboard.jsx'
import Cart              from './pages/customer/Cart.jsx'
import Checkout          from './pages/customer/Checkout.jsx'
import MyOrders          from './pages/customer/MyOrders.jsx'

/* ---- Seller pages ---- */
import SellerDashboard  from './pages/seller/Dashboard.jsx'
import MyShop           from './pages/seller/MyShop.jsx'
import AddProduct       from './pages/seller/AddProduct.jsx'
import ManageProducts   from './pages/seller/ManageProducts.jsx'
import ManageOrders     from './pages/seller/ManageOrders.jsx'
import SalesOverview    from './pages/seller/SalesOverview.jsx'

/* ---- Admin pages ---- */
import AdminDashboard   from './pages/admin/Dashboard.jsx'

/* ---- Legacy (preserved, not deleted) ---- */
import Task from './pages/Task.jsx'

function NotFound() {
  return (
    <div className="hm-page">
      <div className="hm-container">
        <div className="hm-empty" style={{ marginTop: 60 }}>
          <span className="hm-empty__icon">🔍</span>
          <p className="hm-empty__title">Page not found</p>
          <p className="hm-empty__desc">The page you're looking for doesn't exist.</p>
          <a className="hm-btn hm-btn-primary" href="/">Go to Homepage</a>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="hm-app">
            <Navbar />

            <Routes>
              {/* ---- Public ---- */}
              <Route path="/"              element={<Home />} />
              <Route path="/marketplace"   element={<Marketplace />} />
              <Route path="/product/:id"   element={<ProductPage />} />
              <Route path="/shop/:slug"    element={<ShopPage />} />
              <Route path="/login"         element={<Login />} />
              <Route path="/register"      element={<Register />} />
              <Route path="/about"         element={<About />} />
              <Route path="/contact"       element={<Contact />} />

              {/* ---- Customer (any logged-in user can view cart) ---- */}
              <Route path="/customer/cart"      element={<Cart />} />
              <Route path="/customer/dashboard" element={
                <ProtectedRoute role="customer"><CustomerDashboard /></ProtectedRoute>
              } />
              <Route path="/customer/checkout"  element={
                <ProtectedRoute role="customer"><Checkout /></ProtectedRoute>
              } />
              <Route path="/customer/orders"    element={
                <ProtectedRoute role="customer"><MyOrders /></ProtectedRoute>
              } />

              {/* ---- Seller ---- */}
              <Route path="/seller/dashboard"      element={<ProtectedRoute role="seller"><SellerDashboard /></ProtectedRoute>} />
              <Route path="/seller/shop"            element={<ProtectedRoute role="seller"><MyShop /></ProtectedRoute>} />
              <Route path="/seller/products"        element={<ProtectedRoute role="seller"><ManageProducts /></ProtectedRoute>} />
              <Route path="/seller/products/add"    element={<ProtectedRoute role="seller"><AddProduct /></ProtectedRoute>} />
              <Route path="/seller/orders"          element={<ProtectedRoute role="seller"><ManageOrders /></ProtectedRoute>} />
              <Route path="/seller/sales"           element={<ProtectedRoute role="seller"><SalesOverview /></ProtectedRoute>} />

              {/* ---- Admin ---- */}
              <Route path="/admin"             element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/*"           element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />

              {/* ---- Legacy (kept, not deleted) ---- */}
              <Route path="/tasks"  element={<Task />} />

              {/* ---- 404 ---- */}
              <Route path="*" element={<NotFound />} />
            </Routes>

            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
