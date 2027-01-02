import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getCart, subscribeToCart } from "../cartStore";
import { getWishlist, subscribeToWishlist } from "../wishlistStore";
import { getClientSession, signOutAccount, subscribeToClientSession } from "../accountStore";
import "./header.css";

function Header() {
  const { pathname } = useLocation();
  const [cartCount, setCartCount] = useState(() => getCart().length);
  const [wishlistCount, setWishlistCount] = useState(() => getWishlist().length);
  const [clientSession, setClientSession] = useState(() => getClientSession());

  useEffect(() => subscribeToCart(() => setCartCount(getCart().length)), []);
  useEffect(() => subscribeToWishlist(() => setWishlistCount(getWishlist().length)), []);
  useEffect(() => subscribeToClientSession(() => setClientSession(getClientSession())), []);
  useEffect(() => setClientSession(getClientSession()), [pathname]);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" aria-label="DriveEasy home">
          <img src="/driveeasy-logo.svg" alt="DriveEasy" />
        </Link>

        <nav className="navbar" aria-label="Main navigation">
          <Link className="nav-active" to="/">Home</Link>
          <Link to="/our-cars">Cars</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>

        <div className="header-buttons">
          {clientSession ? (
            <>
              <span className="client-session-name">Hi, {clientSession.name}</span>
              <button type="button" className="logout-btn" onClick={signOutAccount}>Logout</button>
            </>
          ) : (
            <Link to="/login" className="login-btn">Login / Sign up</Link>
          )}
          <Link to="/admin-login" className="header-admin-login">Admin login</Link>
          <Link to="/wishlist" className="header-heart" aria-label={`Wishlist, ${wishlistCount} saved cars`}><span aria-hidden="true">♥</span><b>{wishlistCount}</b></Link>
          <Link to="/cart" className="header-cart" aria-label={`Cart, ${cartCount} cars`}><span aria-hidden="true">▣</span><b>{cartCount}</b></Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
