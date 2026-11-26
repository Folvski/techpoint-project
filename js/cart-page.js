function createCartItem(product, count){
    const item = document.createElement("div");
    item.className = "cart-item";

    let imageHtml = "Фото товара";
    if (product.image) {
    imageHtml = `<img src="${product.image}" alt="${product.name}" onerror="this.replaceWith('Фото товара')">`;
    }

    item.innerHTML = `
    <div class="cart-item-img">${imageHtml}</div>
    <span class="cart-item-name">${product.name}</span>
    <div class="cart-item-count">
      <button class="btn btn-count" data-action="decrease" data-id="${product.id}">−</button>
      <span class="cart-item-count">${count}</span>
      <button class="btn btn-count" data-action="increase" data-id="${product.id}">+</button>
    </div>
    <span class="cart-item-price">${formatPrice(product.price * count)}</span>
    <button class="btn btn-delete" data-action="remove" data-id="${product.id}">Удалить</button>
    `;

    return item;
}
function renderCart(){
    
    const footer = document.querySelector("#cart-footer");
    const totalElement = document.querySelector("#cart-total");

    const list = document.querySelector("#cart-list");
    if (!list) {
        return;
    }
    const cart = getCart();

    getProducts()
    .then((products) => {
        list.innerHTML = "";
        let total = 0;

        for (const cartItem of cart){
            const product = products.find((p) => p.id === cartItem.productId);
            if (!product) continue;
            list.appendChild(createCartItem(product, cartItem.count));
            total = total + product.price * cartItem.count;
        }
        if (list.children.length === 0) {
            list.innerHTML = `<p class="cart-empty">Корзина пуста. <a href="catalog.html" class ="catalog-link">Перейти в каталог</a></p>`;
            if (footer) footer.style.display = "none";
            return;
        }
        if (footer) footer.style.display = "";
        if (totalElement) totalElement.textContent = "Итого: " + formatPrice(total);
    });
}

const clearButton = document.querySelector("#cart-clear")

if(clearButton){
    clearButton.addEventListener("click", () => {
        if (confirm("Очистить корзину?")){
            clearCart();
            renderCart();
        }
    });
}
const cartList = document.querySelector("#cart-list");
    if (cartList) {
        cartList.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const productId = Number(button.dataset.id);
        const action = button.dataset.action;

    if (action === "increase") {
      changeCount(productId, 1);
    } else if (action === "decrease") {
      changeCount(productId, -1);
    } else if (action === "remove") {
      removeFromCart(productId);
    }
        renderCart();
  });
}

renderCart();

