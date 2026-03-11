export default class CartItem {
  constructor(productId, name, price, img, quantity = 1) {
    this.productId = productId;
    this.name = name;
    this.price = Number(price);
    this.img = img || "";
    this.quantity = quantity;
  }

  get subtotal() {
    return this.price * this.quantity;
  }

  static fromProduct(product, quantity = 1) {
    return new CartItem(
      product.id,
      product.name,
      product.price,
      product.img,
      quantity
    );
  }
}
