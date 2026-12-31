import { addBooking, deleteBooking, getBookings, updateBookingPayment, updateBookingStatus } from "./adminStore";

beforeEach(() => {
  localStorage.clear();
});

test("bookings and their updates persist in local storage", () => {
  const booking = addBooking({ name: "Sam", car: "Honda City", status: "Confirmed" });

  expect(getBookings()).toEqual([booking]);
  expect(JSON.parse(localStorage.getItem("driveeasy-bookings"))).toEqual([booking]);

  updateBookingStatus(booking.id, "Completed");
  expect(getBookings()[0].status).toBe("Completed");

  updateBookingPayment(booking.id, { paymentMethod: "UPI", paymentStatus: "Paid (demo)" });
  expect(getBookings()[0]).toMatchObject({ paymentMethod: "UPI", paymentStatus: "Paid (demo)" });

  deleteBooking(booking.id);
  expect(getBookings()).toEqual([]);
});
