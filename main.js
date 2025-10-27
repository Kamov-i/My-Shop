// Hiển thị sản phẩm từ localStorage (admin thêm)
const productContainer = document.getElementById("product-container");
const cartCount = document.getElementById("cart-count");

function loadProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];

  if (products.length === 0) {
    productContainer.innerHTML = "<p>Chưa có sản phẩm nào.</p>";
    return;
  }

  productContainer.innerHTML = products
    .map(
      (p) => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">${p.price.toLocaleString()} VNĐ</p>
      <button class="add-cart">Thêm vào giỏ hàng</button>
    </div>
  `
    )
    .join("");
}

loadProducts();

// Thêm sản phẩm vào giỏ hàng
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-cart")) {
    const card = e.target.closest(".product-card");
    const name = card.querySelector("h3").textContent;
    const price = parseInt(
      card.querySelector(".price").textContent.replace(/\D/g, "")
    );
    const image = card.querySelector("img").src;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((p) => p.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("✅ Đã thêm vào giỏ hàng!");
  }
});

// Hiển thị số lượng sản phẩm trên icon giỏ hàng
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((sum, p) => sum + p.quantity, 0);
  if (cartCount) cartCount.textContent = total;
}
updateCartCount();
