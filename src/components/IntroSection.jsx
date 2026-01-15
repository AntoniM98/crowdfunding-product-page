import { useState } from 'react';
import MastercraftLogo from '/images/logo-mastercraft.svg';
import IconBookmark from '/images/icon-bookmark.svg';
import IconBookmarked from '/images/icon-bookmarked.svg';
import './IntroSection.css';

function IntroSection({ backingModalRef }) {
  const [bookmarked, setBookmarked] = useState(false);
  
  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  }

  const showBackingModal = () => {
    backingModalRef.current?.showModal();
  }

  return (
    <section className="intro-section">
      <img className="mastercraft-logo" src={MastercraftLogo} />
      <h1>Mastercraft Bamboo Monitor Riser</h1>
      <p>A beautiful & handcrafted monitor stand to reduce neck and eye strain.</p>
      <div className="button-container">
        <button 
          className="btn-primary"
          onClick={showBackingModal}
        >
          Back this project
        </button>
        <button 
          className={`bookmark-btn ${bookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmark}
        >
          <img 
            className="bookmark-icon" 
            src={bookmarked ? IconBookmarked : IconBookmark} 
          />
          <div className="bookmark-text">
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </div>
        </button>
      </div>
    </section>
  );
}

export default IntroSection;