import checkmarkIcon from '/images/icon-check.svg';
import './CompletionModal.css';

function CompletionModal({ completionModalRef }) {  
  const closeModal = () => {
    completionModalRef.current?.close();
  }

  return (
    <dialog className="completion-modal" ref={completionModalRef}>
      <div className="completion-modal-content">
        <img src={checkmarkIcon} />
        <h2>Thanks for your support!</h2>
        <p className="modal-intro">Your pledge brings us one step closer to sharing Mastercraft Bamboo Monitor Riser worldwide. You will get an email once our campaign is completed.</p>
        <button className="btn-primary" onClick={closeModal}>Got it!</button>
      </div>
    </dialog>
  );
}

export default CompletionModal;