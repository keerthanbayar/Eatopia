// customer/src/pages/Start.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import assets from "../assets/assets";
import "../styles/Start.css";

export default function Start() {
  const navigate = useNavigate();

  return (
    <main className="start-page">
      <img src={assets.back} alt="Eatopia restaurant" className="background-img" />
      <div className="background-overlay"></div>

      <section className="start-content">
        <img src={assets.logo} alt="Eatopia" className="start-logo" />
        <p className="start-eyebrow">Fresh food. Simple ordering.</p>
        <h1>Welcome to <span className="highlight">Eatopia</span></h1>
        <p className="start-description">Choose your meal, add it to your cart and confirm in a few easy steps.</p>
        <button className="start-button" onClick={() => navigate("/selection")}>
          Start Ordering <span aria-hidden="true">→</span>
        </button>
      </section>
    </main>
  );
}