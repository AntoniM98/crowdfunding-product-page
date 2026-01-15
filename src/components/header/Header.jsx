import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';
import HeroImage from '/images/image-hero-desktop.jpg';
import './Header.css';

function Header() {
  return (
    <header>
      <img className="hero-image" src={HeroImage} />
      <DesktopNav />
      <MobileNav />
    </header>
  );
}

export default Header;