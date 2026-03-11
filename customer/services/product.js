import { PRODUCTS_URL } from "./api.js";

const axios = window.axios;

function fetchProducts() {
  return axios({ url: PRODUCTS_URL, method: "GET" });
}

export default { fetchProducts };
