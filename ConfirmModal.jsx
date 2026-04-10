export default function ConfirmModal({ message, onConfirm, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal small-modal">
        <h3>Confirm Action</h3>
        <p>{message}</p>
        <div className="modal-actions">
          <button onClick={onConfirm}>Yes</button>
          <button className="cancel-btn" onClick={onClose}>No</button>
        </div>
      </div>
    </div>
  );
}