import React from 'react';

const Contact = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch for office space, property promotion, partnerships, news coverage, or job listings.</p>
        </div>
      </div>

      <section className="content-section" style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h3>NCR Space Connect</h3>
              <p className="subtitle">Commercial Real Estate | Office Space | Business Networking</p>
              
              <div className="info-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Address</strong><br />Delhi-NCR, India
                </div>
              </div>
              
              <div className="info-item">
                <i className="fas fa-phone"></i>
                <div>
                  <strong>Phone</strong><br />+91 98765 43210
                </div>
              </div>
              
              <div className="info-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <strong>Email</strong><br />info@ncrspaceconnect.in
                </div>
              </div>
              
              <div className="info-item">
                <i className="fas fa-globe"></i>
                <div>
                  <strong>Website</strong><br />www.ncrspaceconnect.in
                </div>
              </div>
              
              <div className="info-item">
                <i className="fas fa-clock"></i>
                <div>
                  <strong>Business Hours</strong><br />Mon-Fri: 9:00 AM - 6:00 PM
                </div>
              </div>

              <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                <a href="#" style={{ background: '#0b1a2b', color: 'white', padding: '10px 16px', borderRadius: '12px', textDecoration: 'none' }}>
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#" style={{ background: '#0b1a2b', color: 'white', padding: '10px 16px', borderRadius: '12px', textDecoration: 'none' }}>
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" style={{ background: '#0b1a2b', color: 'white', padding: '10px 16px', borderRadius: '12px', textDecoration: 'none' }}>
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="#" style={{ background: '#0b1a2b', color: 'white', padding: '10px 16px', borderRadius: '12px', textDecoration: 'none' }}>
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form">
              <h3>Send Us a Message</h3>
              <form>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Enter your full name" required />
                </div>
                
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" placeholder="Enter your email" required />
                </div>
                
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="Enter your phone number" />
                </div>
                
                <div className="form-group">
                  <label>Subject *</label>
                  <select required>
                    <option value="">Select a subject</option>
                    <option>Office Space Inquiry</option>
                    <option>Property Promotion</option>
                    <option>Business Partnership</option>
                    <option>Job Listing</option>
                    <option>News Coverage</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Message *</label>
                  <textarea placeholder="Tell us how we can help you..." required></textarea>
                </div>
                
                <button type="submit" className="btn">
                  <i className="fas fa-paper-plane"></i> Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Map Section */}
          <div className="map-section">
            <i className="fas fa-map-marked-alt"></i>
            <h3>Visit Our Office</h3>
            <p>We're located in the heart of Delhi-NCR. Schedule a visit to discuss your commercial real estate needs.</p>
            <div style={{ 
              marginTop: '16px', 
              background: '#e2e8f0', 
              height: '200px', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: '#94a3b8', 
              fontSize: '1.2rem' 
            }}>
              <i className="fas fa-map" style={{ fontSize: '3rem', marginRight: '12px' }}></i> Interactive Map
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;