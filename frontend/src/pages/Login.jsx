import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();

  const [volunteer, setVolunteer] = useState({
    email: "",
    password: ""
  });

  const [organisation, setOrganisation] = useState({
    email: "",
    password: ""
  });

  const handleVolunteerLogin = async (e) => {
    e.preventDefault();
    try {
      await api.post("/login", {
        ...volunteer,
        DBtype: "volunteers"
      });
      navigate("/dashboard");
    } catch (err) {
      alert("Volunteer login failed");
      console.error(err);
    }
  };

  const handleOrgLogin = async (e) => {
    e.preventDefault();
    try {
      await api.post("/login", {
        ...organisation,
        DBtype: "Organisation"
      });
      navigate("/dashboard");
    } catch (err) {
      alert("Organisation login failed");
      console.error(err);
    }
  };

  return (
    <div className="login-main">
      <div className="login-content">
        <img
          src="/loginbc.png"
          className="login-image"
          alt="login"
        />

        {/* Volunteer Login */}
        <div className="login-box volunteer">
          <img src="/drop.png" alt="drop" />
          <h2>VOLUNTEER LOGIN</h2>

          <form onSubmit={handleVolunteerLogin}>
            <input
              type="email"
              placeholder="Enter Email"
              required
              value={volunteer.email}
              onChange={(e) =>
                setVolunteer({ ...volunteer, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Enter Password"
              required
              value={volunteer.password}
              onChange={(e) =>
                setVolunteer({ ...volunteer, password: e.target.value })
              }
            />

            <button type="submit" className="btn">Login</button>
          </form>

          <p className="link">
            Don&apos;t have an account?<br />
            <Link to="/vsignup">Sign up</Link>
          </p>
        </div>

        {/* Organisation Login */}
        <div className="login-box organisation">
          <img src="/drop.png" alt="drop" />
          <h2>ORGANISATION LOGIN</h2>

          <form onSubmit={handleOrgLogin}>
            <input
              type="email"
              placeholder="Enter Email"
              required
              value={organisation.email}
              onChange={(e) =>
                setOrganisation({ ...organisation, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Enter Password"
              required
              value={organisation.password}
              onChange={(e) =>
                setOrganisation({ ...organisation, password: e.target.value })
              }
            />

            <button type="submit" className="btn">Login</button>
          </form>

          <p className="link">
            Don&apos;t have an account?<br />
            <Link to="/osignup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
