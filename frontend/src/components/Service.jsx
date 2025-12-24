import React, { useEffect } from 'react';
import '../index.css'; 

export default function Services() {
  useEffect(() => {
    const createParticle = (card) => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 2 + 's';
      card.appendChild(particle);
      setTimeout(() => particle.remove(), 4000);
    };

    const cards = document.querySelectorAll('.services-section .service-card');

    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        for (let i = 0; i < 5; i++) {
          setTimeout(() => createParticle(card), i * 200);
        }
      });

      const icon = card.querySelector('.service-icon');
      card.addEventListener('mouseenter', () => {
        icon.style.filter = 'brightness(1.3) drop-shadow(0 0 20px rgba(255,255,255,0.8))';
      });
      card.addEventListener('mouseleave', () => {
        icon.style.filter = 'none';
      });

      card.addEventListener('click', function (e) {
        const ripple = document.createElement('div');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(255,255,255,0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s ease-out;
          pointer-events: none;
        `;

        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });

    const interval = setInterval(() => {
      const cards = document.querySelectorAll('.services-section .service-card');
      const randomCard = cards[Math.floor(Math.random() * cards.length)];
      if (Math.random() > 0.7) {
        createParticle(randomCard);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="services-section" id="services">
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>

      <div className="container">
        <h2 className="title">हमारी सेवाएं</h2>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="texture-overlay"></div>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    icon: '🙏',
    title: 'गृह प्रवेश पूजा',
    description: 'नए घर में प्रवेश के लिए शुभ मुहूर्त में गृह प्रवेश पूजा का आयोजन करें और घर में शुख-समृद्धि लाएं।',
  },
  {
    icon: '💍',
    title: 'विवाह संस्कार',
    description: 'पारंपरिक विधि-विधान के साथ विवाह संस्कार कराएं। अनुभवी पंडित जी द्वारा सभी रीति-रिवाज का पालन।',
  },
  {
    icon: '🔥',
    title: 'हवन यज्ञ',
    description: 'विभिन्न प्रकार के हवन और यज्ञ का आयोजन करें। सभी आवश्यक सामग्री और मंत्रोच्चारण के साथ।',
  },
  {
    icon: '🌙',
    title: 'त्योहारी पूजा',
    description: 'दीवाली, दुर्गा पूजा, गणेश चतुर्थी जैसे त्योहारों के लिए विशेष पूजा का आयोजन करें।',
  },
  {
    icon: '👶',
    title: 'नामकरण संस्कार',
    description: 'नवजात शिशु के नामकरण संस्कार को वैदिक विधि से संपन्न कराएं और बच्चे के उज्ज्वल भविष्य की कामना करें।',
  },
  {
    icon: '🕊️',
    title: 'श्राद्ध पक्ष',
    description: 'पितृ पक्ष के दौरान श्राद्ध कर्म का आयोजन करें और अपने पूर्वजों को श्रद्धांजलि अर्पित करें।',
  },
];
