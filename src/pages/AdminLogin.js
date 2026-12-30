import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setAdminSessionActive } from "../admin/adminStore";
import "./login.css";

const ADMIN_ID = "admin";
const ADMIN_PASSWORD = "admin123";

function AdminLogin() {
  const navigate = useNavigate();
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const signIn = (event) => {
    event.preventDefault();
    if (adminId === ADMIN_ID && password === ADMIN_PASSWORD) {
      setAdminSessionActive(true);
      navigate("/admin");
      return;
    }
    setError("Admin ID or password is incorrect.");
  };

  return (
    <main className="admin-auth-page">
      <section className="admin-auth-card" aria-labelledby="admin-login-title">
        <Link to="/" className="admin-auth-mark" aria-label="DriveEasy home"><img src="/driveeasy-logo.svg" alt="DriveEasy" /></Link>
        <span className="admin-auth-icon" aria-hidden="true">▦</span>
        <p className="admin-auth-kicker">DRIVEEASY WORKSPACE</p>
        <h1 id="admin-login-title">Admin sign in</h1>
        <p className="admin-auth-subtitle">Manage bookings and review customer feedback.</p>
        <form className="admin-auth-form" onSubmit={signIn}>
          <label>Admin ID<input value={adminId} onChange={(event) => { setAdminId(event.target.value); setError(""); }} autoComplete="username" placeholder="Enter admin ID" required /></label>
          <label>Password<input type="password" value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} autoComplete="current-password" placeholder="Enter admin password" required /></label>
          {error && <p className="admin-auth-error" role="alert">{error}</p>}
          <button type="submit">Open dashboard <span aria-hidden="true">→</span></button>
        </form>
        <Link className="admin-auth-back" to="/login">← Back to client login</Link>
        <p className="admin-auth-note">Frontend demo: admin credentials are not verified by a server.</p>
      </section>
    </main>
  );
}

export default AdminLogin;
