import { useEffect, useState } from 'react';
import './ProgressSection.css';

function ProgressSection({ money, backers }) {
  const [percentage, setPercentage] = useState();

  useEffect(() => {
    setPercentage((money / 100000 * 100).toFixed(1));
  }, [money])

  useEffect(() => {
    if(percentage > 100) setPercentage(100);
  }, [percentage])

  return (
    <section className="progress-section">
      <div className="data-container">
        <div className="data-item">
          <p className="current-data" id="money">${money.toLocaleString()}</p>
          <p className="total">of $100,000 backed</p>
        </div>

        <hr className="divider" />

        <div className="data-item">
          <p className="current-data" id="backers">{backers.toLocaleString()}</p>
          <p className="total">total backers</p>
        </div>

        <hr className="divider" />

        <div className="data-item">
          <p className="current-data" id="days">56</p>
          <p className="total">days left</p>
        </div>
      </div>

      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{width: `${percentage}%`}}
        ></div>
      </div>
    </section>
  );
}

export default ProgressSection;