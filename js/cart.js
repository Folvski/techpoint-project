const CART_KEY = "techpoint_cart"

function getCart(){
    const raw = localStorage.getItem(CART_KEY);
    if (raw === null) {
    return [];
    }
    try {
        const cart = JSON.parse(raw);
        if (Array.isArray(cart)) {
            return cart;
        }
        return [];
    }
    catch (error) {
        console.error("Не удалось прочитать корзину:", error);
        return [];
    }
}

function saveCart(cart){
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId){
    const cart = getCart();
    const item = cart.find((cartItem) => cartItem.productId === productId);
    
    if (item){
        item.count = item.count + 1;
    }
    else {
        cart.push({productId: productId, count: 1});
    }
    saveCart(cart)
}

function getCartCount(){
    const cart = getCart();
    let total = 0;

    for (const item of cart){
        total = total + item.count
    }
    return total;
}

function updateCartCount(){
    const counter = document.querySelector("#cart-count");
    if (!counter) return;
    counter.textContent = getCartCount();
}
updateCartCount();

function clearCart(){
    saveCart([]);
}

function removeFromCart(productId){
    const cart = getCart();
    const newCart = cart.filter((item) => item.productId !== productId);
    saveCart(newCart);
}

function changeCount(productId, delta) {
    const cart = getCart();
    const item = cart.find((cartItem) => cartItem.productId === productId);
    if (!item) return;
    item.count = item.count + delta;
    
    if (item.count <= 0) {
    removeFromCart(productId);
    return;
    } 
  saveCart(cart);
}
