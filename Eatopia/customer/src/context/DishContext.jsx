import { createContext, useState, useEffect } from "react";
import {
  FaUtensils,
  FaCoffee,
  FaHamburger,
  FaPizzaSlice,
} from "react-icons/fa";
import assets from "../assets/assets";

export const DishContext = createContext();

export function DishProvider({ children }) {
  const [dishes, setDishes] = useState([]);
  const [filteredDishes, setFilteredDishes] = useState([]);
  const [specialDishes, setSpecialDishes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showSpecial, setShowSpecial] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDishes = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/dishes");
      if (!response.ok) throw new Error("Failed to load dishes");
      const data = await response.json();

      const normalized = data.map((dish) => ({
        ...dish,
        id: dish._id,
        category: dish.category
          ? dish.category.charAt(0).toUpperCase() + dish.category.slice(1)
          : "Lunch",
        image: dish.image
          ? `http://localhost:5000${dish.image}`
          : assets.pancakeImg,
      }));

      const sortedData = normalized.sort((a, b) =>
        a.special === b.special ? 0 : a.special ? -1 : 1
      );

      setDishes(sortedData);
      setFilteredDishes(sortedData);
      setSpecialDishes(sortedData.filter((dish) => dish.special).slice(0, 2));
      setError(null);
    } catch (err) {
      console.error("Error loading dishes:", err);
      setError("Failed to load dishes. Please start the backend.");
    } finally {
      setLoading(false);
    }
  };

  const refreshDishes = () => fetchDishes();

  useEffect(() => {
    fetchDishes();
  }, []);

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredDishes(dishes);
    } else {
      setFilteredDishes(
        dishes.filter(
          (dish) =>
            dish.category &&
            dish.category.toLowerCase() === selectedCategory.toLowerCase()
        )
      );
    }
  }, [selectedCategory, dishes]);

  const iconCategories = [
    { name: "All", icon: <FaUtensils size={24} /> },
    { name: "Breakfast", icon: <FaCoffee size={24} /> },
    { name: "Lunch", icon: <FaHamburger size={24} /> },
    { name: "Dinner", icon: <FaPizzaSlice size={24} /> },
  ];

  return (
    <DishContext.Provider
      value={{
        categories: iconCategories,
        selectedCategory,
        setSelectedCategory,
        filteredDishes,
        specialDishes,
        showSpecial,
        setShowSpecial,
        loading,
        error,
        dishes,
        refreshDishes,
      }}
    >
      {children}
    </DishContext.Provider>
  );
}
