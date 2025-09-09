function Person(name) {
  this.name = name;
}

// prototype par ek method add kar diya
Person.prototype.sayHello = function() {
  console.log("Hi, my name is " + this.name);
};

let p1 = new Person("Aadarsh");
let p2 = new Person("Rohit");

p1.sayHello();  // "Hi, my name is Aadarsh"
p2.sayHello();  // "Hi, my name is Rohit"
