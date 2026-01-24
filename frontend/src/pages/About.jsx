import "../styles/about.css";

export default function About() {
  return (
    <div className="main">
      <div className="content">
        <br /><br />

        <h1>About NourishNet:</h1>
        <p className="a1">Linking Surplus to Support</p>
        <br />

        <p>
          At NourishNet, we believe that food should never go to waste while people
          go hungry. Every day, restaurants, hotels, event venues, and gatherings
          produce surplus food that often ends up in landfills. At the same time,
          countless individuals, including the homeless, orphans, and elderly,
          struggle to find their next meal.
        </p>

        <br /><br />

        <h2>Our Mission</h2>
        <br />
        <p>
          Our mission is to build a sustainable and efficient network that reduces
          food waste and fights hunger. By leveraging technology, we provide a
          seamless way for food donors to register excess food, for volunteers to
          transport meals, and for NGOs to receive and distribute food effectively.
        </p>

        <br />

        <h2>How NourishNet Works</h2>
        <br />
        <p>
          NourishNet functions as a three-way bridge between food donors,
          volunteers, and NGOs:
        </p>

        <ul id="ul1">
          <li>
            <h4>Food Donors</h4>
            <ul>
              <li>Businesses register surplus food</li>
              <li>Provide quantity, freshness, and location</li>
              <li>Platform matches with NGOs or volunteers</li>
            </ul>
          </li>

          <li>
            <h4>Volunteers</h4>
            <ul>
              <li>Transport food</li>
              <li>Distribute meals</li>
              <li>Tag high-need locations</li>
            </ul>
          </li>

          <li>
            <h4>NGOs</h4>
            <ul>
              <li>Browse nearby food</li>
              <li>Arrange pickups</li>
              <li>Track donations</li>
            </ul>
          </li>
        </ul>

        <br />

        <h3>Why NourishNet Matters</h3>
        <br />
        <ul>
          <li>Reduces food waste</li>
          <li>Supports communities</li>
          <li>Encourages social responsibility</li>
          <li>Empowers volunteers</li>
        </ul>

        <br />

        <h3>Join the Movement!</h3>
        <br />
        <p>
          Whether you're a business, volunteer, or NGO — there’s a place for you
          in NourishNet.
        </p>
      </div>
    </div>
  );
}
