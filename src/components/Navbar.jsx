import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">
          <i className="fas fa-building" style={{ color: '#60a5fa', marginRight: '6px' }}></i>
          <Link to='/' className='text-light'>NCR<span className='text-[#60a5fa'>Space</span>Connect</Link>
        </div>
        <div className="nav-links">
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/about" className={isActive('/about')}>About</Link>
          <Link to="/services" className={isActive('/services')}>Services</Link>
          <Link to="/office-space" className={isActive('/office-space')}>Office Space</Link>
          <Link to="/jobs" className={isActive('/jobs')}>Jobs</Link>
          <Link to="/news" className={isActive('/news')}>News</Link>
          <Link to="/contact" className={isActive('/contact')}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;