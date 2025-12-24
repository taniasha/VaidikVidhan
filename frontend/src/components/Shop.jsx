import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { CartContext } from "./CartContext";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);


  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then((res) => {
        console.log("Fetched products:", res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
      });
  }, []);


  const handleShare = (product) => {
  const shareData = {
    title: product.name,
    text: `Check out this product: ${product.name} for ₹${product.price}`,
    url: window.location.href + `?product=${product.id}`, // Optional: adjust to point to product details
  };

  if (navigator.share) {
    navigator.share(shareData)
      .then(() => console.log('Product shared successfully'))
      .catch((error) => console.error('Sharing failed', error));
  } else {
    alert("Sharing not supported in your browser.");
  }
 };

  return (
    <div className="containerr" style={{ marginTop:"6rem",marginBottom: "2rem" }}>
      <div className="scrolling-section" style={{ marginBottom: "2rem" }}>
        <div className="scrolling-text">
          🚚 Free shipping on orders above ₹699! 🎉
          🚚 Free shipping on orders above ₹699! 🎉
        </div>
      </div>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-lg-3 col-sm-6 col-md-6" style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
            <div className="card" style={{ width: "16rem" }}>
              <div className="img-hover-zoom" >
                <img src={product.image_url} width="100%" alt={product.name} />
              </div>
              <div className="card-body">
                <h5 className="card-title" style={{ fontSize: "20px" , fontWeight:'700'}}>{product.name}</h5>
                <p className="card-text" style={{ fontSize: "16px" }}>{product.description}</p>
                <p className="card-price">₹{product.price}</p>

              </div>
                <div className="card-footer d-flex align-items-center justify-content-center" style={{ minHeight: '60px' }}>
                  
                    <button
                      className="btn product-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                      }}
                    >
                      <i className="fa-solid fa-cart-shopping"></i> Add to Cart
                    </button>

                    <button
                      className="btn  product-btn" style={{padding:'0.4rem'}}
                      onClick={() => handleShare(product)}
                      title="Share this product"
                    >
                    <i className="bi bi-share-fill"></i>
                  </button>
                
            </div>

              </div>
            </div>
          
        ))}
      </div>
    </div>
  );
}
