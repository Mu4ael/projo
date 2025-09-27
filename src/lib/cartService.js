// Simple cart service using localStorage + window events
const CART_KEY = "severa_cart_v1";

function notify(cart) {
  // dispatch an event so any part of the app can listen
  try {
    window.dispatchEvent(new CustomEvent("cart:updated", { detail: cart }));
  } catch (e) {
    // some environments may not support CustomEvent constructor fallback
    const ev = document.createEvent("CustomEvent");
    ev.initCustomEvent("cart:updated", true, true, cart);
    window.dispatchEvent(ev);
  }
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function save(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  notify(cart);
}

function normalize(product) {
  return {
    id: product.id ?? product._id ?? String(product.id),
    name: product.name ?? product.title ?? "",
    price: Number(product.price ?? 0),
    currency: product.currency ?? "₽",
    img: product.img ?? product.image ?? product.imgUrl ?? product.imageUrl ?? "",
    quantity: product.quantity ?? 1,
    selected: product.selected ?? false,
  };
}

export function getCart() {
  return load();
}

export function addToCart(product) {
  const cart = load();
  const id = product.id ?? product._id ?? String(product.id);
  const exists = cart.find((i) => String(i.id) === String(id));
  if (exists) return; // do not add duplicates
  const item = normalize(product);
  cart.push(item);
  save(cart);
}

export function updateCart(newCart) {
  save(newCart.map(normalize));
}

export function increment(id) {
  const cart = load().map((item) =>
    String(item.id) === String(id) ? { ...item, quantity: item.quantity + 1 } : item
  );
  save(cart);
}

export function decrement(id) {
  const cart = load()
    .map((item) =>
      String(item.id) === String(id) ? { ...item, quantity: item.quantity - 1 } : item
    )
    .filter((item) => item.quantity > 0);
  save(cart);
}

export function toggleSelectItem(id) {
  const cart = load().map((item) =>
    String(item.id) === String(id) ? { ...item, selected: !item.selected } : item
  );
  save(cart);
}

export function toggleSelectAll(value) {
  const cart = load().map((item) => ({ ...item, selected: !!value }));
  save(cart);
}

export function removeSelected() {
  const cart = load().filter((item) => !item.selected);
  save(cart);
}

export function clearCart() {
  save([]);
}

// expose globally for quick access without imports (optional)
try {
  window.__CART_SERVICE = {
    getCart,
    addToCart,
    updateCart,
    increment,
    decrement,
    toggleSelectItem,
    toggleSelectAll,
    removeSelected,
    clearCart,
  };
} catch (e) {
  // ignore server-side environments
}

export default {
  getCart,
  addToCart,
  updateCart,
  increment,
  decrement,
  toggleSelectItem,
  toggleSelectAll,
  removeSelected,
  clearCart,
};
