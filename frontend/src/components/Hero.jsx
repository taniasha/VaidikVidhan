import React from 'react'
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <>
   
           
            <div className="scrolling-section" style={{margin:'5.5rem 0px 0.5rem 0px', backgroundColor: 'chocolate', color:'azure', fontWeight: '900', fontSize: '20px'}} >
                    <div className="scrolling-text">
                    <Link to="/" style={{textDecoration: 'none', color:'azure'}}>🙏 Welcome to Vaidikvidhan! 🕉️ Your trusted site for pooja services. 🔔✨&nbsp;&nbsp;&nbsp;</Link>
                    {/* <!-- 🙏 Welcome to Vaidikvidhan! 🕉️ Your trusted site for pooja services. 🔔✨ --> */}
                </div>
            </div>

             {/* <!-- Enhanced Hero Section --> */}
            <section className="hero">
                    
                    {/* <!-- Sacred Geometry Background --> */}
                    <div class="sacred-geometry"></div>
                    
                    {/* <!-- Divine Light Rays --> */}
                    <div className="divine-rays"></div>
                                     
                    {/* <!-- Floating Om Symbols --> */}
                    <div className="om-symbol">🕉️</div>
                    <div className="om-symbol">🕉️</div>
                    <div className="om-symbol">🕉️</div>
                    <div className="om-symbol">🕉️</div>
                    <div className="om-symbol">🕉️</div>
                    <div className="om-symbol">🕉️</div>
            
                    {/* <!-- Lotus Petals Container --> */}
                    <div className="lotus-container" id="lotusContainer"></div>
                    
                    {/* <!-- Mystical Particles Container --> */}
                    <div className="particles-container" id="particlesContainer"></div>
            
                    {/* <!-- Hero Content --> */}
                     <div className="hero-sections">
                    <div class="hero-content">
                        {/* <!-- <section id="home" class="home"> --> */}
                        <h1>वैदिक विधान में आपका स्वागत है</h1>
                        <p>प्रमाणित पंडितों द्वारा सभी धार्मिक अनुष्ठान और पूजा सेवाएं ऑनलाइन बुक करें। सनातन धर्म की परंपराओं का सम्मान करते हुए आपकी आध्यात्मिक आवश्यकताओं को पूरा करें।</p>
                        <div class="hero-buttons">
                            <Link to="/service" class="btn btn-primary big-btn">सेवाएं देखें</Link>
                            <Link to="/booking" class="btn btn-secondary big-btn">तुरंत बुक करें</Link>
                        </div>
                    </div>
                    </div>
                
            
                {/* <!-- products --> */}
                <div class="container" style={{ width: '100vw', marginTop: '70px', marginBottom: '70px' }}>
                    
                    <div class="row" >
                
                        <div class="col-lg-6 col-md-6 col-sm-12" style={{alignItems: 'center',justifyContent: 'center',display: 'flex',marginBottom: '10px'}}
>
                            <div class="card card-3d" style={{width: '18rem'}}>
                                <div className="card-3d-inner">
                                <div class="img-hover-zoom">
                                <img src="https://vaidikvidhan.com/wp-content/uploads/2025/04/qzvoztvn_wamidHBgMOTE5Mzk5NjcyODQ5FQIAEhgUM0YwMjQ4NkJENzM2MTA5RkZCNjYA-1.png" class="card-img-top" width="100%" alt="..."/>
                                </div>
                                <div class="card-body">
                                <h5 class="card-title" style={{fontSize: '20px', fontWeight: '900'}}>Amethyst Band</h5>
                                <p class="card-text" style={{fontSize: '14px' }}>Amethyst Band
                                        Calm the Mind. Elevate Intuition. Embrace Spiritual Clarity.Revered as the “Stone of Calm,”
                                        </p>
                                        <p class="card-price">₹799.00</p>
                                        <Link to="/shop" class="btn big-btn" id="" style={{display: 'flex',justifyContent: 'center',backgroundColor: 'rgba(237, 157, 8, 0.726)',padding: '5px'}}>Show More</Link>
                                </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-lg-6 col-md-6 col-sm-12"  style={{ alignItems: 'center', justifyContent: 'center', display: 'flex', marginBottom: '10px' }}>
                            <div class="card card-3d" style={{width: '18rem', marginTop:'20px'}}>
                                <div className="card-3d-inner">
                                    <div class="img-hover-zoom">
                                        <img src="https://vaidikvidhan.com/wp-content/uploads/2025/04/ckdaszqk_wamidHBgMOTE5Mzk5NjcyODQ5FQIAEhgUM0YzOURBNjBBNTc2RTZFNURFQkIA-1536x1024.png" class="card-img-top" width="100%" alt="..."/>
                                    </div>
                                    <div class="card-body">
                                    <h5 class="card-title" style={{fontSize: '20px', fontWeight: '900'}}>Annapurna Ashtdhaan Pyramid</h5>
                                    <p class="card-text" style={{fontSize: '14px'}}>Annapurna Ashtdhaan Pyramid
                                        Invoke the Eight Blessings. Elevate Prosperity. 
                                            </p>
                                            <p class="card-price">₹1,299.00</p>
                                        <Link to="/shop" class="btn big-btn" id="" style={{display: 'flex',justifyContent: 'center',backgroundColor: 'rgba(237, 157, 8, 0.726)',padding: '5px'}}>Show More</Link>
                                    </div>
                                </div>
                            </div>
                        </div> 
                    </div>
                    
                    </div>
                </section>
    </>
  )
}
