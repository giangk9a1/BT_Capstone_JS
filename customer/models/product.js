export default class Product {
  constructor(id, name, price, type, img, description, screen, backCamera, frontCamera) {
    this.id = id;
    this.name = name;
    this.price = Number(price);
    this.type = type != null ? String(type).toLowerCase() : "";
    this.img = img || "";
    this.description = description || "";
    this.screen = screen || "";
    this.backCamera = backCamera || "";
    this.frontCamera = frontCamera || "";
  }
}
