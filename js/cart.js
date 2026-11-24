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
}