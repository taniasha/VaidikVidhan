import React, { useState, useEffect } from "react";
import "../index.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {jwtDecode} from "jwt-decode";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate(); //initliazing
  

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      const decoded = jwtDecode(data.token);
      console.log("Decoded token:", decoded); // check what's inside

      localStorage.setItem("token", data.token);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userId", decoded.id);
      localStorage.setItem("userEmail", decoded.email);
      localStorage.setItem("userName", decoded.name);
      localStorage.setItem("isAdmin", decoded?.isAdmin == 1 ? "true" : "false");
      console.log("Decoded token:", decoded);
      console.log("Login: isAdmin =", decoded.isAdmin);

      toast.success("Login successful!");

      // 👉 Redirect based on admin or normal user
      if (decoded.isAdmin) {
        navigate("/admin");
      } else {
        navigate("/shop");
      }

    } else {
      toast.error(data.error || "Login failed");
    }
  } catch (error) {
    toast.error("Failed to connect to server");
  }
};



const handleSignup = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Signup successful!");
      setIsLogin(true);
    } else {
      toast.error(data.error || "Signup failed");
    }
  } catch (error) {
    toast.error("Failed to connect to server");
  }
};


  useEffect(() => {
    const sanskritTexts = [
      "श्री गुरुभ्यो नमः",
      "लोकाः समस्ताः सुखिनो भवन्तु",
      "धर्मो रक्षति रक्षितः",
      "विद्या ददाति विनयम्",
      "यत्र नार्यस्तु पूज्यन्ते",
      "अतिथि देवो भवः",
      "मातृ देवो भवः",
      "पितृ देवो भवः",
      "आचार्य देवो भवः"
    ];

    const createFlowerPetal = () => {
      const petal = document.createElement("div");
      petal.className = "flower-petal";
      petal.style.left = Math.random() * 100 + "%";
      petal.style.animationDelay = Math.random() * 5 + "s";
      petal.style.animationDuration = Math.random() * 10 + 10 + "s";
      document.querySelector(".vedic-background")?.appendChild(petal);
      setTimeout(() => petal.remove(), 15000);
    };

    const createSanskritText = () => {
      const text = document.createElement("div");
      text.className = "sanskrit-text";
      text.textContent = sanskritTexts[Math.floor(Math.random() * sanskritTexts.length)];
      text.style.top = Math.random() * 80 + 10 + "%";
      text.style.fontSize = Math.random() * 1 + 1.2 + "rem";
      text.style.animationDuration = Math.random() * 10 + 15 + "s";
      text.style.color = `rgba(${Math.floor(Math.random() * 100 + 100)}, ${Math.floor(
        Math.random() * 50 + 50
      )}, ${Math.floor(Math.random() * 50 + 20)}, 0.6)`;
      document.querySelector(".vedic-background")?.appendChild(text);
      setTimeout(() => text.remove(), 20000);
    };

    const handleClick = (e) => {
      const ripple = document.createElement("div");
      ripple.style.position = "fixed";
      ripple.style.left = e.clientX + "px";
      ripple.style.top = e.clientY + "px";
      ripple.style.width = "20px";
      ripple.style.height = "20px";
      ripple.style.borderRadius = "50%";
      ripple.style.background = "rgba(255, 215, 0, 0.8)";
      ripple.style.transform = "translate(-50%, -50%)";
      ripple.style.pointerEvents = "none";
      ripple.style.animation = "clickRipple 1s ease-out forwards";
      ripple.style.zIndex = "1000";
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1000);
    };

    const style = document.createElement("style");
    style.textContent = `
      @keyframes clickRipple {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(20); opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    const petalInterval = setInterval(createFlowerPetal, 2000);
    const textInterval = setInterval(createSanskritText, 8000);
    document.addEventListener("click", handleClick);

    return () => {
      clearInterval(petalInterval);
      clearInterval(textInterval);
      document.removeEventListener("click", handleClick);
      document.head.removeChild(style);
    };
  }, []);

  return (
  <div style={{ position: "relative", zIndex: 1 }}>

      <div className="vedic-background">
        <div className="sanskrit-text" style={{ top: "10%", fontSize: "2rem", animationDelay: "0s" }}>
          ॐ गं गणपतये नमः
        </div>
        <div className="sanskrit-text" style={{ top: "20%", fontSize: "1.5rem", animationDelay: "3s" }}>
          सर्वे भवन्तु सुखिनः
        </div>
        <div className="sanskrit-text" style={{ top: "30%", fontSize: "1.8rem", animationDelay: "6s" }}>
          वसुधैव कुटुम्बकम्
        </div>
        <div className="sanskrit-text" style={{ top: "40%", fontSize: "1.3rem", animationDelay: "9s" }}>
          अहिंसा परमो धर्मः
        </div>
          <div className="sanskrit-text" style={{ top: '40%', fontSize: '1.3rem', animationDelay: '9s' }}>अहिंसा परमो धर्मः</div>
          <div className="sanskrit-text" style={{ top: '50%', fontSize: '2.2rem', animationDelay: '12s' }}>सत्यमेव जयते</div>
          <div className="sanskrit-text" style={{ top: '60%', fontSize: '1.6rem', animationDelay: '15s' }}>श्री राम जय राम</div>
          <div className="sanskrit-text" style={{ top: '70%', fontSize: '1.4rem', animationDelay: '18s' }}>हरे कृष्ण हरे राम</div>
          <div className="sanskrit-text" style={{ top: "10%", fontSize: "2rem", animationDelay: "0s" }}>
          ॐ गं गणपतये नमः
        </div>
        <div className="sanskrit-text" style={{ top: "20%", fontSize: "1.5rem", animationDelay: "3s" }}>
          सर्वे भवन्तु सुखिनः
        </div>
      
        <div className="auth-container">
          <div className="toggle-buttons">
            <button className={isLogin ? "active" : ""} onClick={() => setIsLogin(true)}>Login</button>
            <button className={!isLogin ? "active" : ""} onClick={() => setIsLogin(false)}>Signup</button>
          </div>

          {isLogin ? (
            <form className="form" onSubmit={handleLogin}>
            <h3>Login</h3>
            <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Login</button>
          </form>
          ):(
          <form className="form" onSubmit={handleSignup}>
            <h3>Signup</h3>
            <input type="text" placeholder="Name" required value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Signup</button>
          </form>

          )}
        </div>
    </div>
    </div>
  );
}
