import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signInAccount } from "../accountStore";
import "./login.css";

function SignIn() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const account = signInAccount(email, password);
    if (!account) {
      setMessage("We couldn't find an account with those details. Check your email and password, or create an account.");
      return;
    }
    navigate("/our-cars");
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="signin-title">
        <Link to="/" className="login-brand">Drive<span>Easy</span></Link>
        <p className="login-eyebrow">WELCOME BACK</p>
        <h1 id="signin-title">Sign in to your account</h1>
          <p className="login-intro">Enter your account details to continue to DriveEasy.</p>
          {location.state?.registered && <p className="login-message" role="status">Your account is ready. Sign in to continue.</p>}
        <form className="login-form" onSubmit={handleSubmit}>
          <label>Email address
            <input type="email" name="email" autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setMessage(""); }} placeholder="you@example.com" required />
          </label>
          <label>Password
            <input type="password" name="password" autoComplete="current-password" value={password} onChange={(event) => { setPassword(event.target.value); setMessage(""); }} placeholder="Enter your password" required />
          </label>
          <button type="submit">Sign in <span aria-hidden="true">→</span></button>
          {message && <p className="login-message" role="status">{message}</p>}
        </form>
        <p className="login-help">New to DriveEasy? <Link to="/signup">Create an account</Link></p>
      </section>
    </main>
  );
}

export default SignIn;
