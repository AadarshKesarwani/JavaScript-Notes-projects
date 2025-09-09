//🔹 Example 2: Constructor like Behavior

function Product(name, price) {
    this.name = name;
    this.price = price;
}

function Food(name, price) {
    Product.call(this, name, price);  // Parent constructor ko call kiya
    this.category = "food";
}

const pizza = new Food("Pizza", 150);
console.log(pizza);  
// { name: "Pizza", price: 150, category: "food" }



//👉 Yaha Product ek general constructor function hai, aur Food usse inherit kar raha hai call() ke through.