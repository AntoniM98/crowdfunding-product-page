import Logo from '/images/logo.svg';
import './DesktopNav.css';

function DesktopNav() {
  return ( 
    <nav className="desktop-nav">
      <img className="logo" src={Logo} />

      <div className="nav-link-container">
        <a className="nav-link" href="">About</a>
        <a className="nav-link" href="">Discover</a>
        <a className="nav-link" href="">Get Started</a>
      </div>
    </nav>
  );
}

export default DesktopNav;