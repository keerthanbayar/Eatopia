import "../styles/About.css";

export default function About() {
  return (
    <div className="about">
      <h2>About Eatopia</h2>
      <p>Eatopia is your go-to canteen for quick, delicious, and wholesome meals, serving our community with passion since 20XX.</p>

      <div className="about-content">
        <div className="about-section">
          <h3>Our Mission</h3>
          <p>
            At Eatopia, our mission is to provide fresh, high-quality food options that cater to diverse tastes and dietary needs. We believe in nourishing both body and mind, ensuring every meal is a delightful experience.
          </p>
          <ul>
            <li>Freshly prepared ingredients daily</li>
            <li>Diverse menu options for all preferences</li>
            <li>Affordable prices without compromising quality</li>
            <li>Committed to sustainable practices</li>
          </ul>
        </div>

        <div className="about-section">
          <h3>What We Offer</h3>
          <p>
            From hearty breakfasts to satisfying lunches and delightful snacks, Eatopia has something for everyone. Our menu is crafted to offer a balance of traditional favorites and exciting new dishes.
          </p>
          <ul>
            <li>**Breakfast:** Hot coffee, pastries, sandwiches, and fresh fruit</li>
            <li>**Lunch:** Daily specials, salads, burgers, wraps, and combo meals</li>
            <li>**Snacks:** Delicious baked goods, fresh juices, and grab-and-go options</li>
            <li>**Specials:** Weekly rotating dishes to keep things exciting</li>
          </ul>
        </div>
      </div>

      <div className="about-section">
        <h3>Our Team</h3>
        <p>
          Behind every delicious meal at Eatopia is a dedicated team of chefs and staff committed to excellence. We pride ourselves on our friendly service and creating a welcoming atmosphere for all our customers. Come say hello!
        </p>
      </div>

    
    </div>
  );
}