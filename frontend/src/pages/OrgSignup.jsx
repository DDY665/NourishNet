import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/organisationsignup.css";

export default function OrgSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    orgName: "",
    orgType: "",
    email: "",
    mobile: "",
    govtId: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await api.post("/osignup", {
        orgName: formData.orgName,
        orgType: formData.orgType,
        email: formData.email,
        mobile: formData.mobile,
        govtId: formData.govtId,
        password: formData.password
      });

      alert("Organisation registered successfully!");
      navigate("/login");
    } catch (err) {
      alert("Organisation signup failed");
      console.error(err);
    }
  };

  return (
    <div className="org-main">
      <div className="org-content">
        <div className="org-form">
          <img src="/drop.png" alt="drop" />
          <h2>ORGANISATION SIGNUP</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="orgName"
              placeholder="Organisation Name"
              required
              onChange={handleChange}
            />

            <input
              type="text"
              name="orgType"
              placeholder="Type of Organisation"
              required
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              onChange={handleChange}
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              required
              onChange={handleChange}
            />

            <label htmlFor="govtId">Government ID Proof No</label>
            <input
              type="text"
              name="govtId"
              id="govtId"
              required
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              onChange={handleChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              onChange={handleChange}
            />

            <button type="submit" className="btn">SIGN UP</button>
          </form>

          <p className="link">
            Have an account?<br />
            <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
