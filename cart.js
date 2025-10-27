document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>${item.price.toLocaleString()}₫</p>
        </div>
        <div class="cart-actions">
          <input type="number" min="1" value="${
            item.quantity
          }" data-index="${index}" class="qty-input">
          <button data-index="${index}" class="remove-btn">Xóa</button>
        </div>
      `;
      cartItemsContainer.appendChild(div);
    });

    cartTotal.textContent = total.toLocaleString() + "₫";

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Giỏ hàng trống.</p>";
    }

    // Xử lý nút xóa
    document.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });
    });

    // Xử lý thay đổi số lượng
    document.querySelectorAll(".qty-input").forEach((input) => {
      input.addEventListener("change", (e) => {
        const index = e.target.dataset.index;
        cart[index].quantity = parseInt(e.target.value);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });
    });
  }

  renderCart();

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Giỏ hàng trống, không thể thanh toán!");
    } else {
      alert("Thanh toán thành công! Cảm ơn bạn đã mua hàng ❤️");
      localStorage.removeItem("cart");
      renderCart();
    }
  });
});
