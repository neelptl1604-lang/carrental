import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { addToCart } from "../cartStore";
import { cars } from "./Ourcar";
import "./car-page.css";

function CarPage() {
  const [searchParams] = useSearchParams();
  const car = cars.find((item) => item.name === searchParams.get("name"));
  const [added, setAdded] = useState(false);

  if (!car) {
    return (
      <main className="car-page car-page-empty">
        <h1>Car not found</h1>
        <p>Choose a car from our current selection.</p>
        <Link to="/our-cars">Browse cars</Link>
      </main>
    );
  }

  return (
    <main className="car-page">
      <Link className="car-page-back" to="/our-cars">← Back to cars</Link>
      <section className="car-page-layout">
        <div className="car-page-photo">
          <img src={car.image} alt={car.name} />
          {car.badge && <span>{car.badge}</span>}
        </div>
        <div className="car-page-info">
          <p className="car-page-category">{car.category} CAR</p>
          <h1>{car.name}</h1>
          <p className="car-page-price">₹{car.dailyRate.toLocaleString("en-IN")} / day</p>
          <p className="car-page-description">Daily rental rate shown above. Your estimated total depends on the number of rental days.</p>
          <div className="car-page-specs">
            <div><span>Seats</span><strong>{car.seats} people</strong></div>
            <div><span>Transmission</span><strong>{car.transmission}</strong></div>
            <div><span>Fuel</span><strong>{car.fuel}</strong></div>
          </div>
          <div className="car-page-actions">
            <button type="button" onClick={() => { addToCart(car); setAdded(true); }}>{added ? "Added to cart" : "Add to cart"}</button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CarPage;
