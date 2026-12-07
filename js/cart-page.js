function createCartItem(product, count) {
  const item = document.createElement("div");
  item.className = "cart-item";

  item.innerHTML = `
    <div class="cart-item-img"><img src="${product.image}" alt="${product.name}"></div>
    <span class="cart-item-name">${product.name}</span>
    <span class="cart-item-count">${count} шт.</span>
    <span class="cart-item-price">${formatPrice(product.price * count)}</span>
    <button class="btn btn-delete">Удалить</button>
  `;

  item.querySelector(".btn-delete").addEventListener("click", () => {
    removeFromCart(product.id);
    renderCart();
  });

  return item;
}

function renderCart() {
  const list = document.querySelector("#cart-list");
  const cart = getCart();

  getProducts().then((products) => {
    list.innerHTML = "";
    let total = 0;

    for (const cartItem of cart) {
      const product = products.find((p) => p.id === cartItem.productId);
      list.appendChild(createCartItem(product, cartItem.count));
      total = total + product.price * cartItem.count;
    }

    if (cart.length === 0) {
      list.innerHTML = `<p class="cart-empty">Корзина пуста. <a href="catalog.html" class="catalog-link">Перейти в каталог</a></p>`;
    }

    document.querySelector("#cart-total").textContent = "Итого: " + formatPrice(total);
  });
}

document.querySelector("#cart-clear").addEventListener("click", () => {
  clearCart();
  renderCart();
});

renderCart();