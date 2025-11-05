import { useMemo, useState } from "react";
import "./App.css";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const items = [
    "Broccoli 🥦",
    "Carrot 🥕",
    "Garlic 🧄",
    "Potato 🥔",
    "Eggplant 🍆",
    "Bell Pepper 🫑",
    "Tomato 🍅",
    "Cucumber 🥒",
    "Lettuce 🥬",
    "Sweet Potato 🍠",
    "Cauliflower 🥦",
    "Peas 🫛",
    "Leek 🧄",
    "Chili Pepper 🌶️",
  ];

  const handlechange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filterItems = useMemo(() => {
    return items.filter((item) =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, items]);

  return (
    <>
      <div className="container">
        <div className="content">
          <h2>🌶️🥬🫑 Vegetables Filter 🍠🥔🥕</h2>
          <input
            type="text"
            placeholder="Search Items"
            value={searchTerm}
            onChange={handlechange}
          />

          <ul>
            {filterItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default App;
