import { useState } from "react";
import "../styles/confirmCodeBox.css";

export default function ConfirmCodeBox({ onConfirm }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    if (!/^\d{4}$/.test(code)) {
      setError("Enter a valid 4-digit code");
      return;
    }

    if (code === "1234") {
      onConfirm();
      setCode("");
      setError("");
    } else {
      setError("Incorrect code");
    }
  };

  return (
    <div className="confirm-code">
      <h2>Enter 4-digit Confirmation Code</h2>

      <input
        type="text"
        value={code}
        maxLength={4}
        placeholder="XXXX"
        onChange={(e) => {
          setCode(e.target.value.replace(/\D/g, ""));
          setError("");
        }}
      />

      <button onClick={submit} disabled={code.length !== 4}>
        Submit
      </button>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
}
