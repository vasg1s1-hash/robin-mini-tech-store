let totalItems = 0;
let totalPrice = 0;


function addToCart(name, price) {
    totalItems = totalItems + 1;
    totalPrice = totalPrice + price;


    document.getElementById("cart-list").innerHTML += `
        <div class="cart-item">
            <span>${name}</span>
            <span>${price.toLocaleString("en-US")} VND</span>
        </div>
    `;


    updateCart();
}


function updateCart() {
    document.getElementById("total-items").textContent = totalItems;
    document.getElementById("total-price").textContent = totalPrice.toLocaleString("en-US");
}


function clearCart() {
    totalItems = 0;
    totalPrice = 0;


    document.getElementById("cart-list").innerHTML = "";


    updateCart();
}



