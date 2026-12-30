import React from "react";
import { Link } from "react-router-dom";
import "./about.css";

const values = [
    { number: "01", title: "People before paperwork", text: "Renting a car should feel straightforward. We keep the process clear and make time for the people taking the journey." },
    { number: "02", title: "Care in every detail", text: "From a clean cabin to a well-prepared vehicle, we pay attention to the small things that make a drive better." },
    { number: "03", title: "Freedom to explore", text: "A good car gives you room to make the trip your own. We’re here to help you find the right one for the road ahead." },
];

function About() {
    return (
        <main className="about-page">
            <section className="about-hero">
                <p className="about-kicker">A LITTLE ABOUT US</p>
                <h1>We believe the<br /><span>journey matters.</span></h1>
                <p>DriveEasy makes it simple to find a car, get moving, and enjoy the miles in between.</p>
            </section>
            <section className="about-story">
                <div className="about-photo"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85" alt="A sports car ready for the open road" /></div>
                <div className="about-story-copy"><p className="about-kicker">THE DRIVEEASY STORY</p><h2>More freedom.<br /><span>Less fuss.</span></h2><p>We started DriveEasy with a simple idea: getting a rental car should be as enjoyable as the trip itself. No confusing choices, no unnecessary friction—just a well-prepared car and a team ready to help.</p><p>Today, we bring together a range of vehicles for everyday plans, special occasions, and all the journeys that don’t fit neatly into a category. Wherever you’re headed, we’ll help you find a ride that feels right.</p><Link to="/our-cars" className="about-button">Meet the fleet <span aria-hidden="true">→</span></Link></div>
            </section>
            <section className="about-numbers" aria-label="DriveEasy at a glance"><div><strong>120+</strong><span>cars in our range</span></div><div><strong>2,000+</strong><span>happy drivers</span></div><div><strong>24/7</strong><span>help when you need it</span></div><div><strong>4.9/5</strong><span>average customer rating</span></div></section>
            <section className="about-values"><div className="about-values-heading"><p className="about-kicker">WHAT WE’RE HERE FOR</p><h2>Our way of<br /><span>doing things.</span></h2><p>Every part of the experience comes back to making your journey easier, more comfortable, and yours to enjoy.</p></div><div className="about-values-list">{values.map((value) => <article key={value.number}><span>{value.number}</span><div><h3>{value.title}</h3><p>{value.text}</p></div></article>)}</div></section>
            <section className="about-cta"><div><p className="about-kicker">YOUR NEXT CHAPTER STARTS OUT THERE</p><h2>Ready to find your ride?</h2></div><Link to="/booking" className="about-button">Book a car <span aria-hidden="true">→</span></Link></section>
        </main>
    );
}

export default About;
