import Lottie from "lottie-react";
import assets from "../assets/assets"; // replace with your actual path

export default function RobotAssistant() {
  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, width: 120, zIndex: 1000 }}>
      <Lottie animationData={assets.Robot} loop autoplay />
    </div>
  );
}
