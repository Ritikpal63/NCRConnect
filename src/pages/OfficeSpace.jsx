import React from 'react';

const OfficeSpace = () => {
  const properties = [
    {
      id: 1,
      title: 'Premium Corporate Office',
      location: 'Sector 62, Noida',
      price: '₹1,20,000/mo',
      tags: ['Fully Furnished', '1500 sq.ft', 'For Rent'],
      icon: 'fa-building'
    },
    {
      id: 2,
      title: 'Retail Shop - Prime Location',
      location: 'Connaught Place, Delhi',
      price: '₹2,50,000/mo',
      tags: ['Retail', '800 sq.ft', 'For Rent'],
      icon: 'fa-store'
    },
    {
      id: 3,
      title: 'Modern Coworking Space',
      location: 'Cyber City, Gurugram',
      price: '₹45,000/mo',
      tags: ['Coworking', 'Flexible', 'For Rent'],
      icon: 'fa-users'
    },
    {
      id: 4,
      title: 'Industrial Warehouse Space',
      location: 'Ghaziabad Industrial Area',
      price: '₹85,000/mo',
      tags: ['Warehouse', '5000 sq.ft', 'For Rent'],
      icon: 'fa-warehouse'
    },
    {
      id: 5,
      title: 'Business Center - IT Park',
      location: 'Sector 134, Noida',
      price: '₹1,80,000/mo',
      tags: ['Managed Office', '2000 sq.ft', 'For Lease'],
      icon: 'fa-building'
    },
    {
      id: 6,
      title: 'Commercial Floor - Mall',
      location: 'Faridabad',
      price: '₹3,00,000/mo',
      tags: ['Retail', '1200 sq.ft', 'For Rent'],
      icon: 'fa-store-alt'
    }
  ];

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Office Space Solutions</h1>
          <p>Browse commercial properties across Delhi-NCR. Find your perfect workspace.</p>
        </div>
      </div>

      <section className="content-section" style={{ padding: '60px 0' }}>
        <div className="container">
          {/* Filter Section */}
          <div className="filter-section">
            <h3 style={{ marginBottom: '16px' }}><i className="fas fa-sliders-h"></i> Filter Properties</h3>
            <div className="filter-grid">
              <div className="filter-item">
                <label>City</label>
                <select>
                  <option>All Cities</option>
                  <option>Noida</option>
                  <option>Gurugram</option>
                  <option>Delhi</option>
                  <option>Ghaziabad</option>
                  <option>Faridabad</option>
                </select>
              </div>
              <div className="filter-item">
                <label>Budget</label>
                <select>
                  <option>Any Budget</option>
                  <option>₹10,000 - ₹50,000</option>
                  <option>₹50,000 - ₹1,00,000</option>
                  <option>₹1,00,000+</option>
                </select>
              </div>
              <div className="filter-item">
                <label>Size</label>
                <select>
                  <option>Any Size</option>
                  <option>100-500 sq.ft</option>
                  <option>500-1000 sq.ft</option>
                  <option>1000-2000 sq.ft</option>
                  <option>2000+ sq.ft</option>
                </select>
              </div>
              <div className="filter-item">
                <label>Type</label>
                <select>
                  <option>All Types</option>
                  <option>Fully Furnished</option>
                  <option>Managed Office</option>
                  <option>Coworking</option>
                  <option>Corporate Office</option>
                  <option>Retail Shop</option>
                </select>
              </div>
              <div className="filter-item">
                <label>Status</label>
                <select>
                  <option>All Status</option>
                  <option>For Rent</option>
                  <option>For Sale</option>
                  <option>For Lease</option>
                </select>
              </div>
              <div className="filter-item" style={{ display: 'flex', alignItems: 'flex-end' }}>
                <a href="#" className="btn" style={{ width: '100%', textAlign: 'center' }}>
                  <i className="fas fa-search"></i> Search
                </a>
              </div>
            </div>
          </div>

          {/* Property Grid */}
          <div className="property-grid">
            {properties.map(property => (
              <div className="property-card" key={property.id}>
                <div className="property-image">
                  <i className={`fas ${property.icon}`}></i>
                </div>
                <div className="property-details">
                  <h3>{property.title}</h3>
                  <div className="location">
                    <i className="fas fa-map-marker-alt"></i> {property.location}
                  </div>
                  <div className="price">{property.price}</div>
                  <div className="tags">
                    {property.tags.map((tag, index) => (
                      <span key={index}>{tag}</span>
                    ))}
                  </div>
                  <a href="#" className="btn">View Details</a>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <p style={{ color: '#64748b', marginBottom: '16px' }}>Showing 6 of 50+ properties available</p>
            <a href="#" className="btn">Load More Properties</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default OfficeSpace;