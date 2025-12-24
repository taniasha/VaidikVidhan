import React, { useEffect, useState } from 'react';
import '../index.css'; 
import { toast } from 'react-toastify';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    address: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);



  useEffect(() => {
    const dateInput = document.getElementById('date');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch('http://localhost:5000/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (response.ok) {
       toast.success('🙏 बुकिंग सफलतापूर्वक दर्ज हो गई!');
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setIsSubmitting(false);
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: '',
          date: '',
          address: '',
          message: ''
        });
      }, 2000);
    } else {
       toast.error(data.error || '❌ बुकिंग असफल रही');
      // alert(data.error || 'Booking failed');
      setIsSubmitting(false);
    }

  } catch (error) {
    console.error('Booking error:', error);
    toast.error('⚠️ सर्वर त्रुटि! कृपया बाद में प्रयास करें।');
    setIsSubmitting(false);
  }
};


  return (
    <section id="booking" className="booking">
      <div className={`container ${submitSuccess ? 'success-animation' : ''}`}>
        <div className="booking-header">
          <h2>पूजा बुक करें</h2>
          <p>आसान और सुरक्षित बुकिंग</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Name */}
            <div className="form-group">
              <label htmlFor="name">नाम <span className="required">*</span></label>
              <input type="text" id="name" name="name" required placeholder="अपना पूरा नाम दर्ज करें"
                value={formData.name} onChange={handleChange} />
            </div>

            {/* Phone & Email */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">मोबाइल नंबर <span className="required">*</span></label>
                <input type="tel" id="phone" name="phone" required placeholder="10 अंकों का मोबाइल नंबर"
                  value={formData.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="email">ईमेल</label>
                <input type="email" id="email" name="email" placeholder="आपका ईमेल पता"
                  value={formData.email} onChange={handleChange} />
              </div>
            </div>

            {/* Service & Date */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="service">सेवा का चयन करें <span className="required">*</span></label>
                <select id="service" name="service" required value={formData.service} onChange={handleChange}>
                  <option value="">सेवा चुनें</option>
                  <option value="griha-pravesh">गृह प्रवेश पूजा</option>
                  <option value="wedding">विवाह संस्कार</option>
                  <option value="havan">हवन यज्ञ</option>
                  <option value="festival">त्योहारी पूजा</option>
                  <option value="namkaran">नामकरण संस्कार</option>
                  <option value="shradh">श्राद्ध पक्ष</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">पसंदीदा तारीख</label>
                <input type="date" id="date" name="date"
                  value={formData.date} onChange={handleChange} />
              </div>
            </div>

            {/* Address */}
            <div className="form-group">
              <label htmlFor="address">पता</label>
              <textarea id="address" name="address" rows="2" placeholder="पूरा पता लिखें जहाँ पूजा करानी है"
                value={formData.address} onChange={handleChange}></textarea>
            </div>

            {/* Additional Info */}
            <div className="form-group">
              <label htmlFor="message">अतिरिक्त जानकारी</label>
              <textarea id="message" name="message" rows="2" placeholder="कोई विशेष आवश्यकता या जानकारी साझा करें"
                value={formData.message} onChange={handleChange}></textarea>
            </div>
          </div>

          <button type="submit" className="submit-btn" onChange={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? '⏳ प्रोसेसिंग...' : submitSuccess ? '✅ बुकिंग सफल!' : '🙏 बुकिंग करें'}
          </button>
        </form>
      </div>
    </section>
  );
}
