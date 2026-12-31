import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { addBooking, updateBookingPayment } from "../admin/adminStore";
import { clearCart, getCart, subscribeToCart } from "../cartStore";
import { cars } from "./Ourcar";
import "./checkout.css";

const paymentOptions = [
  { value: "Pay at pickup", mark: "₹", note: "Pay when you collect the car." },
  { value: "UPI (demo)", mark: "UPI", note: "Demo option. No payment will be charged." },
  { value: "Credit / debit card (demo)", mark: "CARD", note: "Demo option. No card details are collected." },
];

function Checkout() {
  const [items, setItems] = useState(getCart);
  const [bookedCars, setBookedCars] = useState([]);
  const [bookedDays, setBookedDays] = useState(0);
  const [bookedTotal, setBookedTotal] = useState(0);
  const [activeBookingIds, setActiveBookingIds] = useState([]);
  const [complete, setComplete] = useState(false);
  const [paymentStep, setPaymentStep] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Pay at pickup");
  const [form, setForm] = useState({ name: "", email: "", phone: "", pickup: "", returnDate: "", location: "" });
  const today = new Date().toISOString().slice(0, 10);
  const selectedCars = items.map((item) => cars.find((car) => car.name === item.name) || item);
  const rentalDays = form.pickup && form.returnDate
    ? Math.max(1, Math.ceil((Date.parse(form.returnDate + "T00:00:00Z") - Date.parse(form.pickup + "T00:00:00Z")) / 86400000))
    : 0;
  const estimate = selectedCars.reduce((sum, car) => sum + Number(car.dailyRate || 0) * rentalDays, 0);

  useEffect(() => subscribeToCart(() => setItems(getCart())), []);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const completeCheckout = (event) => {
    event.preventDefault();
    if (!items.length || !rentalDays) return;
    const newBookings = items.map((item) => addBooking({
      ...form,
      car: item.name,
      rentalDays,
      status: "Confirmed",
      total: Number((cars.find((car) => car.name === item.name) || item).dailyRate || 0) * rentalDays,
      paymentStatus: "Pending",
    }));
    setBookedCars(items.map((item) => item.name));
    setBookedDays(rentalDays);
    setBookedTotal(estimate);
    setActiveBookingIds(newBookings.map((booking) => booking.id));
    clearCart();
    setPaymentStep(true);
  };

  const completePayment = () => {
    const paymentStatus = paymentMethod === "Pay at pickup" ? "Due at pickup" : "Paid (demo)";
    activeBookingIds.forEach((id) => updateBookingPayment(id, {
      paymentMethod,
      paymentStatus,
    }));
    setComplete(true);
  };

  if (complete) {
    return (
      <main className="checkout-page">
        <section className="checkout-success">
          <span className="checkout-success-mark" aria-hidden="true">✓</span>
          <p className="checkout-kicker">DRIVEEASY BOOKING</p>
          <h1>Bookings confirmed.</h1>
          <p>{bookedCars.length} {bookedCars.length === 1 ? "car is" : "cars are"} now booked for {bookedDays} {bookedDays === 1 ? "day" : "days"}. Total: ₹{bookedTotal.toLocaleString("en-IN")}. Payment: {paymentMethod === "Pay at pickup" ? "Due at pickup" : "Paid (demo)"}.</p>
          <div className="checkout-success-cars">{bookedCars.map((name) => <span key={name}>{name}</span>)}</div>
          <Link to="/our-cars">Browse more cars</Link>
        </section>
      </main>
    );
  }

  if (paymentStep) {
    return (
      <main className="checkout-page">
        <section className="checkout-heading">
          <p className="checkout-kicker">BOOKING CONFIRMED</p>
          <h1>Complete your <span>payment.</span></h1>
          <p>Your bookings are saved. Choose how you’d like to pay.</p>
        </section>
        <section className="checkout-payment-step">
          <div className="checkout-payment-total"><span>{bookedCars.length} {bookedCars.length === 1 ? "car" : "cars"} · {bookedDays} {bookedDays === 1 ? "day" : "days"}</span><strong>₹{bookedTotal.toLocaleString("en-IN")}</strong></div>
          <div className="checkout-payment-options" aria-label="Payment options">
            {paymentOptions.map((option) => <label className={paymentMethod === option.value ? "selected" : ""} key={option.value}><input type="radio" name="paymentMethod" value={option.value} checked={paymentMethod === option.value} onChange={(event) => setPaymentMethod(event.target.value)} /><span className="checkout-payment-mark">{option.mark}</span><span><strong>{option.value}</strong><small>{option.note}</small></span></label>)}
          </div>
          <button className="checkout-submit" type="button" onClick={completePayment}>{paymentMethod === "Pay at pickup" ? "Confirm — pay at pickup" : `Pay ₹${bookedTotal.toLocaleString("en-IN")} (demo)`} <span aria-hidden="true">→</span></button>
          <p className="checkout-demo-note">Online payment is simulated for this demo; no money is collected.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <section className="checkout-heading">
        <p className="checkout-kicker">DRIVEEASY CHECKOUT</p>
        <h1>Complete your <span>booking.</span></h1>
        <p>Enter your trip details. Choose payment after your booking is saved.</p>
      </section>
      {items.length === 0 ? (
        <section className="checkout-empty"><h2>Your cart is empty</h2><p>Add a car to continue to checkout.</p><Link to="/our-cars">Explore cars</Link></section>
      ) : (
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={completeCheckout}>
            <div className="checkout-section-heading"><span>01</span><div><h2>Contact details</h2><p>Booking confirmation will be shown here.</p></div></div>
            <div className="checkout-fields">
              <label>Full name<input name="name" autoComplete="name" value={form.name} onChange={update} required /></label>
              <label>Email address<input type="email" name="email" autoComplete="email" value={form.email} onChange={update} required /></label>
              <label>Phone number<input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} required /></label>
            </div>
            <div className="checkout-section-heading"><span>02</span><div><h2>Your trip</h2><p>These dates and location will apply to every car in your cart.</p></div></div>
            <div className="checkout-fields">
              <label>Pickup date<input type="date" name="pickup" min={today} value={form.pickup} onChange={update} required /></label>
              <label>Return date<input type="date" name="returnDate" min={form.pickup || today} value={form.returnDate} onChange={update} required /></label>
              <label className="checkout-location">Pickup location<input name="location" value={form.location} onChange={update} placeholder="City or pickup address" required /></label>
            </div>
            <button className="checkout-submit" type="submit">Confirm all bookings <span aria-hidden="true">→</span></button>
            <p className="checkout-demo-note">Your bookings will be saved first; payment options appear next.</p>
          </form>
          <aside className="checkout-summary">
            <p className="checkout-kicker">YOUR CART</p>
            <h2>{selectedCars.length} {selectedCars.length === 1 ? "car" : "cars"} selected</h2>
            <div className="checkout-car-list">
              {selectedCars.map((car) => <article className="checkout-car" key={car.name}><img src={car.image} alt={car.name} /><div><strong>{car.name}</strong><span>{car.category} · {car.seats} seats</span></div><b>{car.dailyRate ? "₹" + Number(car.dailyRate).toLocaleString("en-IN") + " / day" : "Price on request"}</b></article>)}
            </div>
            <div className="checkout-total"><span>Estimated total{rentalDays > 0 ? " · " + rentalDays + (rentalDays === 1 ? " day" : " days") : ""}</span><strong>{rentalDays ? "₹" + estimate.toLocaleString("en-IN") : "Select dates"}</strong></div>
            <p className="checkout-summary-note">Each selected car will be added as a separate confirmed booking.</p>
            <Link className="checkout-back" to="/cart">← Back to cart</Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Checkout;
