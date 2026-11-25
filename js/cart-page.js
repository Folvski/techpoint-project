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
    <span class="cart-item-count">${count} шт.</span>
    <span class="cart-item-price">${formatPrice(product.price * count)}</span>
    <button class="btn btn-delete" data-id="${product.id}">Удалить</button>
    `;

    return item;
}

function renderCart(){
    const list = document.querySelector("#cart-list");
    if (!list) {
        return;
    }
    const cart = getCart();

    getProducts()
    .then((products) => {
        list.innerHTML = "";
        for (const cartItem of cart){
            const product = products.find((p) => p.id === cartItem.productId);
            if (!product) continue;
            list.appendChild(createCartItem(product, cartItem.count));
        }
    })

    if (list.children.length === 0) {
      list.innerHTML = `<p class="cart-empty">Корзина пуста. <a href="catalog.html">Перейти в каталог</a></p>`;
    }

    renderCart();
}