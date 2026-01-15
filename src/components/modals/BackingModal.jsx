import ModalReward from './ModalReward';
import closeModalIcon from '/images/icon-close-modal.svg';
import './BackingModal.css';

function BackingModal({ rewards, setRewards, selected, setSelected, backingModalRef, completionModalRef, setMoney, setBackers }) {
  const closeBackingModal = () => {
    backingModalRef.current?.close();
    setSelected(null)
  }

  return (
    <dialog className="backing-modal" ref={backingModalRef}>
      <button className="close-modal-btn" onClick={closeBackingModal}>
        <img className="close-modal-icon" src={closeModalIcon} />  
      </button>
      <h2>Back this project</h2>
      <p className="modal-intro">Want to support us in bringing Mastercraft Bamboo Monitor Riser out in the world?</p>

      <ModalReward 
        name="Pledge with no reward"
        reward={false}
        
        setRewards={setRewards}
        selected={selected} setSelected={setSelected}
        closeBackingModal ={closeBackingModal}
        completionModalRef={completionModalRef}
        setMoney={setMoney} setBackers={setBackers}
      />

      {rewards.map((item, index) => {
        return (
          <ModalReward 
            key={index}
            name={item.name}
            price={item.price}
            description={item.description}
            amount={item.amountLeft}
            reward={true}
            
            setRewards={setRewards}
            selected={selected} setSelected={setSelected}
            closeBackingModal ={closeBackingModal}
            completionModalRef={completionModalRef}
            setMoney={setMoney} setBackers={setBackers}
          />
        );
      })}
  </dialog>
  );
}

export default BackingModal;