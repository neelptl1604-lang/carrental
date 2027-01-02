import { act, fireEvent, render, screen } from "@testing-library/react";
import Header from "./Header";
import { signInAccount, signOutAccount } from "../accountStore";

let mockPathname = "/";

jest.mock("react-router-dom", () => {
  const React = require("react");
  return {
    Link: ({ to, children, ...props }) => React.createElement("a", { href: to, ...props }, children),
    useLocation: () => ({ pathname: mockPathname }),
  };
});

beforeEach(() => {
  mockPathname = "/";
  sessionStorage.clear();
});

test("shows the client name after login and restores login link after logout", () => {
  render(<Header />);

  expect(screen.getByRole("link", { name: "Login / Sign up" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Admin login" })).toHaveAttribute("href", "/admin-login");

  act(() => signInAccount("sam@example.com", "password"));
  expect(screen.getByText("Hi, sam")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Login / Sign up" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Admin login" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Logout" }));
  expect(screen.getByRole("link", { name: "Login / Sign up" })).toBeInTheDocument();
  expect(screen.queryByText("Hi, sam")).not.toBeInTheDocument();
});

test("signing out clears the current client session", () => {
  signInAccount("sam@example.com", "password");

  signOutAccount();

  expect(sessionStorage.getItem("driveeasy-client-session")).toBeNull();
});

test("refreshes the client session when navigating after login", () => {
  const { rerender } = render(<Header />);
  sessionStorage.setItem("driveeasy-client-session", JSON.stringify({ name: "Sam Driver", email: "sam@example.com" }));
  mockPathname = "/our-cars";

  rerender(<Header />);

  expect(screen.getByText("Hi, Sam Driver")).toBeInTheDocument();
});
