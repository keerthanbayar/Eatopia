import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import assets from "../assets/assets";
import { useContext, useState, useEffect } from "react";
import { DishContext } from "../context/DishContext";
import { CartContext } from "../context/CartContext";
import "../styles/DishDetails.css";

// ✅ Import react-toastify
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function DishDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dishes, filteredDishes } = useContext(DishContext);
  const { addToCart, cartItems } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [dish, setDish] = useState(null);
  const [loadingDish, setLoadingDish] = useState(true);

  useEffect(() => {
    const findDish = async () => {
      setLoadingDish(true);
      const foundDish = dishes.find((d) => String(d.id) === String(id));

      if (foundDish) {
        setDish(foundDish);
        setLoadingDish(false);
        return;
      }

      try {
        const response = await fetch(`http://localhost:5000/api/dishes/${id}`);
        if (!response.ok) throw new Error("Dish not found");
        const data = await response.json();
        setDish({
          ...data,
          id: data._id,
          category: data.category
            ? data.category.charAt(0).toUpperCase() + data.category.slice(1)
            : "Lunch",
          image: data.image
            ? `http://localhost:5000${data.image}`
            : assets.pancakeImg,
        });
      } catch {
        setDish(null);
      } finally {
        setLoadingDish(false);
      }
    };

    findDish();
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [id, dishes]);

  if (loadingDish) return <h2>Loading dish...</h2>;
  if (!dish) return <h2>Dish not found</h2>;

  const relatedDishes = filteredDishes.filter(
    (d) => d.category === dish.category && d.id !== dish.id
  );

  const handleAddToCart = () => {
    addToCart(dish, quantity);
    toast.success(`${dish.name} added to cart!`);
  };

  return (
    <div className="dish-details">
      <h2>{dish.name}</h2>
      <img src={dish.image} alt={dish.name} className="dish-image-large" />
      <p>{dish.description}</p>
      <p className="price">₹{dish.price}</p>

      <div className="quantity-selector">
        <label>Quantity: </label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
        />
      </div>

      <Link to="/cart" className="cart-icon">
        <img src={assets.cart} alt="Cart" className="cart-image" />
        {cartItems.length > 0 && (
          <span className="cart-count">{cartItems.length}</span>
        )}
      </Link>

      <button className="order-button" onClick={handleAddToCart}>
        ADD TO CART
      </button>

      {/* ✅ Toast container */}
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="related-dishes">
        <h3>Related Dishes</h3>
        <div className="related-grid">
          {relatedDishes.map((related) => (
            <div
              key={related.id}
              className="related-card"
              onClick={() => navigate(`/dish/${related.id}`)}
            >
              <img
                src={related.image}
                alt={related.name}
                className="dish-image"
              />
              <h4>{related.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
