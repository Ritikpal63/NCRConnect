import React from 'react';

const News = () => {
  const articles = [
    {
      id: 1,
      category: 'Market Report',
      title: 'NCR Commercial Real Estate Market Report 2025',
      date: 'July 12, 2025',
      readTime: '5 min read',
      content: 'The commercial real estate market in Delhi-NCR has shown remarkable growth in Q2 2025, with office space demand increasing by 18% compared to the previous quarter. Key drivers include the expansion of IT/ITeS sector, startup ecosystem growth, and infrastructure developments like the Dwarka Expressway and Noida International Airport.'
    },
    {
      id: 2,
      category: 'Infrastructure',
      title: 'Noida International Airport: Commercial Real Estate Impact',
      date: 'July 10, 2025',
      readTime: '4 min read',
      content: 'The upcoming Noida International Airport is set to transform the commercial real estate landscape in the region. Property values in nearby areas have already appreciated by 25-30%, with major developers launching new commercial projects. Warehousing, logistics, and hospitality sectors are expected to see significant growth.'
    },
    {
      id: 3,
      category: 'Investment',
      title: 'Top Investment Opportunities in NCR Commercial Real Estate',
      date: 'July 8, 2025',
      readTime: '6 min read',
      content: 'With the commercial real estate sector showing strong recovery, investors are eyeing opportunities in Grade A office spaces, coworking spaces, and retail properties. Areas like Sector 62 Noida, Cyber City Gurugram, and Aerocity Delhi are emerging as top investment destinations with promising returns.'
    },
    {
      id: 4,
      category: 'Policy',
      title: 'Government Policies Boost Commercial Real Estate in NCR',
      date: 'July 5, 2025',
      readTime: '3 min read',
      content: 'Recent government initiatives including single-window clearance, stamp duty reductions, and infrastructure status for affordable housing have created a favorable environment for commercial real estate. The proposed Commercial Property Registration Act aims to bring more transparency to property transactions.'
    }
  ];

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Property News & Insights</h1>
          <p>Stay updated with NCR commercial market reports, investment advice, and infrastructure news.</p>
        </div>
      </div>

      <section className="content-section" style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="news-grid">
            {/* News Articles */}
            <div>
              {articles.map(article => (
                <div className="news-card" key={article.id}>
                  <span className="category">{article.category}</span>
                  <h3>{article.title}</h3>
                  <div className="meta">
                    <i className="fas fa-calendar"></i> {article.date} | <i className="fas fa-clock"></i> {article.readTime}
                  </div>
                  <p>{article.content}</p>
                </div>
              ))}

              <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <a href="#" className="btn">Load More News</a>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="sidebar-card">
                <h4><i className="fas fa-tags" style={{ color: '#2563eb' }}></i> Categories</h4>
                <ul>
                  <li><i className="fas fa-chart-line"></i> Market Reports</li>
                  <li><i className="fas fa-road"></i> Infrastructure</li>
                  <li><i className="fas fa-coins"></i> Investment Advice</li>
                  <li><i className="fas fa-gavel"></i> Government Policies</li>
                  <li><i className="fas fa-building"></i> Office Trends</li>
                  <li><i className="fas fa-rocket"></i> Startup Workspace</li>
                </ul>
              </div>

              <div className="sidebar-card">
                <h4><i className="fas fa-fire" style={{ color: '#2563eb' }}></i> Trending Topics</h4>
                <div className="tag-cloud">
                  <span>Noida</span>
                  <span>Gurugram</span>
                  <span>Delhi</span>
                  <span>Coworking</span>
                  <span>Investment</span>
                  <span>Airport</span>
                  <span>Metro</span>
                  <span>Startups</span>
                  <span>IT Parks</span>
                  <span>Logistics</span>
                </div>
              </div>

              <div className="sidebar-card">
                <h4><i className="fas fa-bell" style={{ color: '#2563eb' }}></i> Subscribe to Newsletter</h4>
                <p style={{ color: '#475569', marginBottom: '12px' }}>
                  Get daily property news and market insights delivered to your inbox.
                </p>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  style={{ 
                    width: '100%', 
                    padding: '12px', 
                    border: '1px solid #d1d5db', 
                    borderRadius: '10px', 
                    fontFamily: 'inherit', 
                    marginBottom: '10px' 
                  }} 
                />
                <a href="#" className="btn" style={{ width: '100%', textAlign: 'center' }}>
                  Subscribe Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default News;