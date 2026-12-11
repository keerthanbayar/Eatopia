import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Settings from "./pages/Settings"; // Assuming you'll create this page
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Home");

  return (
    <div className="app">
      <Sidebar setActivePage={setActivePage} activePage={activePage} />
      <div className="main">
        {activePage === "Home" && <Home />}
        {activePage === "Products" && <Products />}
        {activePage === "Users" && <Users />}
        {activePage === "Settings" && <Settings />}
      </div>
    </div>
  );
}

export default App;

  