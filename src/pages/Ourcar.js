import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { addToCart } from "../cartStore";
import { getWishlist, subscribeToWishlist, toggleWishlist } from "../wishlistStore";
import "./ourcar.css";
import "./car-details.css";

export const cars = [
    { name: "BMW 3 Series", category: "Luxury", transmission: "Automatic", seats: 5, fuel: "Petrol", dailyRate: 4500, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85", badge: "Popular" },
    { name: "Range Rover Evoque", category: "SUV", transmission: "Automatic", seats: 5, fuel: "Diesel", dailyRate: 7200, image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", badge: "Premium" },
    { name: "Mercedes-Benz C-Class", category: "Luxury", transmission: "Automatic", seats: 5, fuel: "Petrol", dailyRate: 5800, image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85", badge: "" },
    { name: "Porsche 911 Carrera", category: "Sports", transmission: "Automatic", seats: 2, fuel: "Petrol", dailyRate: 12000, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85", badge: "Limited" },
    { name: "Toyota Fortuner", category: "SUV", transmission: "Automatic", seats: 7, fuel: "Diesel", dailyRate: 6500, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85", badge: "" },
    { name: "Mini Cooper S", category: "Compact", transmission: "Automatic", seats: 4, fuel: "Petrol", dailyRate: 3500, image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85", badge: "City favorite" },
    { name: "Audi A6", category: "Luxury", transmission: "Automatic", seats: 5, fuel: "Petrol", dailyRate: 5500, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85", badge: "New" },
    { name: "Lexus ES 300h", category: "Luxury", transmission: "Automatic", seats: 5, fuel: "Hybrid", dailyRate: 6000, image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=85", badge: "Comfort pick" },
    { name: "Jeep Wrangler", category: "SUV", transmission: "Automatic", seats: 5, fuel: "Petrol", dailyRate: 7000, image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1000&q=85", badge: "Adventure ready" },
    { name: "Hyundai Creta", category: "SUV", transmission: "Automatic", seats: 5, fuel: "Diesel", dailyRate: 3000, image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", badge: "Family favorite" },
    { name: "Tesla Model 3", category: "Electric", transmission: "Automatic", seats: 5, fuel: "Electric", dailyRate: 5000, image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=85", badge: "Electric" },
    { name: "Honda City", category: "Compact", transmission: "Automatic", seats: 5, fuel: "Petrol", dailyRate: 2500, image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=85", badge: "Easy city drive" },
];

export const testimonials = [
    { quote: "The car was spotless, and the booking process felt straightforward.", name: "Aarav Mehta", detail: "Weekend in a BMW 3 Series", rating: 5 },
    { quote: "The SUV was ready on time and made our family road trip comfortable from start to finish.", name: "Priya Nair", detail: "Family trip in a Range Rover Evoque", rating: 5 },
    { quote: "Great car, clear pricing, and a smooth pickup. I would happily book again.", name: "Rohan Kapoor", detail: "City drive in a Mercedes-Benz C-Class", rating: 5 },
];

function OurCars() {
    const [category, setCategory] = useState("All cars");
    const [selectedCar, setSelectedCar] = useState(null);
    const [addedCar, setAddedCar] = useState("");
    const [testimonialIndex, setTestimonialIndex] = useState(0);
    const [wishlist, setWishlist] = useState(getWishlist);
    const filteredCars = category === "All cars" ? cars : cars.filter((car) => car.category === category);

    useEffect(() => {
        if (!selectedCar) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setSelectedCar(null);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [selectedCar]);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setTestimonialIndex((current) => (current + 1) % testimonials.length);
        }, 6000);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => subscribeToWishlist(() => setWishlist(getWishlist())), []);
    const isSaved = (car) => wishlist.some((item) => item.name === car.name);

    const changeTestimonial = (direction) => {
        setTestimonialIndex((current) => (current + direction + testimonials.length) % testimonials.length);
    };

    return (
        <main className="cars-page">
            <section className="cars-intro"><p className="cars-eyebrow">THE DRIVE IS YOURS</p><h1>Find your <span>perfect ride.</span></h1><p>From quick city trips to weekends away, thereâ€™s a car for every kind of plan.</p></section>
            <section className="cars-catalog" aria-label="Cars for sale">
                <div className="cars-toolbar"><div className="cars-filters" aria-label="Filter cars by type">{["All cars", "Luxury", "SUV", "Sports", "Compact", "Electric"].map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={category === item ? "active" : ""}>{item}</button>)}</div></div>
                <p className="cars-count">Showing <strong>{filteredCars.length}</strong> available {filteredCars.length === 1 ? "car" : "cars"}</p>
                <div className="cars-grid" aria-label="Available cars">{filteredCars.map((car) => <article className="car-card" key={car.name}><button type="button" className="car-card-image" onClick={() => setSelectedCar(car)} aria-label={`View details for ${car.name}`}><img src={car.image} alt="" loading="lazy" />{car.badge && <span className="car-badge">{car.badge}</span>}<span className="car-image-hint">View details â†—</span></button><button type="button" className={`wishlist-toggle${isSaved(car) ? " is-saved" : ""}`} onClick={() => toggleWishlist(car)} aria-label={`${isSaved(car) ? "Remove" : "Add"} ${car.name} ${isSaved(car) ? "from" : "to"} wishlist`} aria-pressed={isSaved(car)}>{isSaved(car) ? "\u2665" : "\u2661"}</button><div className="car-card-content"><div className="car-card-title"><div><p>{car.category} car</p><button type="button" className="car-name-button" onClick={() => setSelectedCar(car)}>{car.name}</button></div><div className="car-price"><strong>₹{car.dailyRate.toLocaleString("en-IN")} / day</strong></div></div><div className="car-specs"><span> {car.seats} seats</span><span> {car.transmission}</span><span> {car.fuel}</span></div><div className="car-actions"><button type="button" className="car-add-btn" onClick={() => { addToCart(car); setAddedCar(car.name); }}>{addedCar === car.name ? "Added to cart" : "Add to cart"}</button><Link to={"/booking?car=" + encodeURIComponent(car.name)} className="car-book-btn car-book-request">Book a car</Link></div></div></article>)}</div>
            </section>
            <section className="car-testimonials" aria-label="Customer testimonials">
                <div className="car-testimonials-heading"><p className="cars-eyebrow">GOOD DRIVES, GOOD WORDS</p><h2>Drivers <span>love the ride.</span></h2></div>
                <div className="testimonial-slider" aria-live="polite">
                    
                    <blockquote key={testimonialIndex} className="testimonial-quote">{testimonials[testimonialIndex].quote}</blockquote>
                    <div className="testimonial-author"><strong>{testimonials[testimonialIndex].name}</strong><span>{testimonials[testimonialIndex].detail}</span></div>
                    <div className="testimonial-controls">
                        <button type="button" onClick={() => changeTestimonial(-1)} aria-label="Previous testimonial">{"\u2039"}</button>
                        <div className="testimonial-dots">
                            {testimonials.map((testimonial, index) => <button key={testimonial.name} type="button" className={testimonialIndex === index ? "active" : ""} onClick={() => setTestimonialIndex(index)} aria-label={`Show testimonial from ${testimonial.name}`} aria-current={testimonialIndex === index ? "true" : undefined} />)}
                        </div>
                        <button type="button" onClick={() => changeTestimonial(1)} aria-label="Next testimonial">{"\u203A"}</button>
                    </div>
                </div>
            </section>            {selectedCar && <div className="car-modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) setSelectedCar(null); }}><section className="car-details-modal" role="dialog" aria-modal="true" aria-labelledby="car-details-title"><button type="button" className="car-modal-close" onClick={() => setSelectedCar(null)} aria-label="Close car details">Ã—</button><img className="car-modal-image" src={selectedCar.image} alt={selectedCar.name} /><div className="car-modal-content"><p className="car-modal-category">{selectedCar.category} CAR{selectedCar.badge ? ` Â· ${selectedCar.badge.toUpperCase()}` : ""}</p><h2 id="car-details-title">{selectedCar.name}</h2><p className="car-modal-description">A comfortable, well-equipped choice for your next journey. Contact us to discuss purchasing this car.</p><div className="car-modal-specs"><div><span>Seats</span><strong>{selectedCar.seats} people</strong></div><div><span>Transmission</span><strong>{selectedCar.transmission}</strong></div><div><span>Fuel</span><strong>{selectedCar.fuel}</strong></div></div><div className="car-modal-footer"><p><strong>₹{selectedCar.dailyRate.toLocaleString("en-IN")} / day</strong></p><button type="button" className="car-modal-add-btn" onClick={() => { addToCart(selectedCar); setAddedCar(selectedCar.name); }}>{addedCar === selectedCar.name ? "Added to cart" : "Add to cart"}</button><Link to={"/booking?car=" + encodeURIComponent(selectedCar.name)} className="car-modal-book car-modal-book-request">Book a car</Link></div></div></section></div>}
            <section className="cars-help"><span>Need help choosing?</span><p>Our team can help with pricing and the purchase process.</p><Link to="/contact">Talk to our team <span aria-hidden="true">â†’</span></Link></section>
        </main>
    );
}

export default OurCars;
