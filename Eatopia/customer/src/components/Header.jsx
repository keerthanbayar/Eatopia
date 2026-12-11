import { Link } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import assets from "../assets/assets";
import "../styles/Header.css";

const bannerImages = [assets.banner1, assets.banner2, assets.banner3];

export default function Header() {
  const [currentImage, setCurrentImage] = useState(0);
  const { cartItems } = useContext(CartContext);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % bannerImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/home" className="home-link">
          <img src={assets.logo} alt="Eatopia Logo" className="logo" />
          <h1 className="title">Eatophia</h1>
        </Link>

        <Link to="/cart" className="cart-icon">
          <img src={assets.cart} alt="Cart" className="cart-image" />
          {cartItems.length > 0 && (
            <span className="cart-count">{cartItems.length}</span>
          )}
        </Link>
      </div>

      <div className="banner">
        <img
          src={bannerImages[currentImage]}
          alt={`Eatopia Banner ${currentImage + 1}`}
          className="banner-image"
        />
      </div>
    </header>
  );
}
