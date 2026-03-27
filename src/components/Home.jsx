import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
 

import image1 from '../assets/images/i1.jpg';
import image2 from '../assets/images/i2.jpg';
import image3 from '../assets/images/i3.jpg';
import image4 from '../assets/images/i4.jpg';
import image5 from '../assets/images/i5.jpg';
import image6 from '../assets/images/i6.jpg';
import image7 from '../assets/images/i7.jpg';
import image8 from '../assets/images/i8.jpg';
import image9 from '../assets/images/i9.jpg';

function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="nav-left">
            <div className="logo">Lensora</div>
            <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>PAGE</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>SHOP</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>PORTFOLIO</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>BLOG</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>ABOUT</a>
            </nav>
          </div>
          <div className="nav-right">
            <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
            <div className="nav-icons">
              <div className="search-bar">
                <input type="text" placeholder="Search products..." />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 2L3 9v13h18V9l-6-7z"></path>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                </svg>
              </div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge">NEW COLLECTION 2024</div>
              <h1>Capture Life's <span className="highlight">Best Moments</span></h1>
              <p>Professional cameras & accessories at unbeatable prices. Discover our curated selection of cutting-edge photography equipment.</p>
              <div className="hero-buttons">
                
                <button className="btn-secondary">EXPLORE MORE</button>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-image-container">
                <img src={image1} alt="Professional Camera"/>
                <div className="hero-image-glow"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-dot"></div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="categories">
        <div className="container">
          <div className="category-grid">
            <div className="category-card purple-blue">
              <div className="category-image">
                <img src={image2} alt="Lenses"/>
              </div>
              <div className="category-content">
                <h2>Professional cine<br/>Lens System</h2>
                <p>6K+ Full Frame For All</p>
                <button className="btn-secondary">READ MORE</button>
              </div>
            </div>
            
            <div className="category-card blue-green">
              <div className="category-image">
                <img src={image3} alt="Mirrorless Camera"/>
              </div>
              <div className="category-content">
                <h2>Mirrorless<br/>Reinvented.</h2>
                <p>Weekend Sale 20-40% off</p>
                <button className="btn-secondary">READ MORE</button>
              </div>
            </div>
            
            <div className="category-card orange-red">
              <div className="category-image">
                <img src={image4} alt="Cinema Camera"/>
              </div>
              <div className="category-content">
                <h2>Digital Cinema<br/>Camera</h2>
                <p>EOS C300 Mark II</p>
                <button className="btn-secondary">READ MORE</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <span className="trending">Trending Now</span>
            <h2>Featured Products</h2>
          </div>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-image">
                <img src={image5} alt="Product"/>
                <div className="color-dot"></div>
              </div>
              <div className="product-info">
                <h3>Mountain Fox - Vector Drop...</h3>
                
                <div className="price">$12.00</div>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">
                <img src={image6} alt="Product"/>
                <div className="color-dot"></div>
              </div>
              <div className="product-info">
                <h3>Canon VIXIA HF G50 FullHD...</h3>
              
                <div className="price">$12.00</div>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">
                <img src={image7} alt="Product"/>
                <div className="color-dot"></div>
              </div>
              <div className="product-info">
                <h3>Full Frame Mirrorless</h3>
              
                <div className="price">$12.00</div>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">
                <img src={image8} alt="Product"/>
                <div className="color-dot"></div>
              </div>
              <div className="product-info">
                <h3>ARRI 35mm T1.9 Master</h3>
                
                <div className="price">$12.00</div>
              </div>
            </div>
            
            <div className="product-card">
              <div className="product-image">
                <img src={image9} alt="Product"/>
                <div className="color-dot"></div>
              </div>
              <div className="product-info">
                <h3>Canon Cinema ID-C</h3>
                
                <div className="price">$12.00</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <h3>Newsletter Subscribe</h3>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email"/>
            <button>SUBMIT</button>
          </div>
        </div>
      </section>

      {/* Benefits */}
<section className="benefits">
  <div className="container">
    <div className="benefits-grid">
      
      <div className="benefit-item">
        <div className="benefit-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="3" width="15" height="13"></rect>
            <polygon points="16,8 20,8 23,11 23,16 16,16 16,8"></polygon>
            <circle cx="5.5" cy="18.5" r="2.5"></circle>
            <circle cx="18.5" cy="18.5" r="2.5"></circle>
          </svg>
        </div>
        <h3>Free Shipping</h3>
      </div>
      
      <div className="benefit-item">
        <div className="benefit-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="1" x2="12" y2="23"></line>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
          </svg>
        </div>
        <h3>Money Guarantee</h3>
      </div>
      
      <div className="benefit-item">
        <div className="benefit-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </div>
        <h3>Customer Support</h3>
      </div>
      
      <div className="benefit-item">
        <div className="benefit-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"></path>
          </svg>
        </div>
        <h3>Member Discount</h3>
      </div>

    </div>
  </div>
</section>

      
         {/* Footer */}
<footer className="footer">
  <div className="container">
    <div className="footer-content">
      
      {/* Top Section with Brand */}
      <div className="footer-top">
        <div className="footer-brand">
          <h3>Lensora</h3>
          <p>Capturing moments, creating memories. Your premier destination for professional photography equipment.</p>
          
          <div className="social-icons-modern">
            <div className="social-icon-wrapper facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.667 1.115-1.667h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </div>
            <div className="social-icon-wrapper twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </div>
            <div className="social-icon-wrapper instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12 6.33a4 4 0 0 1-4 5.04V12a4 4 0 0 1 4 4.63v1.04A4 4 0 0 1 16 11.37z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <div className="social-icon-wrapper youtube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="footer-contact">
          <h4>Get in Touch</h4>
          <div className="contact-info">
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>91 9360814468</span>
            </div>
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span>lensora@gamil.com</span>
            </div>
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>12/765 valluvar street,padi,chennai</span>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="footer-divider"></div>

      {/* Middle Section with Links */}
      <div className="footer-middle">
        <div className="footer-column">
          <h5>Quick Links</h5>
          <ul>
            <li><a href="#">About Lensora</a></li>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press Kit</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h5>Products</h5>
          <ul>
            <li><a href="#">DSLR Cameras</a></li>
            <li><a href="#">Mirrorless Cameras</a></li>
            <li><a href="#">Lenses & Accessories</a></li>
            <li><a href="#">Lighting Equipment</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h5>Customer Care</h5>
          <ul>
            <li><a href="#">Contact Support</a></li>
            <li><a href="#">Shipping & Delivery</a></li>
            <li><a href="#">Returns & Exchanges</a></li>
            <li><a href="#">Warranty Information</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h5>Legal</h5>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">Accessibility</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <p>&copy; 2024 Lensora. All rights reserved. Crafted with passion for photography.</p>
        </div>
        
            </div>
          </div>
        </div>
      
</footer>     
     </>
   );
 }

export default Home;