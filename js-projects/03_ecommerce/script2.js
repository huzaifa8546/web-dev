document.addEventListener("DOMContentLoaded", () => {
  products = [
    { id: 1, name: "Product 1", price: 29.99 },
    { id: 2, name: "Product 2", price: 19.99 },
    { id: 3, name: "Product 3", price: 59.9999 },
  ];

  let cart = JSON.parse(localStorage.getItem("products")) || [];
  console.log(cart);

  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  cart.forEach((cartproducts) => renderCart(cartproducts));

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
    <span>${product.name} - $${product.price.toFixed(2)}</span>
    <button data-id=${product.id}>Add To Cart</button>
    `;
    productList.appendChild(productDiv);
  });

  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((p) => p.id === productId);

      addToCart(product);
      //   saveProducts();
    }
  });

  function addToCart(product) {
    cart.push(product);
    saveProducts();
    renderCart(cart);
  }

  function renderCart() {
    cartItems.innerText = "";

    let totalPrice = 0;

    if (cart.length) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");

      cart.forEach((item, index) => {
        totalPrice += item.price;

        const cartItem = document.createElement("div");
        

        cartItem.innerHTML = `
        <span>${item.name} - $${item.price.toFixed(2)}</span>
        <button class="remove-btn" data-id="${item.id}">Remove</button>
        
        `;
        cartItems.appendChild(cartItem);
        totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`;

        const removeBtn = cartItem.querySelector(".remove-btn");
        removeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          // Remove the clicked item from cart based on its id
          cart = cart.filter((t, i) => i !== index);
          saveProducts();
          renderCart();
        });
      });
    } else {
      emptyCartMessage.classList.remove("hidden");
      totalPriceDisplay.textContent = ` $0.00`;
    }
  }

  checkOutBtn.addEventListener("click", () => {
    // cart.length = 0;
    // alert("checkout succesfully");
    cart = [];
    localStorage.removeItem("products");

    renderCart();
  });

  function saveProducts() {
    localStorage.setItem("products", JSON.stringify(cart));
  }
});
