const WISHLIST_EVENT = "driveeasy-wishlist-change";
let wishlistItems = [];

export function getWishlist() {
  return [...wishlistItems];
}

function saveWishlist(items) {
  wishlistItems = [...items];
  window.dispatchEvent(new Event(WISHLIST_EVENT));
}

export function toggleWishlist(car) {
  const items = getWishlist();
  const exists = items.some((item) => item.name === car.name);
  saveWishlist(exists ? items.filter((item) => item.name !== car.name) : [...items, car]);
  return !exists;
}

export function removeFromWishlist(name) {
  saveWishlist(getWishlist().filter((item) => item.name !== name));
}

export function subscribeToWishlist(callback) {
  window.addEventListener(WISHLIST_EVENT, callback);
  return () => window.removeEventListener(WISHLIST_EVENT, callback);
}
