import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { cars } from "./Ourcar";
import { addBooking, updateBookingPayment } from "../admin/adminStore";
import "./booking.css";

function Booking() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [paymentStep, setPaymentStep] = useState(false);
  const [activeBooking, setActiveBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("Pay at pickup");
  const paymentOptions = [
    { value: "Pay at pickup", mark: "₹", note: "Pay when you collect the car." },
    { value: "UPI", mark: "UPI", note: "Demo payment. No money will be charged." },
    { value: "Credit / debit card", mark: "CARD", note: "Demo payment. No card details are collected." },
  ];
  const [form, setForm] = useState({ name: "", email: "", phone: "", car: searchParams.get("car") || "", pickup: "", returnDate: "", location: searchParams.get("location") || "" });
  const today = new Date().toISOString().slice(0, 10);
  const update = (event) => { setSubmitted(false); setForm({ ...form, [event.target.name]: event.target.value }); };
  const selectedCar = cars.find((car) => car.name === form.car);
  const rentalDays = form.pickup && form.returnDate
    ? Math.max(1, Math.ceil((Date.parse(form.returnDate + "T00:00:00Z") - Date.parse(form.pickup + "T00:00:00Z")) / 86400000))
    : 0;
  const rentalTotal = selectedCar && rentalDays ? selectedCar.dailyRate * rentalDays : 0;
  const submit = (event) => {
    event.preventDefault();
    if (!selectedCar || !rentalDays) return;
    if (!paymentStep) {
      const booking = addBooking({ ...form, rentalDays, total: rentalTotal, status: "Confirmed", paymentStatus: "Pending" });
      setActiveBooking(booking);
      setPaymentStep(true);
      return;
    }
    const paymentStatus = paymentMethod === "Pay at pickup" ? "Due at pickup" : "Paid (demo)";
    updateBookingPayment(activeBooking.id, { paymentMethod, paymentStatus });
    setSubmitted(true);
  };

  return <main className="booking-page">
    <section className="booking-heading"><p>DRIVEEASY BOOKINGS</p><h1>Let’s get you <span>on the road.</span></h1><div>Share a few details and we’ll be in touch to confirm your ride.</div></section>
    <section className="booking-layout">
      <aside className="booking-aside"><span className="booking-aside-kicker">A BETTER WAY TO GO</span><h2>Your trip.<br /><em>Your rules.</em></h2><p>Choose the car that fits your plans and let us handle the rest.</p><div className="booking-perk"><b>01</b><div><strong>Easy pickup</strong><span>Pick a convenient place to collect your car.</span></div></div><div className="booking-perk"><b>02</b><div><strong>Clear pricing</strong><span>Know what you’re paying before you confirm.</span></div></div><div className="booking-perk"><b>03</b><div><strong>Here to help</strong><span>Our team is available whenever you need us.</span></div></div><Link to="/our-cars" className="booking-back-link">← Browse the fleet</Link></aside>
      <div className="booking-form-card"><div className="booking-form-title"><div><span>{paymentStep ? "PAYMENT" : "YOUR DETAILS"}</span><h2>{paymentStep ? "Booking confirmed" : "Book your car"}</h2></div><span className="booking-step">STEP {paymentStep ? "2" : "1"} OF 2</span></div>
        {submitted ? <div className="booking-success" role="status"><div className="booking-check">✓</div><h3>Booking confirmed!</h3><p>Thanks, {form.name}. Your {form.car} is booked for {rentalDays} {rentalDays === 1 ? "day" : "days"}. Estimated rental total: ₹{rentalTotal.toLocaleString("en-IN")}. Payment: {paymentMethod === "Pay at pickup" ? "Due at pickup" : "Paid (demo)"}.</p><button type="button" onClick={() => { setSubmitted(false); setPaymentStep(false); setActiveBooking(null); setPaymentMethod("Pay at pickup"); }}>Book another car</button></div> : paymentStep ? <section className="booking-payment-step" aria-label="Complete payment">
          <div className="booking-payment-summary"><span>Booking #{String(activeBooking.id).slice(-7)}</span><strong>{form.car} · {rentalDays} {rentalDays === 1 ? "day" : "days"}</strong><b>₹{rentalTotal.toLocaleString("en-IN")}</b></div>
          <div className="booking-payment-options" aria-label="Payment options"><h3>Choose how you’d like to pay</h3>{paymentOptions.map((option) => <label className={paymentMethod === option.value ? "selected" : ""} key={option.value}><input type="radio" name="paymentMethod" value={option.value} checked={paymentMethod === option.value} onChange={(event) => setPaymentMethod(event.target.value)} /><span className="payment-method-mark">{option.mark}</span><span><strong>{option.value}</strong><small>{option.note}</small></span></label>)}</div>
          <button className="booking-submit" type="button" onClick={submit}>{paymentMethod === "Pay at pickup" ? "Confirm — pay at pickup" : `Pay ₹${rentalTotal.toLocaleString("en-IN")} (demo)`} <span aria-hidden="true">→</span></button>
          <p className="booking-note">Online payment is simulated for this demo; no money is collected.</p>
        </section> : <form className="booking-form" onSubmit={submit}>
          <label>Full name<input name="name" autoComplete="name" value={form.name} onChange={update} placeholder="Your name" required /></label>
          <div className="booking-fields-row"><label>Email address<input type="email" name="email" autoComplete="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label><label>Phone number<input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} placeholder="+91 98765 43210" required /></label></div>
          <label>Choose your car<select name="car" value={form.car} onChange={update} required><option value="">Select a car</option>{cars.map((car) => <option key={car.name} value={car.name}>{car.name} — ₹{car.dailyRate.toLocaleString("en-IN")} / day</option>)}</select></label>
          <div className="booking-fields-row"><label>Pickup date<input type="date" name="pickup" min={today} value={form.pickup} onChange={update} required /></label><label>Return date<input type="date" name="returnDate" min={form.pickup || today} value={form.returnDate} onChange={update} required /></label></div>
          {selectedCar && <div className="booking-price-summary"><div><span>Daily rate</span><strong>₹{selectedCar.dailyRate.toLocaleString("en-IN")} / day</strong></div>{rentalDays > 0 && <div><span>Estimated rental ({rentalDays} {rentalDays === 1 ? "day" : "days"})</span><strong>₹{rentalTotal.toLocaleString("en-IN")}</strong></div>}</div>}
          <label>Pickup location<input name="location" value={form.location} onChange={update} placeholder="City or pickup address" required /></label>
          <button className="booking-submit" type="submit">Confirm booking <span aria-hidden="true">→</span></button>
          <p className="booking-note">After your booking is confirmed, you can pay online (demo) or at pickup.</p>
        </form>}
      </div>
    </section>
  </main>;
}

export default Booking;
