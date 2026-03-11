import productApi from "../services/product.js";
import cartManager from "../store/cartManager.js";
import { PLACEHOLDER_IMAGE } from "../../shared/constant.js";

let productList = [];

function updateCartBadge() {
  const el = document.getElementById("cartCount");
  if (el) el.textContent = cartManager.count;
}

function renderProducts(data) {
  const container = document.getElementById("productsList");
  if (!container) return;
  if (!data || data.length === 0) {
    container.innerHTML = '<p class="col-12 text-muted text-center py-4">Chưa có sản phẩm nào.</p>';
    return;
  }
  let html = "";
  data.forEach((p) => {
    const imgSrc =  p.img.startsWith("http")
      ? (p.img)
      : p.img ? `../assets/img/${p.img}` : PLACEHOLDER_IMAGE;
    const desc = p.description || p.desc || "";
    const type = p.type || "N/A";
    const screen = p.screen || "";
    const backCamera = p.backCamera || "";
    const frontCamera = p.frontCamera || "";
    const hasHoverInfo = screen || backCamera || frontCamera || desc;

    html += `
      <div class="col-12 col-sm-6 col-lg-4 mb-4">
        <div class="product-card card h-100 border-0 shadow-sm">
          <div class="product-card__img-wrap">
            <img src="${imgSrc}" class="product-card__img" alt="${p.name}" onerror="this.src='${PLACEHOLDER_IMAGE}'" loading="lazy" />
            ${hasHoverInfo ? `
            <div class="product-card__hover-info">
              <div class="product-card__hover-inner">
                ${screen ? `<p class="product-card__hover-item"><i class="fas fa-mobile-alt mr-1"></i> <span class="product-card__hover-label">Màn hình:</span> ${screen}</p>` : ""}
                ${backCamera ? `<p class="product-card__hover-item product-card__hover-item--back"><i class="fas fa-camera mr-1"></i> <span class="product-card__hover-label">Camera sau:</span> ${backCamera}</p>` : ""}
                ${frontCamera ? `<p class="product-card__hover-item product-card__hover-item--front"><i class="fas fa-camera mr-1"></i> <span class="product-card__hover-label">Camera trước:</span> ${frontCamera}</p>` : ""}
                ${desc ? `<p class="product-card__hover-desc">${desc}</p>` : ""}
              </div>
            </div>
            ` : ""}
          </div>
          <div class="card-body product-card__body">
            <h3 class="product-card__title">${p.name}</h3>
            <div class="d-flex justify-content-between align-items-center flex-wrap mb-2">
              <span class="badge badge-pill badge-primary">${type}</span>
              <span class="product-card__price">${Number(p.price).toLocaleString("vi-VN")} ₫</span>
            </div>
            <button type="button" class="btn btn-primary btn-block product-card__btn-cart" data-product-id="${p.id}">
              <i class="fas fa-shopping-cart mr-1"></i> Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;

  container.querySelectorAll(".product-card__btn-cart").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = this.getAttribute("data-product-id");
      const product = productList.find((p) => String(p.id) === String(id));
      if (product) {
        cartManager.addProduct(product);
        updateCartBadge();
      }
    });
  });
}

function filterByType(type) {
  if (!type || type === "all") {
    renderProducts(productList);
    return;
  }
  const normalized = type.toLowerCase();
  const filtered = productList.filter((p) => (p.type || "").toLowerCase() === normalized);
  renderProducts(filtered);
}

function loadProducts() {
  updateCartBadge();
  productApi
    .fetchProducts()
    .then((res) => {
      const raw = res.data || [];
      // Không dùng Product.fromApi, map trực tiếp dữ liệu từ API (giống code mẫu)
      productList = raw || [];
      renderProducts(productList);
    })
    .catch((err) => {
      console.error("Lỗi khi gọi API:", err);
      const container = document.getElementById("productsList");
      if (container) container.innerHTML = '<p class="col-12 text-danger text-center py-4">Không tải được danh sách sản phẩm.</p>';
    });
}

const filterEl = document.getElementById("filterType");
if (filterEl) {
  filterEl.addEventListener("change", function () {
    filterByType(this.value);
  });
}

loadProducts();
