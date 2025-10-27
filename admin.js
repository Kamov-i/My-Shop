const form = document.getElementById("product-form");
const tableBody = document.querySelector("#product-table tbody");

// Lấy danh sách sản phẩm từ localStorage (nếu có)
let products = JSON.parse(localStorage.getItem("products")) || [];

// Hiển thị ban đầu
renderTable();

// Thêm sản phẩm mới
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = parseInt(document.getElementById("price").value);
  const image =
    document.getElementById("image").value.trim() ||
    "https://via.placeholder.com/100";

  if (!name || !price) {
    alert("Vui lòng nhập tên và giá sản phẩm!");
    return;
  }

  const product = {
    id: Date.now(),
    name,
    price,
    image,
  };

  products.push(product);
  saveProducts();
  renderTable();
  form.reset();
});

// Lưu dữ liệu vào localStorage
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// Hiển thị bảng sản phẩm
function renderTable() {
  tableBody.innerHTML = "";
  products.forEach((p, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td><img src="${p.image}" alt="${p.name}" width="60" height="60"></td>
        <td>${p.name}</td>
        <td>${p.price.toLocaleString()} VNĐ</td>
        <td>
          <button class="action-btn delete" onclick="deleteProduct(${
            p.id
          })">Xóa</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Xóa sản phẩm
function deleteProduct(id) {
  if (confirm("Bạn có chắc muốn xóa sản phẩm này không?")) {
    products = products.filter((p) => p.id !== id);
    saveProducts();
    renderTable();
  }
}
