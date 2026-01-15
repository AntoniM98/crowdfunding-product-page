import { useState } from 'react';
import Logo from '/images/logo.svg';
import HamburgerIcon from '/images/icon-hamburger.svg';
import closeIcon from '/images/icon-close-menu.svg';
import './MobileNav.css';

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const openMobileMenu = () => {
    setIsOpen(!isOpen);
  }

  return ( 
    <nav className="mobile-nav">
      <img className="logo" src={Logo} />

      <button className="hamburger-menu-btn" onClick={openMobileMenu}>
        <img className="logo" src={isOpen ? closeIcon : HamburgerIcon} />
      </button>

      {isOpen &&
        <div className="overlay">
          <div className="mobile-nav-link-container">
            <a className="mobile-nav-link" href="">About</a>
            <a className="mobile-nav-link" href="">Discover</a>
            <a className="mobile-nav-link" href="">Get Started</a>
          </div>
        </div>
      }
    </nav>
  );
}

export default MobileNav;