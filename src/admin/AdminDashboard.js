import React, { useMemo, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { cars } from "../pages/Ourcar";
import { deleteBooking, getBookings, isAdminSessionActive, setAdminSessionActive, updateBookingStatus } from "./adminStore";
import "./admin-dashboard.css";

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
const Icon = ({ name }) => {
  const paths = { dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z", cars: "M3 13l2-6h14l2 6v6h-2v-2H5v2H3zm3-4-1 3h14l-1-3zM6 15a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm12 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z", calendar: "M4 4h16v17H4zM8 2v4m8-4v4M4 9h16", people: "M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1zm-6-9a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a3 3 0 1 0 0-6m1 10a4 4 0 0 1 3 4v1h-3", revenue: "M12 2v20m5-16H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0-5v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64" };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name] || paths.dashboard} /></svg>;
};

const nav = [
  { label: "Dashboard", icon: "dashboard", path: "/admin" },
  { label: "All Cars", icon: "cars", path: "/admin/cars" },
  { label: "Bookings", icon: "calendar", path: "/admin/bookings" },
  { label: "Customers", icon: "people", path: "/admin/customers" },
  { label: "Transactions", icon: "revenue", path: "/admin/transactions" },
  { label: "Reports", icon: "dashboard", path: "/admin/reports" },
  { label: "Add a car", icon: "cars", path: "/admin/sell-car" },
  { label: "Settings", icon: "settings", path: "/admin/settings" },
];

function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [authenticated, setAuthenticated] = useState(isAdminSessionActive);
  const [bookings, setBookings] = useState(() => getBookings());
  const page = nav.find((item) => item.path === location.pathname)?.label || "Dashboard";
  const [monthOffset, setMonthOffset] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [sellCarSent, setSellCarSent] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const monthDate = useMemo(() => {
    const today = new Date();

    return new Date(
      today.getFullYear(),
      today.getMonth() + monthOffset,
      1
    );
  }, [monthOffset]);

  const monthName = monthDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const calendarDays = useMemo(() => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();

    const first = new Date(year, month, 1).getDay();

    const count = new Date(year, month + 1, 0).getDate();

    const prevCount = new Date(year, month, 0).getDate();

    return Array.from({ length: 42 }, (_, index) => {
      const day = index - first + 1;

      if (day < 1) {
        return {
          day: prevCount + day,
          outside: true,
        };
      }

      if (day > count) {
        return {
          day: day - count,
          outside: true,
        };
      }

      return {
        day,
        outside: false,
      };
    });
  }, [monthDate]);

  const bookingAmount = (booking) => {
    const listedCar = cars.find((car) => car.name === booking.car);
    return Number(booking.total || booking.amount || booking.price || (listedCar ? listedCar.dailyRate * Number(booking.rentalDays || 1) : 0));
  };
  const revenue = bookings.reduce((sum, item) => sum + bookingAmount(item), 0);
  const signOut = () => { setAdminSessionActive(false); setAuthenticated(false); };
  if (!authenticated) return <Navigate to="/admin-login" replace />;

  return <main className="admin-dashboard">
    <aside className="admin-sidebar">
      <Link to="/" className="admin-sidebar-brand" aria-label="DriveEasy home"><img src="/driveeasy-logo.svg" alt="DriveEasy" /></Link>
      <nav className="admin-sidebar-nav" aria-label="Admin dashboard pages">{nav.map((item) => <Link key={item.label} to={item.path} className={page === item.label ? "active" : ""}><Icon name={item.icon} />{item.label}{item.label === "Bookings" && <b>{bookings.length}</b>}</Link>)}</nav>
      <div className="admin-sidebar-bottom"><button type="button" onClick={signOut}><span aria-hidden="true">↪</span> Log out</button></div>
    </aside>
    <div className="admin-main">
      <header className="admin-topbar"><div className="admin-topbar-title"><Link to="/" className="admin-topbar-brand" aria-label="DriveEasy home"><img src="/driveeasy-logo.svg" alt="DriveEasy" /></Link><h1>{page}</h1></div><div className="admin-profile"><button type="button" aria-label="Search">⌕</button><button type="button" aria-label="Notifications">♧</button><span className="admin-avatar">DE</span><div><strong>DriveEasy</strong><small>Owner</small></div><span className="admin-chevron">⌄</span></div></header>
      {(page === "Dashboard" || page === "Bookings") && <>
        <section className="admin-dashboard-stats" aria-label="Dashboard summary">
          <article><div className="admin-stat-top"><span className="admin-stat-icon"><Icon name="revenue" /></span><span>Total Revenue</span></div><strong>{money(revenue)}</strong><small>Updated today</small></article>
          <article><div className="admin-stat-top"><span className="admin-stat-icon"><Icon name="calendar" /></span><span>Total Bookings</span></div><strong>{bookings.length.toLocaleString()}</strong><small>Across all cars</small></article>
          <article><div className="admin-stat-top"><span className="admin-stat-icon"><Icon name="cars" /></span><span>Total Cars</span></div><strong>{cars.length}</strong><small>Listed in fleet</small></article>
          <article><div className="admin-stat-top"><span className="admin-stat-icon"><Icon name="people" /></span><span>Total Customers</span></div><strong>{new Set(bookings.map((b) => b.email || b.name)).size}</strong><small>Unique customers</small></article>
        </section>
        {page === "Dashboard" && <section className="admin-insights-grid">
          <article className="admin-panel admin-revenue-panel"><div className="admin-panel-heading"><h2>Revenue Statistics</h2><select aria-label="Revenue period"><option>This Month</option><option>Last 6 Months</option><option>This Year</option></select></div><div className="admin-chart"><div className="admin-chart-y"><span>₹20,000</span><span>₹10,000</span><span>₹5,000</span><span>₹1,000</span><span>₹0</span></div><div className="admin-chart-content"><div className="admin-chart-grid"><i /><i /><i /><i /><i /></div><svg className="admin-chart-svg" viewBox="0 0 620 250" preserveAspectRatio="none" role="img" aria-label="Revenue trend from January to June"><defs><linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#e85d2a" stopOpacity=".2" /><stop offset="100%" stopColor="#e85d2a" stopOpacity="0" /></linearGradient></defs><path className="admin-chart-area" d="M0 145 C45 220 100 220 145 145 S235 105 280 145 S365 160 390 95 S465 55 500 105 S575 135 620 48 L620 250 L0 250Z" /><path className="admin-chart-line" d="M0 145 C45 220 100 220 145 145 S235 105 280 145 S365 160 390 95 S465 55 500 105 S575 135 620 48" /><circle cx="405" cy="83" r="8" /></svg><span className="admin-chart-tooltip">₹ 8,567</span><div className="admin-chart-x"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div></div></div></article>
          <article className="admin-panel admin-calendar-panel"><div className="admin-panel-heading"><h2>Booking Schedule</h2></div><div className="admin-calendar-title"><button type="button" aria-label="Previous month" onClick={() => setMonthOffset((v) => v - 1)}>←</button><strong>{monthName}</strong><button type="button" aria-label="Next month" onClick={() => setMonthOffset((v) => v + 1)}>→</button></div><div className="admin-calendar-grid">{["S", "M", "T", "W", "T", "F", "S"].map((day, index) => <b key={day + index}>{day}</b>)}{calendarDays.map((item, index) => <span key={index} className={`${item.outside ? "outside" : ""} ${!item.outside && [4, 5, 12, 21, 22].includes(item.day) ? "booked" : ""}`}>{item.day}</span>)}</div></article>
        </section>}
        <section className="admin-panel admin-bookings-panel"><div className="admin-panel-heading"><h2>Bookings</h2><button className="admin-see-all" type="button" onClick={() => setShowAll((value) => !value)}>{showAll ? "Show less" : "See All"}</button></div>{bookings.length === 0 ? <div className="admin-empty"><strong>No bookings yet</strong><span>Bookings made on this website will appear here.</span></div> : <div className="admin-booking-table-wrap"><table className="admin-booking-table"><thead><tr><th>Booking ID</th><th>Customer Name</th><th>Car Name</th><th>Date</th><th>Amount</th><th>Days</th><th>Status</th><th>Action</th></tr></thead><tbody>{(showAll ? bookings : bookings.slice(0, 5)).map((booking) => <tr key={booking.id}><td>#{String(booking.id).slice(-7)}</td><td><strong>{booking.name || "Customer"}</strong></td><td>{booking.car || "Car rental"}</td><td>{booking.pickup || (booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : "—")}</td><td>{money(bookingAmount(booking))}</td><td>{booking.rentalDays || 1} days</td><td><select className={`admin-status status-${String(booking.status).toLowerCase()}`} value={booking.status} onChange={(event) => setBookings(updateBookingStatus(booking.id, event.target.value))} aria-label={`Status for ${booking.name}`}><option>New</option><option>Contacted</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option></select></td><td><button type="button" className="admin-action" title="View booking" onClick={() => window.alert(`${booking.name || "Customer"} · ${booking.car || "Car rental"}`)}>◉</button><button type="button" className="admin-action" title="Remove booking" onClick={() => setBookings(deleteBooking(booking.id))}>⌫</button></td></tr>)}</tbody></table></div>}</section>
      </>}
      {page === "All Cars" && <section className="admin-panel admin-secondary-panel"><div className="admin-panel-heading"><h2>All Cars</h2><span>{cars.length} vehicles in fleet</span></div><div className="admin-car-grid">{cars.map((car, index) => <article key={car.id || car.name || index}><strong>{car.name || car.title || `Vehicle ${index + 1}`}</strong><span>Available for booking</span></article>)}</div><button className="admin-primary-button" type="button" onClick={() => { navigate("/admin/sell-car"); setSellCarSent(false); }}>+ Add a car</button></section>}
      {page === "Customers" && <section className="admin-panel admin-secondary-panel"><div className="admin-panel-heading"><h2>Customers</h2><span>{new Set(bookings.map((b) => b.email || b.name)).size} customers</span></div>{bookings.length ? <div className="admin-booking-table-wrap"><table className="admin-booking-table"><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Bookings</th></tr></thead><tbody>{bookings.map((booking) => <tr key={booking.id}><td><strong>{booking.name || "Customer"}</strong></td><td>{booking.email || "—"}</td><td>{booking.phone || "—"}</td><td>1</td></tr>)}</tbody></table></div> : <div className="admin-empty"><strong>No customers yet</strong><span>Customer details will appear when a booking is made.</span></div>}</section>}
      {(page === "Transactions" || page === "Reports") && <section className="admin-panel admin-secondary-panel"><div className="admin-panel-heading"><h2>{page}</h2></div><div className="admin-empty"><strong>{page === "Transactions" ? "Transaction overview" : "Booking report"}</strong><span>{page === "Transactions" ? `Recorded booking revenue: ${money(revenue)}` : `${bookings.length} bookings recorded across ${cars.length} listed cars.`}</span></div></section>}
      {page === "Add a car" && <section className="admin-panel admin-secondary-panel admin-form-section"><div className="admin-panel-heading"><h2>List a car for sale</h2></div>{sellCarSent ? <div className="admin-form-success">Thanks. Your car details have been submitted.</div> : <form className="admin-form" onSubmit={(event) => { event.preventDefault(); const details = Object.fromEntries(new FormData(event.currentTarget)); const saved = JSON.parse(localStorage.getItem("driveeasy-car-submissions") || "[]"); localStorage.setItem("driveeasy-car-submissions", JSON.stringify([details, ...saved])); setSellCarSent(true); }}><label>Car make and model<input name="car" required placeholder="e.g. Honda City" /></label><label>Year<input name="year" type="number" min="1980" max="2035" required placeholder="2022" /></label><label>Expected price (INR)<input name="price" type="number" min="1" required placeholder="850000" /></label><label>Your name<input name="seller" required /></label><label>Phone number<input name="phone" type="tel" required /></label><label>Email<input name="email" type="email" required /></label><button type="submit">Submit car details</button></form>}</section>}
      {page === "Settings" && <section className="admin-panel admin-secondary-panel admin-form-section"><div className="admin-panel-heading"><h2>Owner settings</h2></div><form className="admin-form" onSubmit={(event) => { event.preventDefault(); localStorage.setItem("driveeasy-admin-settings", JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))); setSettingsSaved(true); }}><label>Display name<input name="displayName" defaultValue="DriveEasy" /></label><label>Contact email<input name="contactEmail" type="email" defaultValue="admin@driveeasy.com" /></label><label>Contact phone<input name="contactPhone" type="tel" placeholder="Add a phone number" /></label><button type="submit">Save settings</button>{settingsSaved && <p className="admin-form-success" role="status">Settings saved in this browser.</p>}</form></section>}
    </div>
  </main>;
}

export default AdminDashboard;
