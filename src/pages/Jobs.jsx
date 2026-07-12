import React from 'react';

const Jobs = () => {
  const jobs = [
    {
      id: 1,
      title: 'Senior Sales Executive',
      company: 'Excel Realty Group',
      location: 'Noida',
      type: 'Full-time',
      salary: '₹4-6 LPA',
      tags: ['Sales', '3+ Years', 'Immediate']
    },
    {
      id: 2,
      title: 'Leasing Executive',
      company: 'Capital Developers',
      location: 'Gurugram',
      type: 'Full-time',
      salary: '₹3-5 LPA',
      tags: ['Leasing', '2+ Years', 'Commercial']
    },
    {
      id: 3,
      title: 'Business Development Manager',
      company: 'NCR Property Consultants',
      location: 'Delhi',
      type: 'Full-time',
      salary: '₹6-8 LPA',
      tags: ['BDM', '5+ Years', 'Leadership']
    },
    {
      id: 4,
      title: 'CRM Executive',
      company: 'Space Hub Realty',
      location: 'Noida',
      type: 'Full-time',
      salary: '₹2.5-3.5 LPA',
      tags: ['CRM', '1+ Years', 'Client Relations']
    },
    {
      id: 5,
      title: 'Telecaller - Real Estate',
      company: 'Dream Homes Realty',
      location: 'Ghaziabad',
      type: 'Full-time',
      salary: '₹2-3 LPA',
      tags: ['Telecalling', '0-2 Years', 'Lead Generation']
    },
    {
      id: 6,
      title: 'Property Consultant',
      company: 'Apex Real Estate',
      location: 'Faridabad',
      type: 'Full-time',
      salary: '₹3-4 LPA',
      tags: ['Consultant', '2+ Years', 'Client Advisory']
    }
  ];

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Real Estate Jobs</h1>
          <p>Find opportunities in sales, marketing, leasing, and more. Post your resume or job vacancy.</p>
        </div>
      </div>

      <section className="content-section" style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="grid-2col">
            {/* Job Listings */}
            <div>
              <h3 style={{ marginBottom: '20px' }}>
                <i className="fas fa-briefcase" style={{ color: '#2563eb' }}></i> Latest Job Openings
              </h3>
              
              {jobs.map(job => (
                <div className="job-card" key={job.id}>
                  <h3>{job.title}</h3>
                  <div className="company">{job.company}</div>
                  <div className="meta">
                    <span><i className="fas fa-map-marker-alt"></i> {job.location}</span>
                    <span><i className="fas fa-clock"></i> {job.type}</span>
                    <span><i className="fas fa-money-bill"></i> {job.salary}</span>
                  </div>
                  <div className="tags">
                    {job.tags.map((tag, index) => (
                      <span key={index}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}

              <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <a href="#" className="btn">Load More Jobs</a>
              </div>
            </div>

            {/* Employer Section */}
            <div>
              <div className="employer-section">
                <h3><i className="fas fa-building" style={{ color: '#2563eb' }}></i> For Employers</h3>
                <p style={{ marginBottom: '16px' }}>
                  Post your vacancies and connect with talented professionals. Choose from free or premium hiring packages.
                </p>
                <ul>
                  <li><i className="fas fa-check-circle"></i> Free job posting</li>
                  <li><i className="fas fa-check-circle"></i> Premium highlighted listings</li>
                  <li><i className="fas fa-check-circle"></i> Access to candidate database</li>
                  <li><i className="fas fa-check-circle"></i> Employer branding solutions</li>
                  <li><i className="fas fa-check-circle"></i> Interview scheduling tools</li>
                </ul>
                <a href="#" className="btn" style={{ marginTop: '20px', width: '100%', textAlign: 'center' }}>
                  <i className="fas fa-upload"></i> Post a Job
                </a>
              </div>

              <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', marginTop: '20px' }}>
                <h4><i className="fas fa-user-graduate" style={{ color: '#2563eb' }}></i> For Job Seekers</h4>
                <p style={{ margin: '12px 0', color: '#475569' }}>
                  Create your profile and get matched with the best opportunities in commercial real estate.
                </p>
                <ul style={{ listStyle: 'none' }}>
                  <li style={{ padding: '6px 0' }}>
                    <i className="fas fa-check-circle" style={{ color: '#2563eb' }}></i> Upload your resume
                  </li>
                  <li style={{ padding: '6px 0' }}>
                    <i className="fas fa-check-circle" style={{ color: '#2563eb' }}></i> Get job alerts
                  </li>
                  <li style={{ padding: '6px 0' }}>
                    <i className="fas fa-check-circle" style={{ color: '#2563eb' }}></i> Apply directly to companies
                  </li>
                </ul>
                <a href="#" className="btn" style={{ marginTop: '12px', width: '100%', textAlign: 'center' }}>
                  <i className="fas fa-upload"></i> Upload Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Jobs;