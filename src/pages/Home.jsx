import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Find the Perfect Office Space.<br />Build the Right Business Connections.</h1>
          <p>
            NCR Space Connect is a modern commercial real estate platform that connects businesses, 
            property owners, brokers, investors, startups, and professionals across Delhi-NCR.
          </p>
          <div className="hero-tags">
            <span><i className="fas fa-office"></i> Office Space</span>
            <span><i className="fas fa-briefcase"></i> Real Estate Jobs</span>
            <span><i className="fas fa-newspaper"></i> Property News</span>
            <span><i className="fas fa-handshake"></i> Business Networking</span>
          </div>
          <div className="hero-buttons">
            <Link to="/office-space" className="btn"><i className="fas fa-search"></i> Find Office Space</Link>
            <Link to="/contact" className="btn btn-outline"><i className="fas fa-upload"></i> Post Your Property</Link>
            <Link to="/jobs" className="btn btn-outline"><i className="fas fa-file-signature"></i> Post a Job</Link>
            <Link to="/contact" className="btn btn-outline"><i className="fas fa-users"></i> Join Community</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <p className="section-sub">
            NCR Space Connect is dedicated to simplifying commercial real estate by bringing together 
            office space listings, real estate professionals, business owners, developers, investors, 
            and tenants on one trusted platform.
          </p>
          <div className="about-grid">
            <div className="about-card">
              <h3><i className="fas fa-eye" style={{ color: '#2563eb', marginRight: '10px' }}></i>Our Vision</h3>
              <p>
                To become the most trusted commercial real estate platform in Delhi-NCR, empowering businesses 
                with verified information, quality workspaces, and valuable business connections.
              </p>
            </div>
            <div className="about-card">
              <h3><i className="fas fa-bullseye" style={{ color: '#2563eb', marginRight: '10px' }}></i>Our Mission</h3>
              <ul>
                <li><i className="fas fa-check-circle"></i> Connect businesses with suitable office spaces.</li>
                <li><i className="fas fa-check-circle"></i> Support commercial property owners.</li>
                <li><i className="fas fa-check-circle"></i> Promote real estate employment.</li>
                <li><i className="fas fa-check-circle"></i> Deliver reliable property news and insights.</li>
                <li><i className="fas fa-check-circle"></i> Build a strong professional real estate community.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="service-grid">
            <div className="service-card">
              <i className="fas fa-building"></i>
              <h4>Office Space Solutions</h4>
              <p>Find office spaces across Noida, Gurugram, Delhi, and more.</p>
              <div className="list-tags">
                <span>Fully Furnished</span><span>Managed Offices</span><span>Coworking</span>
                <span>Corporate Offices</span><span>Retail Shops</span><span>Warehouses</span>
              </div>
            </div>
            <div className="service-card">
              <i className="fas fa-briefcase"></i>
              <h4>Real Estate Jobs</h4>
              <p>Explore careers with leading developers & brokers.</p>
              <div className="list-tags">
                <span>Sales Executive</span><span>Leasing</span><span>BDM</span>
                <span>CRM</span><span>Telecaller</span><span>Property Consultant</span>
              </div>
            </div>
            <div className="service-card">
              <i className="fas fa-newspaper"></i>
              <h4>Property News</h4>
              <p>Daily updates: market trends, infrastructure, policy, investment.</p>
              <div className="list-tags">
                <span>Market Reports</span><span>Builder News</span><span>Policy</span>
                <span>Project Launches</span><span>Business Expansion</span>
              </div>
            </div>
            <div className="service-card">
              <i className="fas fa-handshake"></i>
              <h4>Owner & Tenant Support</h4>
              <p>Maintenance, facility management, repairs, utility issues, property updates.</p>
              <div className="list-tags">
                <span>Maintenance</span><span>Facility Mgmt</span><span>Repairs</span>
                <span>Tenant Assistance</span>
              </div>
            </div>
            <div className="service-card">
              <i className="fas fa-bullhorn"></i>
              <h4>Business Promotion</h4>
              <p>Promote projects, offices, builders, interior designers, architects & events.</p>
              <div className="list-tags">
                <span>Commercial Projects</span><span>Builders</span><span>Designers</span>
                <span>Consultants</span><span>Events</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why">
        <div className="container">
          <div className="grid-2col">
            <div>
              <h2 className="section-title">Why Choose NCR Space Connect?</h2>
              <ul className="why-list">
                <li><i className="fas fa-check-circle"></i> Verified Commercial Listings</li>
                <li><i className="fas fa-check-circle"></i> Daily Property News</li>
                <li><i className="fas fa-check-circle"></i> Office Space Experts</li>
                <li><i className="fas fa-check-circle"></i> Business Networking Platform</li>
                <li><i className="fas fa-check-circle"></i> Real Estate Career Opportunities</li>
                <li><i className="fas fa-check-circle"></i> Trusted Market Updates</li>
                <li><i className="fas fa-check-circle"></i> Professional Support</li>
                <li><i className="fas fa-check-circle"></i> Growing NCR Community</li>
              </ul>
            </div>
            <div>
              <h2 className="section-title">Who Can Join?</h2>
              <ul className="why-list">
                <li><i className="fas fa-user"></i> Property Owners</li>
                <li><i className="fas fa-user"></i> Business Owners</li>
                <li><i className="fas fa-user"></i> Startups</li>
                <li><i className="fas fa-user"></i> Builders & Developers</li>
                <li><i className="fas fa-user"></i> Real Estate Consultants</li>
                <li><i className="fas fa-user"></i> Brokers</li>
                <li><i className="fas fa-user"></i> Investors</li>
                <li><i className="fas fa-user"></i> Architects & Interior Designers</li>
                <li><i className="fas fa-user"></i> Facility Management</li>
                <li><i className="fas fa-user"></i> Job Seekers & Corporate Pros</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Listings Preview */}
      <section className="listings-preview">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between' }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <h3><i className="fas fa-map-pin" style={{ color: '#2563eb' }}></i> Office Listings</h3>
              <div className="preview-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px,1fr))' }}>
                <div className="preview-item">By City</div>
                <div className="preview-item">Budget</div>
                <div className="preview-item">Size</div>
                <div className="preview-item">Furnished</div>
                <div className="preview-item">Lease / Rent</div>
                <div className="preview-item">Coworking</div>
              </div>
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <h3><i className="fas fa-briefcase" style={{ color: '#2563eb' }}></i> Job Portal</h3>
              <div className="preview-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px,1fr))' }}>
                <div className="preview-item">Sales</div>
                <div className="preview-item">Marketing</div>
                <div className="preview-item">CRM</div>
                <div className="preview-item">Leasing</div>
                <div className="preview-item">Telecalling</div>
                <div className="preview-item">BDM</div>
              </div>
              <p style={{ marginTop: '12px', fontSize: '0.95rem' }}>
                <i className="fas fa-pen"></i> Employers: post jobs free or premium
              </p>
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <h3><i className="fas fa-blog" style={{ color: '#2563eb' }}></i> Blog & News</h3>
              <div className="preview-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px,1fr))' }}>
                <div className="preview-item">Market Reports</div>
                <div className="preview-item">Investment Advice</div>
                <div className="preview-item">Office Trends</div>
                <div className="preview-item">Startup Workspace</div>
                <div className="preview-item">Leasing Updates</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="container">
          <h2 className="section-title" style={{ color: 'white' }}>Contact Us</h2>
          <p className="section-sub" style={{ color: '#cbd5e1' }}>
            Commercial Real Estate | Office Space | Business Networking
          </p>
          <p style={{ maxWidth: '600px', marginBottom: '24px' }}>
            For Office Space, Property Promotion, Business Partnerships, News Coverage & Job Listings, 
            get in touch with our team. <br />
            <strong>Let's Build Better Business Connections Across NCR.</strong>
          </p>
          <Link to="/contact" className="btn"><i className="fas fa-envelope"></i> Get in Touch</Link>
        </div>
      </section>
    </>
  );
};

export default Home;