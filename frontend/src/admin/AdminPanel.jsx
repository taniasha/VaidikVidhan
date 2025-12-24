import React, { useEffect, useState } from 'react';
import '../admin/admin.css';
import { toast } from "react-toastify";
import { Link, useNavigate } from 'react-router-dom';
import AddProduct from './AddProduct';
import AdminBooking from './AdminBooking';

export default function AdminPanel() {
  const [orders, setOrders] = useState([]);
  const [cancelledOrders, setCancelledOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [viewCancelled, setViewCancelled] = useState(false);
  const [viewAddProduct, setViewAddProduct] = useState(false);
  const [viewProducts, setViewProducts] = useState(false);
  const [viewBookings, setViewBookings] = useState(false);


  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("isAdmin");
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userId");
  localStorage.removeItem("userName");

  toast.success("Logged out successfully");

  // Notify other tabs (optional)
  window.dispatchEvent(new Event("storage"));

  navigate("/login");
  window.location.reload();  //  Ensures UI updates correctly
};

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/secret-admin-98342/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error("Unexpected response format");
      setOrders(data);
      setViewCancelled(false);
      setViewAddProduct(false);
      setViewProducts(false);
    } catch (err) {
      console.error("❌ Fetch error:", err);
      toast.error("Failed to fetch orders");
    }
  };

  const fetchCancelledOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cancelled-orders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setCancelledOrders(data);
      setViewCancelled(true);
      setViewAddProduct(false);
      setViewProducts(false);
    } catch (err) {
      console.error("❌ Cancelled orders fetch error:", err);
      toast.error("Failed to fetch cancelled orders");
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
      setViewProducts(true);
      setViewAddProduct(false);
      setViewCancelled(false);
    } catch (err) {
      console.error("❌ Product fetch error:", err);
      toast.error("Failed to fetch products");
    }
  };

  const handleCancel = async (orderId, productId) => {
    console.log("👉 Sending cancel for:", orderId, productId);

    try {
      const res = await fetch("http://localhost:5000/api/cancel-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ order_id: orderId, product_id: productId })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Cancel failed");

      toast.success("Order cancelled");
      setOrders(prev => prev.filter(o => !(o.order_id === orderId && o.product_id === productId)));
    } catch (err) {
      console.error("❌ Cancel error:", err);
      toast.error(err.message);
    }
  };

  const handleDeleteProduct = async (productId) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      const res = await fetch(`http://localhost:5000/api/secret-admin-98342/product/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");

      toast.success("Product deleted");
      setProducts(prev => prev.filter(p => p.id !== productId));
    } catch (err) {
      console.error("❌ Delete error:", err);
      toast.error(err.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  return (
    <section className="admin">
      <div className="admin-top-buttons">
        {/* <button className="btn">
          <Link to={'/login'} style={{textDecoration:'none',color:'#009688'}}>Login As User</Link>
        </button> */}
        <button className="btn btn-warning" onClick={handleLogout}>Logout</button>
      </div>

      <div className='admin-inside'>
        <div className="sidebar">
          <button className='btn' onClick={() => { fetchOrders(); setViewAddProduct(false); setViewCancelled(false); setViewProducts(false); setViewBookings(false); }}>Orders</button>

          <button className='btn' onClick={fetchCancelledOrders}>Cancelled Orders</button>
          <button className='btn' onClick={() => {setViewAddProduct(true); setViewCancelled(false); setViewProducts(false); setViewBookings(false);
          }}>Add Product</button>
          <button className='btn' onClick={fetchProducts}>View Products</button>
          <button className='btn' onClick={() => { setViewAddProduct(false); setViewCancelled(false); setViewProducts(false); setViewBookings(true);}}>View Bookings</button>
        </div>

        <div className="admin-table">
          <button className='btn'>Admin Dashboard</button>


          {viewBookings && !viewAddProduct && !viewProducts && !viewCancelled && (
           <AdminBooking />
          )}

          {viewAddProduct && (
            <div className="add-product-section">
              <h3>Add New Product</h3>
              <AddProduct />
            </div>
          )}

          {viewProducts && (
            <div className="product-table">
              <h3>All Products</h3>
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr><td colSpan="5">No products found</td></tr>
                  ) : (
                    products.map((product, idx) => (
                      <tr key={product.id}>
                        <td>{idx + 1}</td>
                        <td>{product.name}</td>
                        <td>₹{product.price}</td>
                        <td>
                          <button className="btn btn-danger" onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {viewCancelled && !viewProducts && !viewAddProduct && (
            <div className="order-table">
              <h3>Cancelled Orders</h3>
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Order ID</th>
                    <th>User</th>
                    <th>Product</th>
                    <th>Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {cancelledOrders.length === 0 ? (
                    <tr><td colSpan="6">No cancelled orders found.</td></tr>
                  ) : (
                    cancelledOrders.map((order, idx) => (
                      <tr key={order.order_id + "-" + order.product_id}>
                        <td>{idx + 1}</td>
                        <td>{order.order_id}</td>
                        <td>{order.username}</td>
                        <td>{order.product_name}</td>
                        <td>{order.quantity}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {!viewAddProduct && !viewProducts && !viewCancelled && !viewBookings &&  (
            <div className="order-table">
              <h3>Orders</h3>
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Order ID</th>
                    <th>User Name</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr><td colSpan="6">No orders found</td></tr>
                  ) : (
                    orders.map((order, index) => (
                      <tr key={order.order_id + order.product_id}>
                        <td>{index + 1}</td>
                        <td>{order.order_id}</td>
                        <td>{order.username}</td>
                        <td>{order.product_name}</td>
                        <td>{order.quantity}</td>
                        <td>
                          <button
                            className="btn btn-danger"
                            onClick={() => {
                              const confirmed = window.confirm(`Cancel this product order?`);
                              if (confirmed) handleCancel(order.order_id, order.product_id);
                            }}>Cancel
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
