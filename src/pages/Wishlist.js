import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { addToCart } from "../cartStore";
import { getWishlist, removeFromWishlist, subscribeToWishlist } from "../wishlistStore";
import "./cart.css";

function Wishlist() {
  const [items, setItems] = useState(getWishlist);
  const [addedCar, setAddedCar] = useState("");

  useEffect(() => subscribeToWishlist(() => setItems(getWishlist())), []);

  return (
    <main className="cart-page">
      <section className="cart-heading">
        <p>SAVED FOR LATER</p>
        <h1>Your <span>wishlist.</span></h1>
        <div>{items.length} {items.length === 1 ? "car" : "cars"} saved</div>
      </section>
      <section className="cart-content" aria-label="Wishlist cars">
        {items.length === 0 ? (
          <div className="cart-empty">
            <h2>Your wishlist is empty</h2>
            <p>Save cars you like and come back to them anytime.</p>
            <Link to="/our-cars">Explore cars</Link>
          </div>
        ) : (
          <div className="cart-items">
            {items.map((car) => (
              <article className="cart-item" key={car.name}>
                <img src={car.image} alt={car.name} />
                <div className="cart-item-info">
                  <span>{car.category} car</span>
                  <h2>{car.name}</h2>
                  <p>{car.seats} seats · {car.transmission} · {car.fuel}</p>
                  <strong>₹{Number(car.dailyRate || 0).toLocaleString("en-IN")} / day</strong>
                </div>
                <div className="wishlist-actions">
                  <button type="button" className="car-add-btn" onClick={() => { addToCart(car); setAddedCar(car.name); }}>
                    {addedCar === car.name ? "Added to cart" : "Add to cart"}
                  </button>
                  <button type="button" className="cart-remove" onClick={() => removeFromWishlist(car.name)} aria-label={`Remove ${car.name} from wishlist`}>Remove</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Wishlist;
