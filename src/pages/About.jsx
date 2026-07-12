import React from 'react';

const About = () => {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>About NCR Space Connect</h1>
          <p>Your trusted partner for commercial real estate in Delhi-NCR since 2020.</p>
        </div>
      </div>

      <section className="content-section" style={{ padding: '60px 0' }}>
        <div className="container">
          {/* Stats */}
          <div className="stats">
            <div className="stat-item">
              <div className="number">500+</div>
              <div className="label">Properties Listed</div>
            </div>
            <div className="stat-item">
              <div className="number">200+</div>
              <div className="label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="number">50+</div>
              <div className="label">Partner Developers</div>
            </div>
            <div className="stat-item">
              <div className="number">1000+</div>
              <div className="label">Job Seekers Connected</div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="about-grid">
            <div className="about-card">
              <h3><i className="fas fa-eye" style={{ color: '#2563eb', marginRight: '10px' }}></i>Our Vision</h3>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
                To become the most trusted commercial real estate platform in Delhi-NCR, empowering businesses 
                with verified information, quality workspaces, and valuable business connections.
              </p>
              <p style={{ marginTop: '16px', color: '#475569' }}>
                We envision a transparent, efficient, and connected real estate ecosystem where every business 
                finds its perfect space and every professional builds meaningful relationships.
              </p>
            </div>
            <div className="about-card">
              <h3><i className="fas fa-bullseye" style={{ color: '#2563eb', marginRight: '10px' }}></i>Our Mission</h3>
              <ul>
                <li><i className="fas fa-check-circle"></i> Connect businesses with suitable office spaces.</li>
                <li><i className="fas fa-check-circle"></i> Support commercial property owners with visibility.</li>
                <li><i className="fas fa-check-circle"></i> Promote real estate employment and career growth.</li>
                <li><i className="fas fa-check-circle"></i> Deliver reliable property news and market insights.</li>
                <li><i className="fas fa-check-circle"></i> Build a strong professional real estate community.</li>
                <li><i className="fas fa-check-circle"></i> Foster innovation in commercial real estate.</li>
              </ul>
            </div>
          </div>

          {/* Why Section */}
          <div style={{ background: '#f1f5f9', padding: '40px', borderRadius: '24px', marginTop: '20px' }}>
            <h3>Why NCR Space Connect?</h3>
            <p style={{ marginTop: '12px', fontSize: '1.05rem', lineHeight: '1.7' }}>
              Delhi-NCR is a hub of business activity, but finding the right commercial space or professional 
              connection can be challenging. NCR Space Connect bridges the gap by providing a single platform 
              for listings, jobs, news, and networking. We are committed to making commercial real estate 
              simple, transparent, and accessible for everyone.
            </p>
          </div>

          {/* Team */}
          <h3 style={{ marginTop: '50px' }}>Meet Our Team</h3>
          <div className="team-grid">
            <div className="team-card">
              <i className="fas fa-user-circle"></i>
              <h4>Rahul Sharma</h4>
              <p>Founder & CEO</p>
            </div>
            <div className="team-card">
              <i className="fas fa-user-circle"></i>
              <h4>Priya Patel</h4>
              <p>Head of Operations</p>
            </div>
            <div className="team-card">
              <i className="fas fa-user-circle"></i>
              <h4>Amit Singh</h4>
              <p>Real Estate Consultant</p>
            </div>
            <div className="team-card">
              <i className="fas fa-user-circle"></i>
              <h4>Neha Gupta</h4>
              <p>Marketing Director</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;