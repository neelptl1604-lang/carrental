import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCart, removeFromCart, subscribeToCart } from "../cartStore";
import "./cart.css";

function Cart() {
  const [items, setItems] = useState(getCart);

  useEffect(() => subscribeToCart(() => setItems(getCart())), []);


  return (
    <main className="cart-page">
      <section className="cart-heading">
        <p>YOUR SELECTION</p>
        <h1>Shopping <span>cart.</span></h1>
        <div>{items.length} {items.length === 1 ? "car" : "cars"} added</div>
      </section>
      <section className="cart-content" aria-label="Cars in your cart">
        {items.length === 0 ? (
          <div className="cart-empty">
            <h2>Your cart is empty</h2>
            <p>Browse the cars and add the ones you’re interested in.</p>
            <Link to="/our-cars">Explore cars</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((car) => (
                <article className="cart-item" key={car.name}>
                  <img src={car.image} alt={car.name} />
                  <div className="cart-item-info">
                    <span>{car.category} car</span>
                    <h2>{car.name}</h2>
                    <p>{car.seats} seats · {car.transmission} · {car.fuel}</p>
                    <strong>{car.salePrice || "Price on request"}</strong>
                  </div>
                  <button type="button" className="cart-remove" onClick={() => removeFromCart(car.name)} aria-label={`Remove ${car.name} from cart`}>Remove</button>
                </article>
              ))}
            </div>
            <aside className="cart-summary">
              <div><span>Items</span><strong>{items.length}</strong></div>
              <p>Our team will confirm pricing and availability with you.</p>
              <Link to="/checkout">Proceed to checkout <span aria-hidden="true">→</span></Link>
            </aside>
          </>
        )}
      </section>
    </main>
  );
}

export default Cart;
