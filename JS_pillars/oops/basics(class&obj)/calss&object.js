class Car {
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }

  start() {
    return this.name + " is starting...";
  }
}

// Object creation
let car1 = new Car("BMW", 2020);
let car2 = new Car("Audi", 2022);

console.log(car1.start());  // BMW is starting...
console.log(car2.start());  // Audi is starting...




class Product{

    name;
    price;
    category;
    description;
    rating;

    constructor(name, price, category, description, rating) {
        this.name = name;
        this.price = price;
        this.category = category;
        this.description = description;
        this.rating = rating;
    }

    getProductInfo() {
        return `${this.name} (${this.category}): ${this.description}. Price: $${this.price}. Rating: ${this.rating} stars.`;
    }

    getProductCategory() {
        return this.category;
    }

    getProductDescription() {
        return this.description;
    }

    getProductRating() {
        return this.rating;
    }

    getProductPrice() {
        return this.price;
    }

    setProductPrice(newPrice) {
        this.price = newPrice;
    }

    setProductCategory(newCategory) {
        this.category = newCategory;
    }

    setProductDescription(newDescription) {
        this.description = newDescription;
    }

    setProductRating(newRating) {
        this.rating = newRating;
    }

}

let Product1 = new Product("Laptop", 1200, "Electronics", "A high-performance laptop.", 4.5);
let Product2 = new Product("Smartphone", 800, "Electronics", "A latest model smartphone.", 4.7);

console.log(Product1.getProductInfo());
console.log(Product2.getProductInfo());
