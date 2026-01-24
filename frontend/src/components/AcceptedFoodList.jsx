import "../styles/acceptedFoodList.css"

export default function AcceptedFoodList({ foods }) {
  if (!foods || foods.length === 0) return null;

  return (
    <div className="display2">
      <h1>Accepted Food Donations</h1>

      <div className="food-container">
        {foods.map((food) => (
          <div className="food-card" key={food._id}>
            <h2>
              {food.name} - {food.foodType}
            </h2>

            <p>Quantity: {food.quantity}</p>
            <p>Fresh Span: {food.freshSpan} hours</p>
            <p>Location: {food.locationDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
