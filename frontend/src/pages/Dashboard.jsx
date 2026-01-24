import { useEffect, useState } from "react";
import api from "../services/api";

import FoodCard from "../components/FoodCard";
import QuantityModal from "../components/QuantityModal";
import AcceptedFoodList from "../components/AcceptedFoodList";
import ConfirmCodeBox from "../components/ConfirmCodeBox";

import "../styles/dashboard.css";

export default function Dashboard() {
  const [foodEntries, setFoodEntries] = useState([]);
  const [acceptedFood, setAcceptedFood] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get("/dashboard-data");
      setFoodEntries(res.data.foodEntries || []);
      setAcceptedFood(res.data.acceptedFoodEntries || []);
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleAcceptFood = (food) => {
    setSelectedFood(food);
    setShowModal(true);
  };

  const handleSubmitQuantity = async (quantity) => {
    try {
      await api.post(`/delete-food/${selectedFood._id}`, {
        quantity
      });

      await fetchDashboardData();
      setShowModal(false);
      setSelectedFood(null);
    } catch (err) {
      console.error("Accept food failed", err);
    }
  };

  const handleConfirmDelivery = async () => {
    try {
      await api.post("/clear-accepted-food");
      setAcceptedFood([]);
    } catch (err) {
      console.error("Clear accepted food failed", err);
    }
  };

  if (loading) {
    return (
      <div className="content">
        <h1>Loading Dashboard...</h1>
      </div>
    );
  }

  return (
    <>
      {acceptedFood.length === 0 && (
        <div className="content">
          <h1>Food Donations</h1>

          <div className="food-container">
            {foodEntries.length === 0 ? (
              <p className="empty-text">No food donations available.</p>
            ) : (
              foodEntries.map((food) => (
                <FoodCard
                  key={food._id}
                  food={food}
                  onAccept={() => handleAcceptFood(food)}
                />
              ))
            )}
          </div>
        </div>
      )}

      {acceptedFood.length > 0 && (
        <div className="content">
          <AcceptedFoodList foods={acceptedFood} />
          <ConfirmCodeBox onConfirm={handleConfirmDelivery} />
        </div>
      )}

      {showModal && selectedFood && (
        <QuantityModal
          food={selectedFood}
          onClose={() => setShowModal(false)}
          onSubmit={handleSubmitQuantity}
        />
      )}
    </>
  );
}
