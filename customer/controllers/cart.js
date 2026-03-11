import cartManager from "../store/cartManager.js";
import { PLACEHOLDER_IMAGE } from "../../shared/constant.js";

function formatPrice(num) {
  return Number(num).toLocaleString("vi-VN") + " ₫";
}

function getImageSrc(imageUrl) {
  if (!imageUrl) return PLACEHOLDER_IMAGE;
  if (String(imageUrl).startsWith("http")) return imageUrl;
  // Dùng đường dẫn tương đối từ trang cart.html (đang nằm trong /customer/views)
  return `../assets/img/${imageUrl}`;
}

function updateCartBadge() {
  const el = document.getElementById("cartCount");
  if (el) el.textContent = cartManager.count;
}

function renderCart() {
  const tbody = document.getElementById("cartBody");
  const totalEl = document.getElementById("cartTotal");
  const emptyEl = document.getElementById("cartEmpty");
  const tableWrap = document.querySelector(".table-responsive");
  const checkoutRow = document.querySelector(".row.justify-content-end");

  if (cartManager.cart.length === 0) {
    if (tbody) tbody.innerHTML = "";
    if (totalEl) totalEl.textContent = "0";
    if (emptyEl) emptyEl.style.display = "block";
    if (tableWrap) tableWrap.style.display = "none";
    if (checkoutRow) checkoutRow.style.display = "none";
    updateCartBadge();
    return;
  }

  if (emptyEl) emptyEl.style.display = "none";
  if (tableWrap) tableWrap.style.display = "block";
  if (checkoutRow) checkoutRow.style.display = "flex";

  let total = 0;
  let rows = "";
  cartManager.cart.forEach((item) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    const imgSrc = getImageSrc(item.img);
    rows += `
      <tr>
        <td><img src="${imgSrc}" alt="" class="cart-thumb" style="max-width:50px;height:50px;object-fit:contain;" onerror="this.src='${PLACEHOLDER_IMAGE}'" /></td>
        <td>${item.name}</td>
        <td>${formatPrice(item.price)}</td>
        <td>
          <div class="d-flex align-items-center justify-content-center">
            <button type="button" class="btn btn-sm btn-outline-secondary btn-qty" data-action="decrease" data-id="${item.productId}" title="Giảm số lượng" aria-label="Giảm"><i class="fas fa-minus"></i></button>
            <span class="cart-qty mx-2">${item.quantity}</span>
            <button type="button" class="btn btn-sm btn-outline-secondary btn-qty" data-action="increase" data-id="${item.productId}" title="Tăng số lượng" aria-label="Tăng"><i class="fas fa-plus"></i></button>
          </div>
        </td>
        <td>${formatPrice(subtotal)}</td>
        <td>
          <button type="button" class="btn btn-sm btn-danger btn-remove" data-id="${item.productId}" title="Xóa khỏi giỏ hàng"><i class="fas fa-trash-alt mr-1"></i>Xóa</button>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = rows;
  totalEl.textContent = formatPrice(total);
  updateCartBadge();

  tbody.querySelectorAll(".btn-qty").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = this.getAttribute("data-id");
      const action = this.getAttribute("data-action");
      if (action === "increase") {
        cartManager.increaseQuantity(id);
      } else {
        const item = cartManager.cart.find((i) => String(i.productId) === String(id));
        if (item && item.quantity === 1) {
          const confirmRemove = window.confirm(
            `Số lượng sản phẩm "${item.name}" đang là 1.\nBạn có muốn xóa sản phẩm này khỏi giỏ hàng?`
          );
          if (!confirmRemove) return;
        }
        cartManager.decreaseQuantity(id);
      }
      renderCart();
    });
  });

  tbody.querySelectorAll(".btn-remove").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = this.getAttribute("data-id");
      const item = cartManager.cart.find((i) => String(i.productId) === String(id));
      const name = item?.name || "sản phẩm này";
      const ok = window.confirm(`Bạn có chắc muốn xóa "${name}" khỏi giỏ hàng?`);
      if (!ok) return;
      cartManager.removeProduct(id);
      renderCart();
    });
  });
}

function init() {
  renderCart();

  const btnCheckout = document.getElementById("btnCheckout");
  if (btnCheckout) {
    btnCheckout.addEventListener("click", function () {
      if (cartManager.cart.length === 0) return;
      cartManager.checkout();
      renderCart();
      alert("Thanh toán thành công. Cảm ơn bạn!");
    });
  }
}

init();
