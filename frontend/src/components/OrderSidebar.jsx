import React from 'react';
import './OrderSidebar.css';

export default function OrderSidebar({ orders, onClose }) {
  const isArray = Array.isArray(orders);

  return (
    <div
      className="order-sidebar"
      style={{
        position: 'fixed',
        right: 0,
        top: 0,
        
        width: '350px',
        height: '100%',
        background:
          'linear-gradient(270deg, #cc7151, #f7931e, #dd7187, #e081a1, #b06abd, #735e97, #6b76b3, #5281a8, #69b3bd, #aa9090, #6aac6c, #799e4f, #90974a, #a39c5d, #bb9f4d, #967545)',
        backgroundSize: '300% 300%',
        animation: 'rainbowFlow 10s ease infinite',
        boxShadow: '-2px 0 20px rgba(0, 0, 0, 0.3)',
        color: 'black',
        overflowY: 'auto',
        zIndex: 1000,
        padding: '20px',
        borderTopLeftRadius: '20px',
        borderBottomLeftRadius: '20px',
         transition: 'right 0.4s ease', 
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h4 style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>📦 My Orders</h4>
        <button
          onClick={onClose}
          style={{
            fontSize: '1.5rem',
            background: 'none',
            border: 'none',
            color: 'black',
          }}
        >
          ✖
        </button>
      </div>
      <hr />

      {!isArray ? (
        <p style={{ fontStyle: 'italic' }}>Please login or signup to view your orders.</p>
      ) : orders.length === 0 ? (
        <p style={{ fontStyle: 'italic' }}>You have no orders yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {orders.map((order) => (
            <div
              key={order.order_id + '-' + order.product_id}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                padding: '12px 16px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                color: 'black',
              }}
            >
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{order.product_name}</div>
              <div style={{ fontSize: '0.95rem' }}>
                Qty: <strong>{order.quantity}</strong>
              </div>
              <div style={{ fontSize: '0.95rem', marginTop: '5px' }}>
                Status:{' '}
                <span
                  style={{
                    fontWeight: '700',
                    color: order.status === 'cancelled' ? 'brown' : 'lightgreen',
                  }}
                >
                  {order.status === 'cancelled'
                    ? 'Cancelled ❌ (Won’t be delivered)'
                    : 'Placed ✅'}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.85, marginTop: '4px' }}>
                Order ID: #{order.order_id}
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onClose}
        style={{
          width: '100%',
          marginTop: '2rem',
          background: 'linear-gradient(45deg, #ff6b35, rgb(153, 67, 13), #ff6b35)',
          color: 'white',
          fontWeight: 'bold',
        }}
        className="btn"
      >
        Close
      </button>
    </div>
  );
}
