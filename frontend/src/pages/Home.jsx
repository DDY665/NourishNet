import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/home.css";

export default function Home() {
  const navigate = useNavigate();

  // Typing animation text
  const [text, setText] = useState("N|");

  // Form state
  const [formData, setFormData] = useState({
    foodType: "",
    quantity: "",
    freshSpan: "",
    name: "",
    contactNumber: "",
    email: "",
    locationType: "",
    locationDescription: ""
  });

  /* Typing animation */
  useEffect(() => {
    const frames = [
      "N|","NO|","NOU|","NOUR|","NOURI|","NOURIS|",
      "NOURISH|","NOURISHN|","NOURISHNE|","NOURISHNET|",
      "NOURISHNET:|",
      "NOURISHNE|","NOURISHN|","NOURISH|","NOURIS|",
      "NOURI|","NOUR|","NOU|","NO|","N|"
    ];

    let i = 0;
    const interval = setInterval(() => {
      setText(frames[i % frames.length]);
      i++;
    }, 180);

    return () => clearInterval(interval);
  }, []);

  /* Input handler */
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  /* Get current location */
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const location = `Lat: ${pos.coords.latitude}, Lon: ${pos.coords.longitude}`;
        setFormData(prev => ({
          ...prev,
          locationType: "Current Location",
          locationDescription: location
        }));
      },
      (err) => alert(err.message)
    );
  };

  /* Submit form */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/add-food", formData);
      navigate("/fr");
    } catch (err) {
      console.error(err);
      alert("Failed to register food");
    }
  };

  return (
    <div className="home-main">
      <div className="home-content home-layout">

        {/* LEFT SIDE */}
        <div className="home-left">
          <div className="home-text">
            <h2><b>{text}</b></h2>
            <h2>Linking Surplus to Support</h2>
            <p>
              Connecting restaurants, hotels, and events with NGOs
              to reduce food waste.
            </p>
          </div>

          <img
            src="/homebc.png"
            className="home-image"
            alt="home"
          />
        </div>

        {/* RIGHT SIDE FORM */}
        <form className="home-form" onSubmit={handleSubmit}>
          <img src="/drop.png" alt="drop" />
          <h2>Food Registration</h2>

          <div className="food">
            <label>
              <input
                type="radio"
                name="foodType"
                value="Veg"
                onChange={handleChange}
                required
              />
              Veg
            </label>

            <label>
              <input
                type="radio"
                name="foodType"
                value="Non-Veg"
                onChange={handleChange}
                required
              />
              Non-Veg
            </label>
          </div>

          <div className="quantity">
            <input
              type="number"
              name="quantity"
              placeholder="QUANTITY"
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="freshSpan"
              placeholder="FRESH SPAN (hours)"
              min="1"
              onChange={handleChange}
              required
            />
          </div>

          <div className="details">
            <input
              type="text"
              name="name"
              placeholder="NAME"
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="contactNumber"
              placeholder="CONTACT NUMBER"
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="EMAIL"
              onChange={handleChange}
              required
            />
          </div>

          <div className="loc">
            <label>
              <input
                type="radio"
                name="locationType"
                onClick={getCurrentLocation}
              />
              Current Location
            </label>

            <label>
              <input
                type="radio"
                name="locationType"
                value="Custom Location"
                onChange={handleChange}
              />
              Custom Location
            </label>
          </div>

          <div className="locdesc">
            <input
              type="text"
              name="locationDescription"
              value={formData.locationDescription}
              placeholder="LOCATION DESCRIPTION"
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn">
            REGISTER FOOD
          </button>
        </form>

      </div>
    </div>
  );
}
