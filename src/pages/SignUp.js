import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerAccount } from "../accountStore";
import "./login.css";

function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");

  const updateForm = (event) => {
    setMessage("");
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match. Please check and try again.");
      return;
    }
    const result = registerAccount(form);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    navigate("/signin", { state: { registered: true, email: form.email.trim().toLowerCase() } });
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="signup-title">
        <Link to="/" className="login-brand">Drive<span>Easy</span></Link>
        <p className="login-eyebrow">JOIN DRIVEEASY</p>
        <h1 id="signup-title">Create your account</h1>
        <p className="login-intro">Sign up to make booking and managing your drives easier.</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>Your name
            <input type="text" name="name" autoComplete="name" value={form.name} onChange={updateForm} placeholder="Your full name" required />
          </label>
          <label>Email address
            <input type="email" name="email" autoComplete="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required />
          </label>
          <label>Password
            <input type="password" name="password" autoComplete="new-password" minLength="8" value={form.password} onChange={updateForm} placeholder="At least 8 characters" required />
          </label>
          <label>Confirm password
            <input type="password" name="confirmPassword" autoComplete="new-password" minLength="8" value={form.confirmPassword} onChange={updateForm} placeholder="Enter your password again" required />
          </label>
          <button type="submit">Create account <span aria-hidden="true">→</span></button>
          {message && <p className="login-message" role="status">{message}</p>}
        </form>
        <p className="login-help">Already have an account? <Link to="/signin">Sign in</Link></p>
      </section>
    </main>
  );
}

export default SignUp;
