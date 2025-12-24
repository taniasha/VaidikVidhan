import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Hero from './components/Hero.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer';
import About from './components/About.jsx';
import Service from './components/Service.jsx';
import Booking from './components/Booking.jsx';
import Contact from './components/Contact.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Shop from './components/Shop.jsx';
import Login from './components/Login.jsx';
import { CartProvider } from "./components/CartContext";
import CartSidebar from './components/CartSidebar.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import AdminPanel from './admin/AdminPanel.jsx';
import AdminRoute from './admin/AdminRoute.jsx';

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <CartProvider>
      {!isAdminRoute && <Header />}
      {!isAdminRoute && <CartSidebar />}
      <ScrollToTop />

      <Routes>
        {/* ✅ User routes */}
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/booking" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />

        {/* ✅ Auth route */}
        <Route path="/login" element={<Login />} />

        {/* ✅ Admin route */}
        <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />

        {/* ✅ Default fallback */}
        <Route path="*" element={<Hero />} />
      </Routes>

      {!isAdminRoute && <Footer />}
    </CartProvider>
  );
}

// ✅ Wrap App with Router here
export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
