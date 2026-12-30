import { addBooking, deleteBooking, getBookings, updateBookingStatus } from "./adminStore";

beforeEach(() => {
  localStorage.clear();
});

test("bookings and their updates persist in local storage", () => {
  const booking = addBooking({ name: "Sam", car: "Honda City", status: "Confirmed" });

  expect(getBookings()).toEqual([booking]);
  expect(JSON.parse(localStorage.getItem("driveeasy-bookings"))).toEqual([booking]);

  updateBookingStatus(booking.id, "Completed");
  expect(getBookings()[0].status).toBe("Completed");

  deleteBooking(booking.id);
  expect(getBookings()).toEqual([]);
});
