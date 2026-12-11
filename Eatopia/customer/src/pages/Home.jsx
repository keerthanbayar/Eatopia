import { useContext } from "react";
import { DishContext } from "../context/DishContext";
import { useNavigate } from "react-router-dom";
import Mascot from "../components/Mascot";
import "../styles/Home.css";

export default function Home() {
  const {
    filteredDishes,
    specialDishes,
    showSpecial,
    categories,
    selectedCategory,
    setSelectedCategory,
    loading,
    error,
  } = useContext(DishContext);
  const navigate = useNavigate();

  return (
    <>
      <div className="home">
        <h2>Welcome to Eatopia</h2>
        <p>Order your favorite meals easily from our college canteen!</p>

        {/* ✅ Circular Scrolling Menu */}
        <div className="kiosk-menu">
          <div className="menu-scroll">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={`menu-item ${
                  cat.name === selectedCategory ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                <div className="icon">{cat.icon}</div>
                <div className="label">{cat.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* ✅ Special Dish Section */}
        <div className="special-section">
          <h3>Today's Special</h3>
          <div className="special-container">
            {specialDishes.length > 0 ? (
              specialDishes.map((dish) => (
                <div
                  key={dish.id}
                  className={`special-dish ${
                    showSpecial ? "active" : ""
                  }`}
                  onClick={() => navigate(`/dish/${dish.id}`)}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="special-image"
                  />
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <p className="price">₹{dish.price}</p>
                </div>
              ))
            ) : (
              <p>No special dishes available today.</p>
            )}
          </div>
        </div>

        {/* ✅ All Dishes Section */}
        <div className="all-dishes">
          <h3>All Dishes</h3>

          {/* ✅ Show loading / error / fallback */}
          {loading ? (
            <p>Loading dishes...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : filteredDishes.length === 0 ? (
            <p>No dishes found in this category.</p>
          ) : (
            <div className="grid">
              {filteredDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="card"
                  onClick={() => navigate(`/dish/${dish.id}`)}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="dish-image"
                  />
                  <h3>{dish.name}</h3>
                  <p className="price">₹{dish.price}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Mascot />
    </>
  );
}
