import "../styles/foodCard.css"

export default function FoodCard({ food, onAccept }) {
  if (!food) return null;

  return (
    <div className="food-card">
      <h2>
        {food.name} - {food.foodType}
      </h2>

      <button onClick={onAccept} disabled={food.quantity <= 0}>
        ACCEPT
      </button>

      <p>Quantity: {food.quantity} persons</p>
      <p>Fresh Span: {food.freshSpan} hours</p>
      <p>Location: {food.locationDescription}</p>
    </div>
  );
}
