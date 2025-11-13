import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { pizzaData } from "./data.js";

// Header
function Header() {
  const hour = new Date().getHours();
  const openHour = 10;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour < closeHour;

  
  return (
    <header className="header">
      <h1>Naufal’s Pizza Place</h1>
      {isOpen && <p className="tagline">Authentic Italian Cuisine</p>}
    </header>
  );
}

// Pizza Component
function Pizza({ name, ingredients, price, photoName, soldOut }) {
  return (
    <div className={`pizza ${soldOut ? "sold-out" : ""}`}>
      <img src={photoName} alt={name} />
      <h2>{name}</h2>
      <p>{ingredients}</p>
      <span>{soldOut ? "SOLD OUT" : `$${price}`}</span>
    </div>
  );
}

// Menu
function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      <div className="pizzas">
        {pizzaData.map((pizza) => (
          <Pizza key={pizza.name} {...pizza} />
        ))}
      </div>
    </main>
  );
}

// Order component for open hours
function Order({ openHour, closeHour }) {
  return (
    <div className="order">
      <p>
        We're currently open ({openHour}:00 – {closeHour}:00)
      </p>
      <button>Order</button>
    </div>
  );
}

// Footer
function Footer() {
  const hour = new Date().getHours();
  const openHour = 10;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour < closeHour;

  return (
    <footer className="footer">
      {isOpen ? (
        <Order openHour={openHour} closeHour={closeHour} />
      ) : (
        <p>Sorry, we're closed</p>
      )}
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

// Render
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
