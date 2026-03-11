import { PRODUCTS_URL } from "./api.js";

const axios = window.axios;

class ProductApi {
  fetchProducts() {
    return axios({ url: PRODUCTS_URL, method: "GET" });
  }

  fetchProductById(id) {
    return axios({ url: `${PRODUCTS_URL}/${id}`, method: "GET" });
  }

  addProduct(product) {
    return axios({ url: PRODUCTS_URL, method: "POST", data: product });
  }

  updateProduct(id, product) {
    return axios({ url: `${PRODUCTS_URL}/${id}`, method: "PUT", data: product });
  }

  deleteProduct(id) {
    return axios({ url: `${PRODUCTS_URL}/${id}`, method: "DELETE" });
  }
}

export default new ProductApi();
