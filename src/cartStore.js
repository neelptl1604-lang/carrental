const CART_EVENT = "driveeasy-cart-change";
let cartItems = [];

export function getCart() {
  return [...cartItems];
}

function saveCart(items) {
  cartItems = [...items];
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(car) {
  const items = getCart();
  if (items.some((item) => item.name === car.name)) return false;
  saveCart([...items, {
    name: car.name,
    category: car.category,
    image: car.image,
    seats: car.seats,
    fuel: car.fuel,
    transmission: car.transmission,
    dailyRate: car.dailyRate,
    salePrice: car.salePrice,
  }]);
  return true;
}

export function removeFromCart(name) {
  saveCart(getCart().filter((item) => item.name !== name));
}

export function clearCart() {
  saveCart([]);
}

export function subscribeToCart(callback) {
  window.addEventListener(CART_EVENT, callback);
  return () => window.removeEventListener(CART_EVENT, callback);
}
