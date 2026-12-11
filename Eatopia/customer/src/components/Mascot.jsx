import assets from "../assets/assets"; // Your mascot image
import "../styles/Mascot.css"; // Import CSS

export default function Mascot() {
  return(
    <div className="mascot-wrapper">
      <div className="speech-bubble">Hi! 👋</div>
      <img src={assets.chef} alt="Cute Mascot" className="mascot" />
    </div>
  );
}
