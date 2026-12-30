import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./contact.css";

function Contact() {
    const [searchParams] = useSearchParams();
    const carName = searchParams.get("car") || "";
    const isPurchaseInquiry = searchParams.get("intent") === "buy";
    const [sent, setSent] = useState(false);
    const [form, setForm] = useState(() => ({
        name: "",
        email: "",
        subject: isPurchaseInquiry ? "Vehicle purchase" : "",
        message: isPurchaseInquiry && carName ? `I’m interested in purchasing the ${carName}. Please share the next steps.` : "",
    }));

    const updateForm = (event) => {
        setSent(false);
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const submitForm = (event) => {
        event.preventDefault();
        setSent(true);
        setForm({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <main className="contact-page">
            <section className="contact-hero"><p className="contact-kicker">WE’RE HERE TO HELP</p><h1>Let’s talk about<br /><span>your next drive.</span></h1><p>Questions about a car, a booking, or where to go? Send us a note and our team will be glad to help.</p></section>

            <section className="contact-layout">
                <div className="contact-info"><p className="contact-kicker">GET IN TOUCH</p><h2>We’d love to<br />hear from you.</h2><p className="contact-intro">Reach out in whichever way works best. We’re available around the clock for your rental questions.</p>
                    <a className="contact-detail" href="tel:+919876543210"><span className="contact-detail-icon" aria-hidden="true">☎</span><span><small>CALL OUR TEAM</small><strong>+91 98765 43210</strong></span><b aria-hidden="true">↗</b></a>
                    <a className="contact-detail" href="mailto:hello@driveeasy.com"><span className="contact-detail-icon" aria-hidden="true">✉</span><span><small>EMAIL US</small><strong>hello@driveeasy.com</strong></span><b aria-hidden="true">↗</b></a>
                    <div className="contact-detail contact-address"><span className="contact-detail-icon" aria-hidden="true">⌖</span><span><small>VISIT US</small><strong>Ahmedabad, Gujarat, India</strong></span></div>
                    <div className="contact-hours"><span>SUPPORT HOURS</span><strong>We’re here 24 hours a day, 7 days a week.</strong></div>
                </div>

                <div className="contact-form-card"><div className="contact-form-heading"><div><span>DROP US A LINE</span><h2>Send a message</h2></div><span className="contact-required">* Required</span></div>
                    {sent ? <div className="contact-success" role="status"><span aria-hidden="true">✓</span><h3>Thanks for reaching out.</h3><p>Your message is ready. Our team will be in touch soon.</p><button type="button" onClick={() => setSent(false)}>Send another message</button></div> : <form className="contact-form" onSubmit={submitForm}>
                        <label>Your name *<input name="name" autoComplete="name" value={form.name} onChange={updateForm} placeholder="How should we address you?" required /></label>
                        <label>Email address *<input name="email" type="email" autoComplete="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required /></label>
                        <label>What can we help with?<select name="subject" value={form.subject} onChange={updateForm}><option value="">Choose a topic (optional)</option><option>Vehicle purchase</option><option>Booking question</option><option>Choosing a car</option><option>Long-term rental</option><option>Something else</option></select></label>
                        <label>Your message *<textarea name="message" value={form.message} onChange={updateForm} placeholder="Tell us a little about what you need..." rows="5" required /></label>
                        <button type="submit">Send your message <span aria-hidden="true">→</span></button>
                        <p className="contact-form-note">We’ll only use your details to reply to your message.</p>
                    </form>}
                </div>
            </section>
      <section className="contact-bottom"><span>Still deciding where to start?</span><Link to="/our-cars">Explore our cars <span aria-hidden="true">→</span></Link></section>
        </main>
    );
}

export default Contact;
