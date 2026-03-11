import productApi from "../services/product.js";
import Validation from "../models/Validation.js";
import Product from "../models/Product.js";
import { PLACEHOLDER_IMAGE } from "../../shared/constant.js";

const validation = new Validation();
let productList = [];
let sortOrder = "none";

function getProductFormData() {
    return {
        id: document.getElementById("productId")?.value?.trim(),
        name: document.getElementById("productName")?.value?.trim(),
        price: document.getElementById("productPrice")?.value?.trim(),
        type: document.getElementById("productType")?.value,
        img: document.getElementById("productImage")?.value?.trim(),
        desc: document.getElementById("productDesc")?.value?.trim(),
        screen: document.getElementById("productScreen")?.value?.trim(),
        backCamera: document.getElementById("productBackCamera")?.value?.trim(),
        frontCamera: document.getElementById("productFrontCamera")?.value?.trim(),
    };
}

function validateProduct(isAdd) {
    const { id, name, price } = getProductFormData();
    let valid = true;
    if (!isAdd && !id) valid = false;
    valid = validation.checkEmpty(name, "errName", "Tên sản phẩm không được để trống") && valid;
    valid = validation.checkEmpty(price, "errPrice", "Giá không được để trống") && valid;
    valid = validation.checkNumber(price, "errPrice", "Giá phải là số nguyên dương (>= 1)") && valid;
    valid = validation.checkSelectOption("productType", "errType", "Vui lòng chọn loại (samsung/iphone)") && valid;
    return valid;
}

function renderProductTable(data) {
    const tbody = document.getElementById("tbodyProducts");
    if (!tbody) return;
    if (!data || data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Chưa có sản phẩm</td></tr>';
        return;
    }
    let html = "";
    data.forEach((p) => {
        const img = p.img || "";
        const imgSrc = img.startsWith("http") ? img : (img ? `../assets/img/${img}` : PLACEHOLDER_IMAGE);
        html += `
      <tr>
        <td>${p.id}</td>
        <td><img src="${imgSrc}" alt="" class="admin-thumb" onerror="this.src='${PLACEHOLDER_IMAGE}'" /></td>
        <td>${p.name}</td>
        <td>${p.type || ""}</td>
        <td>${Number(p.price).toLocaleString("vi-VN")} ₫</td>
        <td>
          <button class="btn btn-sm btn-info btn-edit" data-id="${p.id}">Sửa</button>
          <button class="btn btn-sm btn-danger btn-delete" data-id="${p.id}">Xóa</button>
        </td>
      </tr>
    `;
    });
    tbody.innerHTML = html;

    tbody.querySelectorAll(".btn-edit").forEach((btn) => {
        btn.addEventListener("click", () => handleEdit(btn.getAttribute("data-id")));
    });
    tbody.querySelectorAll(".btn-delete").forEach((btn) => {
        btn.addEventListener("click", () => handleDelete(btn.getAttribute("data-id")));
    });
}

function applySearchAndSort() {
    let list = [...productList];
    const search = document.getElementById("searchName")?.value?.trim().toLowerCase();
    if (search) list = list.filter((p) => (p.name || "").toLowerCase().includes(search));
    if (sortOrder === "asc") list.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortOrder === "desc") list.sort((a, b) => Number(b.price) - Number(a.price));
    renderProductTable(list);
}

function loadProducts() {
    productApi
        .fetchProducts()
        .then((res) => {
            const raw = res.data || [];
            productList = raw || [];
            applySearchAndSort();
        })
        .catch((err) => {
            console.error(err);
            const tbody = document.getElementById("tbodyProducts");
            if (tbody) tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Không tải được dữ liệu</td></tr>';
        });
}

function handleEdit(id) {
    const p = productList.find((x) => String(x.id) === String(id));
    if (!p) return;
    document.getElementById("productModalLabel").textContent = "Cập nhật sản phẩm";
    document.getElementById("productId").value = p.id;
    document.getElementById("productName").value = p.name || "";
    document.getElementById("productPrice").value = p.price ?? "";
    document.getElementById("productType").value = (p.type || "").toLowerCase() === "iphone" ? "iphone" : "samsung";
    document.getElementById("productImage").value = p.img || "";
    document.getElementById("productDesc").value = p.desc || "";
    document.getElementById("productScreen").value = p.screen || "";
    document.getElementById("productBackCamera").value = p.backCamera || "";
    document.getElementById("productFrontCamera").value = p.frontCamera || "";
    document.getElementById("btnAddProduct").style.display = "none";
    document.getElementById("btnUpdateProduct").style.display = "inline-block";
    window.$ && window.$("#productModal").modal("show");
}

function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    productApi
        .deleteProduct(id)
        .then(() => loadProducts())
        .catch((err) => alert("Lỗi khi xóa: " + (err.message || "Unknown")));
}

function clearForm() {
    document.getElementById("productId").value = "";
    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productType").selectedIndex = 0;
    document.getElementById("productImage").value = "";
    document.getElementById("productDesc").value = "";
    document.getElementById("productScreen").value = "";
    document.getElementById("productBackCamera").value = "";
    document.getElementById("productFrontCamera").value = "";
    ["errName", "errPrice", "errType"].forEach((id) => validation.hideError(id));
    document.getElementById("btnAddProduct").style.display = "inline-block";
    document.getElementById("btnUpdateProduct").style.display = "none";
}

function handleAddProduct() {
    if (!validateProduct(true)) return;
    const form = getProductFormData();
    const product = new Product(
        "",
        form.name,
        form.price,
        form.type,
        form.img,
        form.desc,
        form.screen,
        form.backCamera,
        form.frontCamera
    );

    productApi
        .addProduct(product)
        .then(() => {
            loadProducts();
            window.$ && window.$("#productModal").modal("hide");
            clearForm();
        })
        .catch((err) => alert("Lỗi khi thêm: " + (err.message || "Unknown")));
}

function handleUpdateProduct() {
    if (!validateProduct(false)) return;
    const form = getProductFormData();
    const product = new Product(
        form.id,
        form.name,
        form.price,
        form.type,
        form.img,
        form.desc,
        form.screen,
        form.backCamera,
        form.frontCamera
    );

    productApi
        .updateProduct(form.id, product)
        .then(() => {
            loadProducts();
            window.$ && window.$("#productModal").modal("hide");
            clearForm();
        })
        .catch((err) => alert("Lỗi khi cập nhật: " + (err.message || "Unknown")));
}

const btnThem = document.getElementById("btnThem");
if (btnThem) {
    btnThem.onclick = function () {
        document.getElementById("productModalLabel").textContent = "Thêm sản phẩm";
        clearForm();
    };
}

const btnAdd = document.getElementById("btnAddProduct");
if (btnAdd) {
    btnAdd.onclick = function () {
        handleAddProduct();
    };
}

const btnUpdate = document.getElementById("btnUpdateProduct");
if (btnUpdate) {
    btnUpdate.onclick = function () {
        handleUpdateProduct();
    };
}

document.getElementById("searchName")?.addEventListener("input", () => applySearchAndSort());
document.getElementById("sortPrice")?.addEventListener("change", function () {
    sortOrder = this.value;
    applySearchAndSort();
});

document.querySelector('[data-dismiss="modal"]')?.addEventListener("click", () => clearForm());

loadProducts();

