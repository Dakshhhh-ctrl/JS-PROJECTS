document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Dunk low", price: 29.99 },
    { id: 2, name: "Dunk mid", price: 39.99 },
    { id: 3, name: "Dunk High", price: 79.99 },
  ];

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartSummary = document.getElementById("cart-summary");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkoutBtn = document.getElementById("checkout-btn");

  // Render products
  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product-card");
    productDiv.innerHTML = `
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <button data-id="${product.id}">Add to cart</button>
      `;
    productList.appendChild(productDiv);
  });

  // Add to cart
  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((p) => p.id === productId);
      cart.push(product);
      saveCart();
      renderCart();
    }
  });

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function removeFromCart(index) {
    const itemDiv = cartItems.children[index];
    itemDiv.classList.add("fade-out");

    // Wait for animation to finish
    setTimeout(() => {
      cart.splice(index, 1);
      saveCart();
      renderCart();
    }, 300);
  }

  function renderCart() {
    cartItems.innerHTML = "";
    let totalPrice = 0;

    if (cart.length > 0) {
      emptyCartMessage.style.display = "none";
      cartSummary.classList.remove("hidden");

      cart.forEach((item, index) => {
        totalPrice += item.price;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.innerHTML = `
            <span>${item.name} - $${item.price.toFixed(2)}</span>
            <button class="remove-btn" data-index="${index}">Remove</button>
          `;

        cartItems.appendChild(cartItem);
      });

      totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
    } else {
      emptyCartMessage.style.display = "block";
      cartSummary.classList.add("hidden");
    }

    // Attach remove handlers
    document.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.getAttribute("data-index"));
        removeFromCart(index);
      });
    });
  }

  checkoutBtn.addEventListener("click", () => {
    if (cart.length > 0) {
      alert("Checkout successful!");
      cart = [];
      saveCart();
      renderCart();
    } else {
      alert("Cart is empty!");
    }
  });

  // Load cart on page load
  renderCart();
});
