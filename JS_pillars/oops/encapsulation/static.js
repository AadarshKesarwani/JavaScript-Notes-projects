class Car {
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }

  // normal method
  getName() {
    return this.name;
  }

  // static method
  static companyInfo() {
    return "This car belongs to Tesla Company";
  }

  // static property
  static brand = "Tesla";
}

// object bana rahe hain
let car1 = new Car("Model S", 2020);

console.log(car1.getName());  // ✅ "Model S"
console.log(Car.companyInfo()); // ✅ "This car belongs to Tesla Company"
console.log(Car.brand); // ✅ "Tesla"

// Galti (object ke sath static access karoge to error aayega)
console.log(car1.companyInfo); // ❌ undefined
console.log(car1.brand); // ❌ undefined












//utility function

class MathHelper {
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

console.log(MathHelper.add(5, 3));      // 8
console.log(MathHelper.multiply(4, 6)); // 24
