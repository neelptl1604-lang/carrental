import React from "react";
import { Link } from "react-router-dom";
import "./services.css";

const services = [
  { number:"01", icon:"↗", title:"Self-drive rentals", text:"Take the wheel and set your own pace. Choose a car, pick your dates, and enjoy the freedom of your own trip." },
  { number:"02", icon:"✦", title:"Premium collection", text:"Arrive in comfort and style with a handpicked range of luxury sedans, SUVs, and performance cars." },
  { number:"03", icon:"⌖", title:"Airport pickup", text:"Skip the wait after landing. Arrange a convenient pickup and get straight on with your plans." },
  { number:"04", icon:"◷", title:"Long-term rentals", text:"Need a car for longer? Ask our team about flexible weekly and monthly rental options." },
  { number:"05", icon:"♡", title:"Wedding & occasions", text:"Make the day feel special with a standout vehicle for celebrations, events, and memorable arrivals." },
  { number:"06", icon:"☏", title:"Always-on assistance", text:"Our support team is here around the clock to help with your rental and keep your journey moving." },
];

function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <p className="services-kicker">MORE THAN JUST A CAR</p>
        <h1>Every trip,<br /><span>taken care of.</span></h1>
        <p>Flexible rentals and thoughtful support to make getting there the easy part.</p>
        <Link to="/our-cars" className="services-hero-btn">Explore the fleet <span aria-hidden="true">→</span></Link>
      </section>

      <section className="services-list-section">
        <div className="services-heading">
          <div><p className="services-kicker">DRIVE YOUR WAY</p><h2>Services for <span>every kind of journey.</span></h2></div>
          <p>From a quick city run to a week on the open road, we’ll help you find a rental that fits.</p>
        </div>
        <div className="services-cards">
          {services.map((service) => (
            <article className="rental-service-card" key={service.number}>
              <div className="rental-service-top"><span>{service.number}</span><span className="rental-service-icon" aria-hidden="true">{service.icon}</span></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link to="/booking" aria-label={`Ask about ${service.title}`}>Ask us about this <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="services-promise">
        <div><p className="services-kicker">THE DRIVEEASY DIFFERENCE</p><h2>Good service should<br />feel <span>effortless.</span></h2></div>
        <div className="services-promise-points"><p><b>01</b><span><strong>Clear from the start</strong>Simple options and straightforward rental details.</span></p><p><b>02</b><span><strong>Cars ready to go</strong>Every vehicle is prepared for a comfortable drive.</span></p><p><b>03</b><span><strong>Support along the way</strong>Reach our team whenever you need a hand.</span></p></div>
      </section>

      <section className="services-bottom-cta"><div><p className="services-kicker">LET’S PLAN YOUR NEXT DRIVE</p><h2>Where will the road take you?</h2></div><Link to="/booking">Start a booking <span aria-hidden="true">→</span></Link></section>
    </main>
  );
}

export default Services;
