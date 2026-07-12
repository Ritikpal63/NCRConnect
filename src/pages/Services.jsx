import React from 'react';

const Services = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>End-to-end solutions for commercial real estate and business networking.</p>
        </div>
      </div>

      <section className="content-section" style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="service-grid">
            <div className="service-card">
              <i className="fas fa-building"></i>
              <h3>Office Space Solutions</h3>
              <p>Find office spaces across Noida, Greater Noida, Delhi, Gurugram, Ghaziabad, Faridabad, and other NCR locations.</p>
              <ul>
                <li><i className="fas fa-check"></i> Fully Furnished Offices</li>
                <li><i className="fas fa-check"></i> Managed Office Spaces</li>
                <li><i className="fas fa-check"></i> Coworking Spaces</li>
                <li><i className="fas fa-check"></i> Corporate Offices</li>
                <li><i className="fas fa-check"></i> Retail Shops</li>
                <li><i className="fas fa-check"></i> Commercial Floors</li>
                <li><i className="fas fa-check"></i> Business Centers</li>
                <li><i className="fas fa-check"></i> Warehouses & Industrial Spaces</li>
              </ul>
            </div>

            <div className="service-card">
              <i className="fas fa-briefcase"></i>
              <h3>Real Estate Jobs</h3>
              <p>Explore career opportunities from leading developers, brokers, consultants, and commercial real estate companies.</p>
              <ul>
                <li><i className="fas fa-check"></i> Sales Executive</li>
                <li><i className="fas fa-check"></i> Leasing Executive</li>
                <li><i className="fas fa-check"></i> Business Development Manager</li>
                <li><i className="fas fa-check"></i> CRM Executive</li>
                <li><i className="fas fa-check"></i> Telecaller</li>
                <li><i className="fas fa-check"></i> Property Consultant</li>
                <li><i className="fas fa-check"></i> Marketing Executive</li>
                <li><i className="fas fa-check"></i> Back Office Executive</li>
                <li><i className="fas fa-check"></i> Relationship Manager</li>
              </ul>
              <p style={{ marginTop: '12px', fontWeight: '500' }}>
                <i className="fas fa-upload"></i> Employers can post vacancies and connect with talented professionals.
              </p>
            </div>

            <div className="service-card">
              <i className="fas fa-newspaper"></i>
              <h3>Property News</h3>
              <p>Get daily updates on the commercial real estate market and infrastructure developments.</p>
              <ul>
                <li><i className="fas fa-check"></i> Commercial Property Market</li>
                <li><i className="fas fa-check"></i> Builder & Developer News</li>
                <li><i className="fas fa-check"></i> Infrastructure Developments</li>
                <li><i className="fas fa-check"></i> Government Policies</li>
                <li><i className="fas fa-check"></i> Investment Opportunities</li>
                <li><i className="fas fa-check"></i> Market Trends</li>
                <li><i className="fas fa-check"></i> Project Launches</li>
                <li><i className="fas fa-check"></i> Business Expansion News</li>
              </ul>
            </div>

            <div className="service-card">
              <i className="fas fa-handshake"></i>
              <h3>Owner & Tenant Support</h3>
              <p>Helping property owners and tenants resolve operational challenges efficiently.</p>
              <ul>
                <li><i className="fas fa-check"></i> Maintenance Coordination</li>
                <li><i className="fas fa-check"></i> Facility Management</li>
                <li><i className="fas fa-check"></i> Office Repairs</li>
                <li><i className="fas fa-check"></i> Utility Issues</li>
                <li><i className="fas fa-check"></i> Building Services</li>
                <li><i className="fas fa-check"></i> Tenant Assistance</li>
                <li><i className="fas fa-check"></i> Property Management Updates</li>
              </ul>
            </div>

            <div className="service-card">
              <i className="fas fa-bullhorn"></i>
              <h3>Business Promotion</h3>
              <p>Promote your commercial real estate business and services to a wider audience.</p>
              <ul>
                <li><i className="fas fa-check"></i> Commercial Projects</li>
                <li><i className="fas fa-check"></i> Office Spaces</li>
                <li><i className="fas fa-check"></i> Real Estate Companies</li>
                <li><i className="fas fa-check"></i> Builders & Developers</li>
                <li><i className="fas fa-check"></i> Interior Designers</li>
                <li><i className="fas fa-check"></i> Architects</li>
                <li><i className="fas fa-check"></i> Property Consultants</li>
                <li><i className="fas fa-check"></i> Business Events</li>
              </ul>
            </div>

            <div className="service-card">
              <i className="fas fa-network-wired"></i>
              <h3>Business Networking</h3>
              <p>Connect with industry professionals, investors, startups, and corporate leaders.</p>
              <ul>
                <li><i className="fas fa-check"></i> Networking Events</li>
                <li><i className="fas fa-check"></i> Webinars & Seminars</li>
                <li><i className="fas fa-check"></i> Exclusive Meetups</li>
                <li><i className="fas fa-check"></i> Industry Partnerships</li>
                <li><i className="fas fa-check"></i> Investor Connections</li>
                <li><i className="fas fa-check"></i> Startup Ecosystem Access</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <div className="featured-section">
        <div className="container">
          <h2 style={{ marginBottom: '30px' }}>Why Choose Our Services?</h2>
          <div className="featured-grid">
            <div className="featured-item">
              <i className="fas fa-check-circle" style={{ color: '#2563eb', fontSize: '1.8rem' }}></i>
              <h4>Verified Listings</h4>
              <p>All properties and listings are verified for authenticity and accuracy.</p>
            </div>
            <div className="featured-item">
              <i className="fas fa-clock" style={{ color: '#2563eb', fontSize: '1.8rem' }}></i>
              <h4>Daily Updates</h4>
              <p>Stay informed with daily property news, market trends, and new listings.</p>
            </div>
            <div className="featured-item">
              <i className="fas fa-users" style={{ color: '#2563eb', fontSize: '1.8rem' }}></i>
              <h4>Expert Network</h4>
              <p>Connect with experienced real estate professionals and consultants.</p>
            </div>
            <div className="featured-item">
              <i className="fas fa-headset" style={{ color: '#2563eb', fontSize: '1.8rem' }}></i>
              <h4>Dedicated Support</h4>
              <p>Our team provides personalized assistance for all your real estate needs.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;