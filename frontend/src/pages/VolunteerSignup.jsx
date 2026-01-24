import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/volunteersignup.css";

export default function VolunteerSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    govtId: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await api.post("/volsignup", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        mobile: formData.mobile,
        govtId: formData.govtId,
        password: formData.password
      });

      alert("Volunteer registered successfully!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Volunteer signup failed");
    }
  };

  return (
    <div className="vol-main">
      <div className="vol-content">
        <div className="vol-form">
          <img src="/drop.png" alt="drop" />
          <h2>VOLUNTEER SIGNUP</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Enter Your Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />

            <label>Upload Government ID Proof No:</label>
            <input
              type="text"
              name="govtId"
              placeholder="Government ID"
              value={formData.govtId}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Create A Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn">
              SIGNUP
            </button>
          </form>

          <p className="link">
            Have an account? <br />
            <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
