class Person {
    constructor(name, age) {
        this.name = name;   // property (instance ke andar)
        this.age = age;
    }

    // ye method actually Person.prototype ke andar jata hai
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

// Object bana rahe hain
let p1 = new Person("Aadarsh", 20);
let p2 = new Person("Ravi", 22);

// method call
p1.greet();  // Hello, my name is Aadarsh and I am 20 years old.
p2.greet();  // Hello, my name is Ravi and I am 22 years old.

// check prototype
console.log(p1.__proto__ === Person.prototype);  // true
console.log(Person.prototype.greet);             // [Function: greet]