import React, { useEffect } from 'react';
import '../index.css'; 
// import '@fortawesome/fontawesome-free/css/all.min.css';

export default function About() {
  useEffect(() => {
    const container = document.querySelector('.content-wrapper');

    const createSparkle = () => {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.top = Math.random() * 100 + '%';
      sparkle.style.animationDelay = Math.random() * 2 + 's';
      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 2000);
    };

    const sparkleInterval = setInterval(createSparkle, 800);

    const animateOnScroll = () => {
      document.querySelectorAll('.word-highlight').forEach(highlight => {
        const elementTop = highlight.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 150) {
          highlight.style.animation = 'textShine 2s ease-in-out';
        }
      });
    };

    window.addEventListener('scroll', animateOnScroll);

    const createFloatingText = () => {
      const texts = ['शांति', 'आनंद', 'ज्ञान', 'भक्ति', 'सेवा'];
      const text = texts[Math.floor(Math.random() * texts.length)];
      const div = document.createElement('div');
      div.textContent = text;
      div.style.cssText = `
        position: fixed;
        font-size: 1.2rem;
        color: rgba(255, 107, 107, 0.3);
        font-weight: bold;
        left: ${Math.random() * 100}%;
        top: 100%;
        z-index: 3;
        pointer-events: none;
        animation: floatUp 6s ease-out forwards;
      `;
      document.body.appendChild(div);
      setTimeout(() => div.remove(), 6000);
    };

    const floatingTextInterval = setInterval(createFloatingText, 3000);

    const handleClick = e => {
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: rippleExpand 0.8s ease-out;
        pointer-events: none;
        z-index: 1000;
      `;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    };

    document.addEventListener('click', handleClick);

    return () => {
      clearInterval(sparkleInterval);
      clearInterval(floatingTextInterval);
      window.removeEventListener('scroll', animateOnScroll);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <section id="about" className="about">
      <div className="animated-background">
        <div className="floating-elements">
          <div className="floating-om">ॐ</div>
          <div className="floating-om">ॐ</div>
          <div className="floating-om">ॐ</div>
          <div className="floating-om">ॐ</div>
        </div>
        <div className="sacred-geometry geometry-1"></div>
        <div className="sacred-geometry geometry-2"></div>
      </div>

      <div className="main-container">
        <div className="content-wrapper interactive-glow">
          <div className="decorative-elements">
            <div className="lotus-petal"></div>
            <div className="lotus-petal"></div>
            <div className="lotus-petal"></div>
            <div className="lotus-petal"></div>
          </div>

          <h1 className="title">वैदिक विधान के बारे में</h1>

          <p className="paragraph">
            <span className="word-highlight">वैदिक विधान</span> भारत का प्रमुख अंतिम दानशास्त्र है जहाँ आप सनातन धर्म परंपरा का पालन करने वाले प्रामाणिक पंडित द्वारा विभिन्न पूजा समारोह, सेवाओं और अनुष्ठानों की बुकिंग कर सकते है।
          </p>

          <p className="paragraph">
            हमने <span className="word-highlight">अनुभवी और ज्ञानवान पंडितों</span> के एक विस्तृत नेटवर्क के साथ साझेदारी की है, ताकि आपकी सभी आध्यात्मिक आवश्यकताओं को पूरा करने के लिए विभिन्न प्रकार की पूजा सेवाएं प्रदान की जा सकें।
          </p>

          <p className="paragraph">
            हमारा लक्ष्य <span className="word-highlight">धार्मिक सेवाओं</span> को आसान, सुविधाजनक और प्रामाणिक बनाना है।
          </p>
        </div>
      </div>
    </section>
  );
}
