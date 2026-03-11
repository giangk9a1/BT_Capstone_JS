import CartItem from "../models/cartItem.js";

const STORAGE_KEY = "shopping_phone_cart";

class CartManager {
    constructor() {
        this.cart = this.loadFromStorage();
    }

    loadFromStorage() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (data) {
                const parsed = JSON.parse(data);
                return parsed.map(
                    (item) =>
                        new CartItem(
                            item.productId,
                            item.name,
                            item.price,
                            item.img,
                            item.quantity
                        )
                );
            }
        } catch (e) {
            console.warn("Lỗi đọc giỏ hàng từ localStorage:", e);
        }
        return [];
    }

    saveToStorage() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cart));
    }

    addProduct(product) {
        if (!product || product.id == null) return;
        const existing = this.cart.find((item) => String(item.productId) === String(product.id));
        if (existing) {
            existing.quantity += 1;
        } else {
            this.cart.push(CartItem.fromProduct(product, 1));
        }
        this.saveToStorage();
    }

    increaseQuantity(productId) {
        const item = this.cart.find((i) => String(i.productId) === String(productId));
        if (item) {
            item.quantity += 1;
            this.saveToStorage();
        }
    }

    decreaseQuantity(productId) {
        const item = this.cart.find((i) => String(i.productId) === String(productId));
        if (item) {
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                this.removeProduct(productId);
                return;
            }
            this.saveToStorage();
        }
    }

    removeProduct(productId) {
        this.cart = this.cart.filter((i) => String(i.productId) !== String(productId));
        this.saveToStorage();
    }

    checkout() {
        this.cart = [];
        this.saveToStorage();
    }

    get totalAmount() {
        return this.cart.reduce((sum, item) => sum + item.subtotal, 0);
    }

    get count() {
        return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

const cartManager = new CartManager();
export default cartManager;
