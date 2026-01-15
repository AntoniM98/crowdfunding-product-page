import { useRef, useState } from 'react';
import './ModalReward.css';

function ModalReward({ name, price, description, amount, reward, setRewards, selected, setSelected, closeBackingModal, completionModalRef, setMoney, setBackers }) {
  const [error, setError] = useState(false);
  const pledgeInputRef = useRef();

  const handlePledge = () => {
    //Only allow pledging if its the selected one
    if (selected !== name) return;
    
    //Update total money backed
    const minPrice = reward ? price : 1;
    const pledgeValue = parseInt(pledgeInputRef.current.value);
    if(isNaN(pledgeValue) || pledgeValue < minPrice) {
      setError(true);
      return;
    }
    setError(false);
    setMoney(prev => prev + pledgeValue)

    //Update amount left per reward
    if(reward) {
      setRewards(prev => prev.map(rwd => 
        rwd.name === name ? {...rwd, amountLeft: rwd.amountLeft - 1} : rwd
      ));
    }

    //Update total backers
    setBackers(prev => prev++);

    //Close current modal and open new one
    completionModalRef.current?.showModal();
    closeBackingModal();
  }

  return (
    <div className={`reward-container 
      ${amount === 0 ? 'out-of-stock' : ''}
      ${selected === name ? 'selected' : ''}
    `}>
      <div className="reward-heading">
        <div className="radio-button-container">
          <input 
            className="radio-button" 
            id={name}
            type="radio" name="reward" 
            disabled={amount === 0} 
            onChange={() => {
              setSelected(name);
              setError(false);
            }}
            checked={selected === name} 
          />
        </div>
        <label htmlFor={name} className="radio-button-label">
          <h4>{name}</h4>
          {reward && (
            <>
              <p className="pledge-price">Pledge ${price} or more</p>
              <p className="amount-container">
                <span className="amount-left">{amount}</span> 
                left
              </p>
            </>
          )}
        </label>
      </div>

      <div className="reward-content">
        {reward
          ? <p>{description}</p>
          : <p>Choose to support us without a reward if you simply believe in our project. As a backer, you will be signed up to receive product updates via email.</p>
        }

        <p className="amount-container mobile">
          <span className="amount-left">{amount}</span> 
          left
        </p>
      </div>

      <div className={`selected-reward-section ${selected === name ? 'selected' : ''}`}>
        <hr className="divider" />
        <div className="selected-reward-input-section">
          <label className="pledge-input-label" htmlFor={`${name}-input`}>Enter your pledge</label>
          <div className="pledge-input-container">
            <input 
              ref={pledgeInputRef}
              className={`pledge-input ${error ? 'error' : ''}`} 
              id={`${name}-input`} 
              type="number" 
              defaultValue={reward ? price : ''}
            />
            <span className="dollar-sign">$</span>
          </div>
          <button className="btn-primary" type="submit" onClick={handlePledge}>Continue</button>
        </div>
      </div>
    </div>
  );
}

export default ModalReward;