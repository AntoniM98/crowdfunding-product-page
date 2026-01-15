import './Reward.css';

function Reward({ name, price, description, amount, setSelected,backingModalRef }) {
  const showBackingModal = (selectedReward) => {
    backingModalRef.current?.showModal();
    setSelected(selectedReward);
  }

  return (
    <div className={`pledge-container ${amount === 0 ? 'out-of-stock' : ''}`}>
      <div className="pledge-heading">
        <h3>{name}</h3>
        <p className="pledge-price">Pledge ${price} or more</p>
      </div>

      <p>{description}</p>

      <div className="pledge-button-container">
        <p className="amount-container">
          <span className="amount-left">{amount}</span> 
          left
        </p>
        <button
          className="btn-primary"
          onClick={() => showBackingModal(name)}
          disabled={amount === 0}
        >
          {amount === 0 ? 'Out of stock' : 'Select Reward'}
        </button>
      </div>
    </div>
  );
}

export default Reward;