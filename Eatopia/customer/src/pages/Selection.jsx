import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../styles/Selection.css";
import assets from "../assets/assets"; // Ensure you have images

export default function Selection() {
  const navigate = useNavigate();
  const { setOrderType } = useContext(CartContext);

  const chooseOrderType = (type) => {
    setOrderType(type);
    navigate("/home");
  };

  return (
    <div className="selection-page">
      <h2>How would you like to order?</h2>
      <div className="options">
        <div className="option" onClick={() => chooseOrderType("Dine-In")}>
          <img src={assets.dineInImage} alt="Dine-In" />
          <h3>Dine-In</h3>
        </div>
        <div className="option" onClick={() => chooseOrderType("Take-Out")}>
          <img src={assets.takeOutImage} alt="Take-Out" />
          <h3>Take-Out</h3>
        </div>
      </div>
    </div>
  );
}
