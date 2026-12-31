import { fireEvent, render, screen } from "@testing-library/react";
import Booking from "./Booking";

jest.mock("react-router-dom", () => {
  const React = require("react");
  return {
    Link: ({ to, children, ...props }) => React.createElement("a", { href: to, ...props }, children),
    useSearchParams: () => [new URLSearchParams("car=BMW%203%20Series")],
  };
});

beforeEach(() => {
  localStorage.clear();
});

test("saves the booking before completing demo payment", () => {
  render(<Booking />);

  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Sam Driver" } });
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "sam@example.com" } });
  fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "9876543210" } });
  fireEvent.change(screen.getByLabelText("Pickup date"), { target: { value: new Date().toISOString().slice(0, 10) } });
  fireEvent.change(screen.getByLabelText("Return date"), { target: { value: new Date(Date.now() + 86400000).toISOString().slice(0, 10) } });
  fireEvent.change(screen.getByLabelText("Pickup location"), { target: { value: "Mumbai" } });
  fireEvent.click(screen.getByRole("button", { name: /confirm booking/i }));

  expect(screen.getByText("Choose how you’d like to pay")).toBeInTheDocument();
  const savedBooking = JSON.parse(localStorage.getItem("driveeasy-bookings"))[0];
  expect(savedBooking).toMatchObject({ status: "Confirmed", paymentStatus: "Pending", total: 4500 });

  fireEvent.click(screen.getByRole("radio", { name: /UPI/ }));
  fireEvent.click(screen.getByRole("button", { name: /pay ₹4,500 \(demo\)/i }));

  expect(screen.getByText(/Paid \(demo\)/)).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("driveeasy-bookings"))[0].paymentStatus).toBe("Paid (demo)");
});
