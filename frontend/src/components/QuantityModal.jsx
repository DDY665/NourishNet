import { useState } from "react";
import "../styles/quantityModal.css";

export default function QuantityModal({ food, onSubmit, onClose }) {
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!qty || qty < 1 || qty > food.quantity) {
      setError(`Enter a value between 1 and ${food.quantity}`);
      return;
    }

    setError("");
    onSubmit(qty);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Enter Quantity to Accept</h2>

        <input
          type="number"
          min={1}
          max={food.quantity}
          value={qty}
          autoFocus
          onChange={(e) => setQty(Number(e.target.value))}
        />

        {error && <p className="modal-error">{error}</p>}

        <div className="modal-actions">
          <button className="btn-submit" onClick={handleSubmit}>
            Submit
          </button>
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
