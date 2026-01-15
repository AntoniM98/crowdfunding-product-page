import Reward from './Reward';
import './PledgeSection.css';

function PledgeSection({ rewards, setSelected, backingModalRef }) {
  return (
    <section className="about-section">
      <div className="about-description-container">
        <h2>About this project</h2>
        <p className="about-description">
          The Mastercraft Bamboo Monitor Riser is a sturdy and stylish platform that elevates your screen to a more comfortable viewing height. Placing your monitor at eye level has the potential to improve your posture and make you more comfortable while at work, helping you stay focused on the task at hand.
        </p>
        <p className="about-description">
          Featuring artisan craftsmanship, the simplicity of design creates extra desk space below your computer 
          to allow notepads, pens, and USB sticks to be stored under the stand.
        </p>
      </div>

      {rewards.map((item, index) => {
        return (
          <Reward 
            key={index}
            name={item.name}
            price={item.price}
            description={item.description}
            amount={item.amountLeft}
            backingModalRef={backingModalRef}
            setSelected={setSelected}
          />
        );
      })}
    </section>
  );
}

export default PledgeSection;