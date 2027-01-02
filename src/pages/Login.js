import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInAccount } from "../accountStore";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  

  const clientLogin = (event) => {
    event.preventDefault();
    signInAccount(email, password);
    navigate("/our-cars");
  };

  return (
    <main className="client-login-page">
      <div className="client-auth-layout">
        <section className="client-auth-welcome">
          <Link to="/" className="client-auth-brand"><img src="/driveeasy-logo.svg" alt="DriveEasy" /></Link>
          <div className="client-auth-copy"><p>WELCOME BACK</p><h1>Your next drive<br />starts here.</h1><span>Sign in to find your ride, plan your trip, and get back on the road.</span></div>
          <div className="client-auth-perks"><span><b>✓</b> Curated cars</span><span><b>✓</b> Simple booking</span><span><b>✓</b> Local support</span></div>
        </section>
        <section className="client-auth-card" aria-labelledby="client-login-title">
          <p className="client-auth-kicker">CLIENT ACCOUNT</p>
          <h2 id="client-login-title">Client login</h2>
          <p className="client-auth-subtitle">Enter your details to continue.</p>
          <form className="client-login-form" onSubmit={clientLogin}>
            <label>Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
            <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /></label>
            <button type="submit">Login to DriveEasy <span aria-hidden="true">→</span></button>
          </form>
          <p className="client-auth-footer">New to DriveEasy? <Link to="/signup">Create an account</Link></p>
          <Link className="client-admin-link" to="/admin-login">Admin sign in <span aria-hidden="true">→</span></Link>
          <p className="client-demo-note">Frontend demo: credentials are not verified by a server.</p>
        </section>
      </div>
    </main>
  );
}

export default Login;
