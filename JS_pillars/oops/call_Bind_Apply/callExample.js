function greet(message) {
    console.log(message + ", " + this.name);
}

const person1 = { name: "Aadarsh" };
const person2 = { name: "Rohit" };

greet.call(person1, "Hello");   // Hello, Aadarsh
greet.call(person2, "Hi");      // Hi, Rohit
