import React from "react";
import { Link } from "react-router-dom";
import "./home.css";

const featuredCars = [
  { name: "BMW 3 Series", type: "Luxury sedan · Automatic", price: "₹4,500", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85", tag: "Popular" },
  { name: "Range Rover Evoque", type: "Premium SUV · Automatic", price: "₹7,200", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", tag: "Premium" },
  { name: "Mercedes-Benz C-Class", type: "Luxury sedan · Automatic", price: "₹5,800", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85", tag: "Best value" },
];

function Home() {
  return (
    <main className="home-page">
      <section className="home-hero" aria-label="DriveEasy self-drive cars">
        <div className="home-hero-content">
          <p className="home-eyebrow home-location"><span aria-hidden="true">⌖</span> Self-drive cars in Ahmedabad</p>
          <h1>Freedom has four<br />wheels. <em>You’re</em> driving.</h1>
          <p className="home-hero-copy">Choose a verified car, pick your dates and get it delivered to your doorstep, from Bodakdev to SG Highway and SVPI Airport.</p>
          <div className="home-trust-cards">
            <div><span className="trust-icon" aria-hidden="true">☆</span><span><strong>5.0 rated</strong><small>3k+ happy drives</small></span></div>
            <div><span className="trust-icon" aria-hidden="true">♢</span><span><strong>Verified hosts</strong><small>Inspected, sanitized cars</small></span></div>
            <div><span className="trust-icon" aria-hidden="true">◷</span><span><strong>24×7 RSA</strong><small>Real local team</small></span></div>
          </div>
        </div>
        <div className="home-mascot-wrap" aria-hidden="true">
          <div className="home-mascot-circle" />
          <svg className="home-mascot" viewBox="0 0 380 420">
            <path d="M94 115 24 84l22 44-33 2 72 30M286 115l70-31-22 44 33 2-72 30" fill="#55565a" stroke="#292b30" strokeWidth="8" strokeLinejoin="round" />
            <path d="M115 294 102 363l35 9 24-65M254 294l19 69-35 9-27-65" fill="#171c25" stroke="#11151d" strokeWidth="8" strokeLinejoin="round" />
            <path d="M132 202q-51 13-49 83l18 30h182l17-31q-4-68-51-82z" fill="#171c25" stroke="#11151d" strokeWidth="8" />
            <path d="M132 211q57 23 116 0l14 22-22 10-12 60H143l-12-60-22-10z" fill="#f15a18" stroke="#d9470d" strokeWidth="5" />
            <path d="M151 233h78l-9 63h-60z" fill="#202733" />
            <path d="M102 226q-28 8-24 37l7 29q5 13 16 5l12-19-5-43M278 226q27 7 24 35l-7 31q-6 13-17 4l-12-18 5-43" fill="#f0f1f3" stroke="#bfc3c8" strokeWidth="6" />
            <path d="M120 214q-50-36-67-2l-20 31q-6 11 8 17l31 9 38-21M260 214q50-36 67-2l20 31q6 11-8 17l-31 9-38-21" fill="#171c25" stroke="#11151d" strokeWidth="8" />
            <path d="M103 241 69 257M277 241l34 16" stroke="#f15a18" strokeWidth="9" />
            <circle cx="190" cy="127" r="91" fill="#ef5a16" stroke="#ce3e08" strokeWidth="8" />
            <circle cx="190" cy="127" r="69" fill="#171a20" stroke="#4d5055" strokeWidth="7" />
            <path d="M190 82v43l-32 73 32-17 32 17-32-73V82" fill="#f5f5f3" />
            <path d="M187 148v22m6-22v22" stroke="#ef5a16" strokeWidth="4" />
            <path d="M98 370q-8 18 8 21h46q12-5 1-18l-19-7-35 4M238 370q-3 17 10 21h46q13-7-1-19l-21-6-34 4" fill="#f2f3f4" stroke="#b9bdc3" strokeWidth="5" />
            <path d="M94 174q-19 5-14 23 4 14 19 10l18-7-4-20zM279 174q18 5 14 23-4 14-18 10l-18-7 4-20z" fill="#f0f1f3" stroke="#bfc3c8" strokeWidth="5" />
            <path d="M91 190q-12 34-4 51l13 2 10-25M289 190q12 34 4 51l-13 2-10-25" fill="none" stroke="#f0f1f3" strokeWidth="8" strokeLinecap="round" />
            <path d="M94 230q-4 13 8 14l10-3 3-10-10-5z" fill="#777b81" /><circle cx="105" cy="243" r="5" fill="#ef5a16" />
            <path d="M105 248v28m-8-3 8 7 8-7" fill="none" stroke="#777b81" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      <section className="home-search-wrap" aria-label="Plan your rental">
        <form className="home-search" action="/booking" method="get">
          <label><span>Pickup location</span><input name="location" placeholder="Where are you going?" /></label>
          <label><span>Pickup date</span><input name="pickup" type="date" /></label>
          <label><span>Return date</span><input name="returnDate" type="date" /></label>
          <button type="submit">Find a car <span aria-hidden="true">→</span></button>
        </form>
      </section>

      <section className="home-section home-featured">
        <div className="home-section-heading"><div><p className="home-eyebrow">A FEW CUSTOMER FAVORITES</p><h2>Choose your <span>kind of drive.</span></h2></div><Link className="home-outline-btn" to="/our-cars">View all cars <span aria-hidden="true">→</span></Link></div>
        <div className="featured-grid">{featuredCars.map((car) => <article className="featured-card" key={car.name}><div className="featured-image"><img src={car.image} alt={car.name} loading="lazy" /><span>{car.tag}</span></div><div className="featured-details"><div><h3>{car.name}</h3><p>{car.type}</p></div><div className="featured-price"><strong>{car.price}</strong><span>per day</span></div></div><div className="featured-actions"><Link to={`/booking?car=${encodeURIComponent(car.name)}`} className="featured-book">Book this car <span aria-hidden="true">→</span></Link></div></article>)}</div>
      </section>
      <section className="home-stats" aria-label="DriveEasy at a glance"><div><strong>120+</strong><span>Cars to choose from</span></div><div><strong>4.9/5</strong><span>Customer rating</span></div><div><strong>24/7</strong><span>Roadside support</span></div></section>
      <section className="home-section home-how" id="how-it-works"><div className="home-section-heading"><div><p className="home-eyebrow">THREE SIMPLE STEPS</p><h2>Out the door, <span>and on your way.</span></h2></div></div><div className="steps-grid"><article><span className="step-number">01</span><h3>Pick your car</h3><p>Browse our fleet and find the right car for your plans and budget.</p></article><article><span className="step-number">02</span><h3>Choose your dates</h3><p>Tell us when and where you need your ride. We’ll take care of the details.</p></article><article><span className="step-number">03</span><h3>Enjoy the ride</h3><p>Collect your keys and make the most of every mile ahead.</p></article></div></section>
      <section className="home-cta"><div><p className="home-eyebrow">READY WHEN YOU ARE</p><h2>Good roads are<br />calling your name.</h2></div><Link to="/our-cars" className="home-primary-btn">Find your car <span aria-hidden="true">→</span></Link></section>
    </main>
  );
}

export default Home;
