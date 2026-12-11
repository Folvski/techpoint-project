const CART_KEY = "techpoint_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.productId === productId);

  if (item) {
    item.count = item.count + 1;
  } else {
    cart.push({ productId: productId, count: 1 });
  }

  saveCart(cart);
}

function changeCount(productId, delta){
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.productId === productId)

item.count = item.count + delta;

if(item.count <= 0){
  removeFromCart(productId);
  return;
}

saveCart(cart);
}


function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.productId !== productId);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function getCartCount() {
  let total = 0;
  for (const item of getCart()) {
    total = total + item.count;
  }
  return total;
}

function updateCartCount() {
  document.querySelector("#cart-count").textContent = getCartCount();
}

updateCartCount();