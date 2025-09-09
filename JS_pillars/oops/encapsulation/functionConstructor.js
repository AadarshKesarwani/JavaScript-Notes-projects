function Product(n, p, d) {
    this.name = n;
    this.price = p;
    this.description = d;

    this.getProductInfo = function() {
        console.log("product name:", this.name, " price:", this.price, " description:", this.description);
    }
}


let p1 = new Product("Laptop", 1500, "High-end gaming laptop");
p1.getProductInfo();









// Constructor Function
function Person(name, age) {
    this.name = name;
    this.age = age;

    this.sayHello = function() {
        console.log("Hello, my name is " + this.name);
    }
}

// Object create karne ke liye new keyword use karna padta tha
let person1 = new Person("Aadarsh", 20);
let person2 = new Person("Rohan", 22);

person1.sayHello();  // Hello, my name is Aadarsh
person2.sayHello();  // Hello, my name is Rohan
