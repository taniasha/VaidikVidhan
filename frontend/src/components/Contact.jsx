import React, { useEffect } from 'react';
import '../index.css';

const sanskritTexts = [
  'श्री गुरुभ्यो नमः',
  'लोकाः समस्ताः सुखिनो भवन्तु',
  'धर्मो रक्षति रक्षितः',
  'विद्या ददाति विनयम्',
  'यत्र नार्यस्तु पूज्यन्ते',
  'अतिथि देवो भवः',
  'मातृ देवो भवः',
  'पितृ देवो भवः',
  'आचार्य देवो भवः'
];

const VedicBackground = () => {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const createFlowerPetal = () => {
      const petal = document.createElement('div');
      petal.className = 'flower-petal';
      petal.style.left = Math.random() * 100 + '%';
      petal.style.animationDelay = Math.random() * 5 + 's';
      petal.style.animationDuration = Math.random() * 10 + 10 + 's';
      document.querySelector('.vedic-background').appendChild(petal);
      setTimeout(() => petal.remove(), 15000);
    };

    const createSanskritText = () => {
      const text = document.createElement('div');
      text.className = 'sanskrit-text';
      text.textContent = sanskritTexts[Math.floor(Math.random() * sanskritTexts.length)];
      text.style.top = Math.random() * 80 + 10 + '%';
      text.style.fontSize = (Math.random() * 1 + 1.2) + 'rem';
      text.style.animationDuration = (Math.random() * 10 + 15) + 's';
      text.style.color = `rgba(${Math.floor(Math.random() * 100 + 100)}, ${Math.floor(Math.random() * 50 + 50)}, ${Math.floor(Math.random() * 50 + 20)}, 0.6)`;
      document.querySelector('.vedic-background').appendChild(text);
      setTimeout(() => text.remove(), 20000);
    };

    const clickRipple = (e) => {
      const ripple = document.createElement('div');
      ripple.style.position = 'fixed';
      ripple.style.left = e.clientX + 'px';
      ripple.style.top = e.clientY + 'px';
      ripple.style.width = '20px';
      ripple.style.height = '20px';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255, 215, 0, 0.8)';
      ripple.style.transform = 'translate(-50%, -50%)';
      ripple.style.pointerEvents = 'none';
      ripple.style.animation = 'clickRipple 1s ease-out forwards';
      ripple.style.zIndex = '1000';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1000);
    };

    const style = document.createElement('style');
    style.textContent = `
      @keyframes clickRipple {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(20); opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    const petalInterval = setInterval(createFlowerPetal, 2000);
    const textInterval = setInterval(createSanskritText, 8000);
    document.addEventListener('click', clickRipple);

    return () => {
      clearInterval(petalInterval);
      clearInterval(textInterval);
      document.removeEventListener('click', clickRipple);
    };
  }, []);

  return (
    <div className="vedic-background">
      {/* Static Elements */}
      <div className="sanskrit-text" style={{ top: '10%', fontSize: '2rem', animationDelay: '0s' }}>ॐ गं गणपतये नमः</div>
      <div className="sanskrit-text" style={{ top: '20%', fontSize: '1.5rem', animationDelay: '3s' }}>सर्वे भवन्तु सुखिनः</div>
      <div className="sanskrit-text" style={{ top: '30%', fontSize: '1.8rem', animationDelay: '6s' }}>वसुधैव कुटुम्बकम्</div>
      <div className="sanskrit-text" style={{ top: '40%', fontSize: '1.3rem', animationDelay: '9s' }}>अहिंसा परमो धर्मः</div>
      <div className="sanskrit-text" style={{ top: '50%', fontSize: '2.2rem', animationDelay: '12s' }}>सत्यमेव जयते</div>
      <div className="sanskrit-text" style={{ top: '60%', fontSize: '1.6rem', animationDelay: '15s' }}>श्री राम जय राम</div>
      <div className="sanskrit-text" style={{ top: '70%', fontSize: '1.4rem', animationDelay: '18s' }}>हरे कृष्ण हरे राम</div>
      <div className="sanskrit-text" style={{ top: '80%', fontSize: '1.9rem', animationDelay: '21s' }}>ॐ नमः शिवाय</div>

      {/* Add other animated decorative elements here (OM, lotus, etc.) */}

      <div className="content">
        <h1>🕉️ वैदिक पूजा सेवा 🕉️</h1>
        <p>
          भारतीय संस्कृति और वैदिक परंपरा के अनुसार सभी प्रकार की पूजा-पाठ सेवाएं। 
          हमारे अनुभवी पंडित जी द्वारा शास्त्रोक्त विधि-विधान के साथ आपके घर पर ही सम्पूर्ण पूजा सेवा। 
          सत्यम् शिवम् सुन्दरम् - सत्य, कल्याण और सुंदरता के साथ आपकी सभी मनोकामनाओं की पूर्ति।
        </p>
      </div>
    </div>
  );
};

export default VedicBackground;
