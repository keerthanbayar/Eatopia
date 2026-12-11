import { Link } from "react-router-dom";
import "../styles/Header.css";
import assets from "../assets/assets"; // your logo path

export default function TopBar() {
  return (
    <div className="header-top">
      <Link to="/home" className="home-link">
        <img src={assets.logo} alt="Logo" className="logo" />
        <h1 className="title">Eatophia</h1>
      </Link>
    </div>
  );
}
