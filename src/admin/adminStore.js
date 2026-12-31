const BOOKINGS_KEY = "driveeasy-bookings";
let adminSessionActive = false;

function readBookings() {
  const saved = localStorage.getItem(BOOKINGS_KEY);
  if (saved === null) return [];

  let parsed;
  try {
    parsed = JSON.parse(saved);
  } catch {
    throw new Error("Saved bookings are invalid JSON. Clear the driveeasy-bookings entry in local storage to recover.");
  }
  if (!Array.isArray(parsed)) {
    throw new Error("Saved bookings must be a list. Clear the driveeasy-bookings entry in local storage to recover.");
  }
  return parsed;
}

function saveBookings(bookings) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

export function getBookings() {
  return readBookings().map((booking) => ({ ...booking }));
}

export function addBooking(booking) {
  const savedBooking = {
    ...booking,
    id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 8),
    status: booking.status || "New",
    createdAt: new Date().toISOString(),
  };
  saveBookings([savedBooking, ...readBookings()]);
  return savedBooking;
}

export function updateBookingStatus(id, status) {
  saveBookings(readBookings().map((booking) => booking.id === id ? { ...booking, status } : booking));
  return getBookings();
}

export function updateBookingPayment(id, payment) {
  saveBookings(readBookings().map((booking) => booking.id === id ? { ...booking, ...payment } : booking));
  return getBookings();
}

export function deleteBooking(id) {
  saveBookings(readBookings().filter((booking) => booking.id !== id));
  return getBookings();
}

export function isAdminSessionActive() {
  return adminSessionActive;
}

export function setAdminSessionActive(active) {
  adminSessionActive = active;
}
