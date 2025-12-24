import React, { useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext'; 
import '../index.css';
import { toast } from "react-toastify";
import OrderSidebar from './OrderSidebar';

export default function Header() {
  console.log("Decoded name:", localStorage.getItem("userName"));

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { openCart } = useContext(CartContext);
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userEmail = localStorage.getItem("userEmail");
  const [showOrderSidebar, setShowOrderSidebar] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const userName = localStorage.getItem("userName");

  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const isAdminRoute = location.pathname.startsWith('/admin');
  if (isAdminRoute) return null;

  const handleNavClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(path);
    }
    setMenuOpen(false);
  };

  const fetchOrderHistory = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/user/orders", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      console.log("🧾 Order History Response:", data);
      setOrderHistory(data);
      setShowOrderSidebar(true);
      
    } catch (err) {
      console.error("Error fetching order history:", err);
      toast.error("Failed to load order history");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
      localStorage.removeItem("isAdmin"); 
    toast.success("Logged out successfully");
    navigate("/login");
    window.location.reload();
  };

  return (
    <>
      <header className="header">
        <div className="container nav-container">
          <div className="logo" id="homeLogo" onClick={() => handleNavClick('/')}>
            🕉️ वैदिक विधान
          </div>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          <ul className="menu-list">
            <li onClick={() => handleNavClick('/')}>Home</li>
            <li onClick={() => handleNavClick('/about')}>About Us</li>
            <li onClick={() => handleNavClick('/service')}>Services</li>
            <li onClick={() => handleNavClick('/booking')}>Booking</li>
            <li onClick={() => handleNavClick('/contact')}>Contact Us</li>
            <li onClick={() => handleNavClick('/shop')}>Shop</li>
           {isLoggedIn ? (
              <li onClick={handleLogout}>Logout</li>
            ) : (
              <li onClick={() => handleNavClick('/login')}>Login</li>
            )}
          </ul>
        
            <div className="dropdown">
          <button
            className="btn btn-sm cta-dropdown-btn dropdown-toggle"
            type="button"
            id="userDropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="bi bi-person fs-5"></i>
          </button>

          <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown" style={{ minWidth: '220px' }}>
            <li>
              <button className="dropdown-item d-flex align-items-center gap-2" onClick={openCart}>
                <i className="bi bi-cart"></i> Cart
              </button>
            </li>
            <li>
              <button className="dropdown-item d-flex align-items-center gap-2" onClick={fetchOrderHistory}>
                <i className="bi bi-box-seam"></i> My Orders
              </button>
            </li>

            {isLoggedIn ? (
              <>
                <li className="dropdown-divider"></li>
                <li className="px-3 py-2 text-muted" style={{ fontSize: '0.95rem' }}>
                  <i className="bi bi-person"></i> {isLoggedIn && !isAdmin && (
                    <span>Welcome, {userName || userEmail?.split('@')[0]}</span>
                  )}
                </li>
                <li>
                  <button className="dropdown-item d-flex align-items-center gap-2" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <button className="dropdown-item d-flex align-items-center gap-2" onClick={() => handleNavClick('/login')}>
                  <i className="bi bi-box-arrow-in-right"></i> Login
                </button>
              </li>
            )}
          </ul>
        </div>

        
          {/* Mobile Nav */}
          <ul className={`menu-mobile ${menuOpen ? 'open' : ''}`}>
            <li onClick={() => handleNavClick('/')}>Home</li>
            <li onClick={() => handleNavClick('/about')}>About Us</li>
            <li onClick={() => handleNavClick('/service')}>Services</li>
            <li onClick={() => handleNavClick('/booking')}>Booking</li>
            <li onClick={() => handleNavClick('/contact')}>Contact Us</li>
            <li onClick={() => handleNavClick('/shop')}>Shop</li>
            {isLoggedIn ? (
              <li onClick={handleLogout}>Logout</li>
            ) : (
              <li onClick={() => handleNavClick('/login')}>Login</li>
            )}
          </ul>
        </div>
      </header>

      {/* 👇 Place Order Sidebar outside of the header */}
      {showOrderSidebar && (
        <OrderSidebar
          orders={orderHistory}
          onClose={() => setShowOrderSidebar(false)}
        />
      )}
    </>
  );
}
